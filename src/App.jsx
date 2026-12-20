import { useState, useEffect, useCallback } from 'react';
import {
  CalendarCheck,
  LayoutGrid,
  Sparkles,
  Clock,
  Star,
  Download,
  Upload,
  GraduationCap,
} from 'lucide-react';
import DailyBuzzView from './components/DailyBuzzView';
import PracticeStudioView from './components/PracticeStudioView';
import MistakeCoachView from './components/MistakeCoachView';
import MockExamView from './components/MockExamView';
import { loadStore, saveStore } from './utils/storage';
import { GRADES_BY_NUM } from './data/taxonomy';

const VALID_VIEWS = ['daily', 'practice', 'mistakes', 'mock'];

function parseHash() {
  try {
    const h = (window.location.hash || '').replace(/^#/, '').trim();
    if (VALID_VIEWS.includes(h)) return h;
  } catch {
    // ignore
  }
  return 'daily';
}

export default function App() {
  const [view, setView] = useState(parseHash);
  const [store, setStore] = useState(loadStore);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveStore(store);
  }, [store]);

  useEffect(() => {
    const onHashChange = () => setView(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((nextView) => {
    if (!VALID_VIEWS.includes(nextView)) return;
    setView(nextView);
    try {
      const nextUrl = `${window.location.pathname}${window.location.search}#${nextView}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  }, []);

  const handleSelectGrade = useCallback(
    (nextGrade) => {
      const g = Number(nextGrade);
      if (g < 4 || g > 8) return;
      setStore((prev) => {
        if (prev.currentGrade === g) return prev;
        return { ...prev, currentGrade: g };
      });
      const meta = GRADES_BY_NUM[g];
      showToast(`Switched active level to ${meta.label} · ${meta.title}`);
    },
    [showToast]
  );

  const handleRecordAnswer = useCallback((problem, selectedIndex, isCorrect) => {
    setStore((prev) => {
      const existing = prev.attempts[problem.id];
      const earnedStar = isCorrect && existing?.status !== 'correct' ? 1 : 0;

      const nextAttempts = {
        ...prev.attempts,
        [problem.id]: {
          status: isCorrect ? 'correct' : 'wrong',
          tries: (existing?.tries || 0) + 1,
          selectedIndex,
          topic: problem.topic,
          difficulty: problem.difficulty,
          grade: problem.grade || 4,
          skillId: problem.skillId,
          source: problem.source,
          examLabel: problem.examLabel,
          title: problem.title,
          updatedAt: Date.now(),
        },
      };

      let nextMistakes = [...prev.mistakes];
      if (!isCorrect) {
        const mistakeKey = problem.basedOnId || problem.id;
        const foundIdx = nextMistakes.findIndex(
          (m) => m.id === mistakeKey || m.problem.id === problem.id
        );
        if (foundIdx >= 0) {
          nextMistakes[foundIdx] = {
            ...nextMistakes[foundIdx],
            wrongChoice: selectedIndex,
            missedAt: Date.now(),
            twinStreak: 0,
            mastered: false,
          };
        } else {
          nextMistakes.unshift({
            id: mistakeKey,
            problem,
            wrongChoice: selectedIndex,
            missedAt: Date.now(),
            twinStreak: 0,
            mastered: false,
          });
        }
      }

      return {
        ...prev,
        honeyStars: prev.honeyStars + earnedStar,
        attempts: nextAttempts,
        mistakes: nextMistakes,
      };
    });
  }, []);

  const handleRecordTwinDrillResult = useCallback((mistakeId, isCorrect) => {
    setStore((prev) => {
      let bonusStars = 0;
      const nextMistakes = prev.mistakes.map((m) => {
        if (m.id !== mistakeId) return m;
        const nextStreak = isCorrect ? (m.twinStreak || 0) + 1 : 0;
        const nowMastered = nextStreak >= 2;
        if (nowMastered && !m.mastered) bonusStars = 3;
        return {
          ...m,
          twinStreak: nextStreak,
          mastered: m.mastered || nowMastered,
          masteredAt: nowMastered ? Date.now() : m.masteredAt,
        };
      });
      return {
        ...prev,
        honeyStars: prev.honeyStars + bonusStars,
        mistakes: nextMistakes,
      };
    });
  }, []);

  const handleSaveDailySet = useCallback((dailyKey, payload) => {
    setStore((prev) => {
      const wasDone = Boolean(prev.dailySets?.[dailyKey]?.completed);
      const bonus = payload.completed && !wasDone ? 5 : 0;
      return {
        ...prev,
        honeyStars: prev.honeyStars + bonus,
        dailySets: {
          ...prev.dailySets,
          [dailyKey]: payload,
        },
      };
    });
  }, []);

  const handleSaveMockResult = useCallback((result) => {
    setStore((prev) => ({
      ...prev,
      honeyStars: prev.honeyStars + Math.max(2, Math.round(result.score / 2)),
      mockHistory: [result, ...(prev.mockHistory || []).slice(0, 19)],
    }));
  }, []);

  const handleExportProgress = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bumblebee-math-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Progress backup downloaded!');
  };

  const handleImportProgress = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && typeof parsed === 'object' && parsed.attempts) {
          setStore((prev) => ({ ...prev, ...parsed }));
          showToast('Progress restored!');
        } else {
          showToast('Could not read that backup file.');
        }
      } catch {
        showToast('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const activeMistakeCount = (store.mistakes || []).filter((m) => !m.mastered).length;
  const currentGradeMeta = GRADES_BY_NUM[store.currentGrade || 4];

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => navigate('daily')}
          >
            <img
              src="./apple-touch-icon.png"
              alt="Bumble Bee Math mascot"
              className="brand-avatar"
            />
            <div className="brand-text">
              <div className="brand-title">Bumble Bee Math</div>
              <div className="brand-sub">AMC 8 Studio · 小蜜蜂数学书屋</div>
            </div>
          </button>

          <nav className="main-nav" aria-label="Primary navigation">
            <button
              type="button"
              id="nav-daily"
              className={`nav-tab ${view === 'daily' ? 'active' : ''}`}
              onClick={() => navigate('daily')}
            >
              <CalendarCheck size={16} />
              <span>Daily Buzz</span>
            </button>
            <button
              type="button"
              id="nav-practice"
              className={`nav-tab ${view === 'practice' ? 'active' : ''}`}
              onClick={() => navigate('practice')}
            >
              <LayoutGrid size={16} />
              <span>Grades &amp; Topics</span>
            </button>
            <button
              type="button"
              id="nav-mistakes"
              className={`nav-tab ${view === 'mistakes' ? 'active' : ''}`}
              onClick={() => navigate('mistakes')}
            >
              <Sparkles size={16} />
              <span>Mistake Coach</span>
              {activeMistakeCount > 0 && (
                <span className="nav-badge">{activeMistakeCount}</span>
              )}
            </button>
            <button
              type="button"
              id="nav-mock"
              className={`nav-tab ${view === 'mock' ? 'active' : ''}`}
              onClick={() => navigate('mock')}
            >
              <Clock size={16} />
              <span>Mock Exam</span>
            </button>
          </nav>

          <div className="header-right">
            <button
              type="button"
              className="grade-header-pill"
              title="Active grade level — click to explore Grades 4–8"
              onClick={() => navigate('practice')}
              style={{
                backgroundColor: currentGradeMeta?.bgTint,
                color: currentGradeMeta?.color,
                borderColor: currentGradeMeta?.borderTint,
              }}
            >
              <GraduationCap size={15} />
              <span>{currentGradeMeta?.label}</span>
            </button>
            <div className="honey-star-pill" title="Honey Stars earned">
              <Star size={15} fill="currentColor" />
              <span>{store.honeyStars}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="app-main">
        {view === 'daily' && (
          <DailyBuzzView
            store={store}
            onSelectGrade={handleSelectGrade}
            onRecordAnswer={handleRecordAnswer}
            onSaveDailySet={handleSaveDailySet}
            onNavigate={navigate}
          />
        )}
        {view === 'practice' && (
          <PracticeStudioView
            store={store}
            onSelectGrade={handleSelectGrade}
            onRecordAnswer={handleRecordAnswer}
          />
        )}
        {view === 'mistakes' && (
          <MistakeCoachView
            store={store}
            onRecordAnswer={handleRecordAnswer}
            onRecordTwinDrillResult={handleRecordTwinDrillResult}
            onNavigate={navigate}
          />
        )}
        {view === 'mock' && (
          <MockExamView
            store={store}
            onRecordAnswer={handleRecordAnswer}
            onSaveMockResult={handleSaveMockResult}
          />
        )}
      </main>

      <footer className="app-footer">
        <div className="footer-inner">
          <div className="footer-note">
            Bumble Bee Math · AMC 8 Studio — 71 past AMC 8 problems (2019–2024) grouped by Grades
            4–8 &amp; verified Similar Twin generator. Progress saves locally in this browser.
          </div>
          <div className="footer-actions">
            <button type="button" className="footer-link-btn" onClick={handleExportProgress}>
              <Download size={13} /> Save Backup
            </button>
            <label className="footer-link-btn">
              <Upload size={13} /> Restore
              <input
                type="file"
                accept="application/json"
                onChange={handleImportProgress}
                hidden
              />
            </label>
          </div>
        </div>
      </footer>

      {toast && <div className="toast-pill">{toast}</div>}
    </div>
  );
}
