import { useMemo, useState, useEffect } from 'react';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  BookOpen,
  Shuffle,
  Layers,
  Filter,
  Target,
  ArrowRight,
} from 'lucide-react';
import ProblemCard from './ProblemCard';
import GradePathBar from './GradePathBar';
import { TOPICS, DIFFICULTIES, GRADES_BY_NUM } from '../data/taxonomy';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { generateSimilarProblem, generateForFilter } from '../data/similarGenerator';

export default function PracticeStudioView({
  store,
  onSelectGrade,
  onRecordAnswer,
  onRecordTwinDrillResult,
  onNavigate,
}) {
  const [selectedGrade, setSelectedGrade] = useState(store.currentGrade || 4);
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedDiff, setSelectedDiff] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unsolved' | 'missed'
  const [activeProblem, setActiveProblem] = useState(null);
  const [activeMistakeId, setActiveMistakeId] = useState(null);
  const [generatedHistory, setGeneratedHistory] = useState([]);

  useEffect(() => {
    setSelectedGrade(store.currentGrade || 4);
  }, [store.currentGrade]);

  const handleGradeChange = (gradeOrAll, opts = {}) => {
    setSelectedGrade(gradeOrAll);
    setActiveProblem(null);
    setActiveMistakeId(null);
    if (gradeOrAll !== 'all' && (opts.setAsCurrent || Number(gradeOrAll) !== store.currentGrade)) {
      onSelectGrade(Number(gradeOrAll));
    }
  };

  const filteredPast = useMemo(() => {
    return PAST_PROBLEMS.filter((p) => {
      if (selectedGrade !== 'all' && p.grade !== Number(selectedGrade)) return false;
      if (selectedTopic !== 'all' && p.topic !== selectedTopic) return false;
      if (selectedDiff !== 'all' && p.difficulty !== selectedDiff) return false;
      const att = store.attempts?.[p.id];
      if (statusFilter === 'unsolved' && att?.status === 'correct') return false;
      if (statusFilter === 'missed' && att?.status !== 'wrong') return false;
      return true;
    });
  }, [selectedGrade, selectedTopic, selectedDiff, statusFilter, store.attempts]);

  const unsolvedInCategory = useMemo(() => {
    return PAST_PROBLEMS.filter((p) => {
      if (selectedGrade !== 'all' && p.grade !== Number(selectedGrade)) return false;
      if (selectedTopic !== 'all' && p.topic !== selectedTopic) return false;
      if (selectedDiff !== 'all' && p.difficulty !== selectedDiff) return false;
      return store.attempts?.[p.id]?.status !== 'correct';
    });
  }, [selectedGrade, selectedTopic, selectedDiff, store.attempts]);

  const solvedPastCount = useMemo(() => {
    return PAST_PROBLEMS.filter((p) => store.attempts?.[p.id]?.status === 'correct').length;
  }, [store.attempts]);

  const activeMistakeEntry = useMemo(() => {
    if (!activeMistakeId) return null;
    return (store.mistakes || []).find((m) => m.id === activeMistakeId) || null;
  }, [activeMistakeId, store.mistakes]);

  const handleGenerateFresh = (baseProblem = null) => {
    const next = baseProblem
      ? generateSimilarProblem(baseProblem)
      : generateForFilter({
          grade: selectedGrade,
          topic: selectedTopic,
          difficulty: selectedDiff,
          avoidSkillId: activeProblem?.skillId,
        });
    if (baseProblem) {
      const mKey = baseProblem.basedOnId || baseProblem.id;
      const isInMistakes = (store.mistakes || []).some((m) => m.id === mKey && !m.mastered);
      setActiveMistakeId(isInMistakes ? mKey : null);
    } else {
      setActiveMistakeId(null);
    }
    setGeneratedHistory((prev) => [next, ...prev.slice(0, 19)]);
    setActiveProblem(next);
  };

  const handleAnswerInStudio = (prob, selectedIndex, isCorrect) => {
    onRecordAnswer(prob, selectedIndex, isCorrect);
    if (!isCorrect) {
      setActiveMistakeId(prob.basedOnId || prob.id);
    } else if (prob.source === 'generated' && activeMistakeId && onRecordTwinDrillResult) {
      onRecordTwinDrillResult(activeMistakeId, true);
    }
  };

  const handleNextInStudio = () => {
    if (!activeProblem) return;
    if (activeProblem.source === 'past') {
      const idx = filteredPast.findIndex((p) => p.id === activeProblem.id);
      if (idx >= 0 && idx < filteredPast.length - 1) {
        setActiveProblem(filteredPast[idx + 1]);
        setActiveMistakeId(null);
        return;
      }
      handleGenerateFresh();
    } else if (activeMistakeEntry && !activeMistakeEntry.mastered) {
      handleGenerateFresh(activeMistakeEntry.problem);
    } else {
      handleGenerateFresh();
    }
  };

  const activeAttempt =
    activeProblem && activeProblem.source === 'past' ? store.attempts?.[activeProblem.id] : null;

  return (
    <section className="studio-section">
      {/* Header */}
      <div className="section-header-row">
        <div>
          <h1 className="page-heading">Grades &amp; Topics Practice</h1>
          <p className="page-lead">
            Start at <strong>Grade 4</strong> and climb up to <strong>Grade 8</strong> at your own
            weekly pace. Any missed question is automatically saved to{' '}
            <strong>Mistake Coach</strong>, and you can generate unlimited{' '}
            <strong>Similar Questions</strong> right away!
          </p>
        </div>
        <div className="header-progress-badge">
          <BookOpen size={16} />
          <span>
            <strong>{solvedPastCount}</strong> / {PAST_PROBLEMS.length} Past AMC 8 Solved
          </span>
        </div>
      </div>

      {/* Visual Grade 4 -> 8 Ladder */}
      <GradePathBar
        store={store}
        selectedGrade={selectedGrade}
        onSelectGrade={handleGradeChange}
        showAllOption
      />

      {/* Topic Selector Cards */}
      <div className="topic-grid">
        <button
          type="button"
          className={`topic-tile ${selectedTopic === 'all' ? 'active' : ''}`}
          onClick={() => {
            setSelectedTopic('all');
            setActiveProblem(null);
            setActiveMistakeId(null);
          }}
        >
          <div className="topic-tile-top">
            <Layers size={16} />
            <span className="topic-count">
              {
                PAST_PROBLEMS.filter(
                  (p) => selectedGrade === 'all' || p.grade === Number(selectedGrade)
                ).length
              }{' '}
              Qs
            </span>
          </div>
          <div className="topic-tile-name">All Topics</div>
          <div className="topic-tile-sub">
            {selectedGrade === 'all' ? 'All grades' : `In Grade ${selectedGrade}`}
          </div>
        </button>

        {TOPICS.map((t) => {
          const allInTopic = PAST_PROBLEMS.filter(
            (p) =>
              p.topic === t.id &&
              (selectedGrade === 'all' || p.grade === Number(selectedGrade))
          );
          const solvedInTopic = allInTopic.filter(
            (p) => store.attempts?.[p.id]?.status === 'correct'
          ).length;
          return (
            <button
              key={t.id}
              type="button"
              className={`topic-tile ${selectedTopic === t.id ? 'active' : ''}`}
              style={{ '--topic-accent': t.color, '--topic-bg': t.bgTint }}
              onClick={() => {
                setSelectedTopic(t.id);
                setActiveProblem(null);
                setActiveMistakeId(null);
              }}
            >
              <div className="topic-tile-top">
                <span className="topic-dot" style={{ backgroundColor: t.color }} />
                <span className="topic-count">
                  {solvedInTopic}/{allInTopic.length} solved
                </span>
              </div>
              <div className="topic-tile-name">{t.shortName}</div>
              <div className="topic-tile-sub">{t.cnLabel}</div>
            </button>
          );
        })}
      </div>

      {/* Difficulty + Status + Generate Bar */}
      <div className="filter-toolbar">
        <div className="filter-group">
          <span className="filter-label">
            <Filter size={14} /> AMC Tier:
          </span>
          <button
            type="button"
            className={`filter-pill ${selectedDiff === 'all' ? 'active' : ''}`}
            onClick={() => {
              setSelectedDiff('all');
              setActiveProblem(null);
            }}
          >
            All Tiers
          </button>
          {DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              type="button"
              className={`filter-pill ${selectedDiff === d.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedDiff(d.id);
                setActiveProblem(null);
              }}
            >
              {d.label} <small>({d.amcRange})</small>
            </button>
          ))}
        </div>

        <div className="filter-group">
          {['all', 'unsolved', 'missed'].map((st) => (
            <button
              key={st}
              type="button"
              className={`filter-pill subtle ${statusFilter === st ? 'active' : ''}`}
              onClick={() => {
                setStatusFilter(st);
                setActiveProblem(null);
              }}
            >
              {st === 'all' ? 'All' : st === 'unsolved' ? 'Unsolved' : 'Missed'}
            </button>
          ))}
          <button
            type="button"
            id="generate-fresh-btn"
            className="amber-btn compact"
            onClick={() => handleGenerateFresh()}
          >
            <Sparkles size={15} />
            {selectedGrade === 'all'
              ? 'Generate Similar Question'
              : `Generate Grade ${selectedGrade} Similar Q`}
          </button>
        </div>
      </div>

      {/* Active Problem Solver Mode OR Question Catalog */}
      {activeProblem ? (
        <div className="active-solver-wrap">
          <div className="solver-breadcrumb">
            <button
              type="button"
              className="ghost-btn"
              onClick={() => {
                setActiveProblem(null);
                setActiveMistakeId(null);
              }}
            >
              ← Back to Question List ({filteredPast.length})
            </button>

            <div className="solver-right-actions">
              {activeMistakeEntry && activeProblem.source === 'generated' && (
                <span className="drill-progress-pill">
                  <Target size={14} />
                  {activeMistakeEntry.mastered ? (
                    <span className="ok-text">Mistake Mastered ✓ (2/2)</span>
                  ) : (
                    <span>
                      Similar Practice Streak: {activeMistakeEntry.twinStreak || 0} / 2 to master
                    </span>
                  )}
                </span>
              )}
              <button type="button" className="ghost-btn" onClick={() => handleGenerateFresh(activeProblem)}>
                <Shuffle size={14} /> New Similar Question
              </button>
            </div>
          </div>

          <ProblemCard
            problem={activeProblem}
            initialSelected={null}
            initialSubmitted={false}
            onSubmitAnswer={handleAnswerInStudio}
            onGenerateSimilar={handleGenerateFresh}
            onOpenMistakes={() => onNavigate('mistakes')}
            onNext={handleNextInStudio}
            nextLabel={
              activeProblem.source === 'generated' &&
              activeMistakeEntry &&
              !activeMistakeEntry.mastered
                ? 'Next Similar Question'
                : activeProblem.source === 'past' &&
                    filteredPast.findIndex((p) => p.id === activeProblem.id) ===
                      filteredPast.length - 1
                  ? `Generate Fresh Grade ${activeProblem.grade} Similar Q`
                  : 'Next Question'
            }
            badgeExtra={
              activeAttempt?.status === 'correct' ? (
                <span className="meta-pill solved-pill">✓ Previously Solved</span>
              ) : activeAttempt?.status === 'wrong' ? (
                <span className="meta-pill missed-pill">In Mistake Coach</span>
              ) : null
            }
          />
        </div>
      ) : (
        <>
          {unsolvedInCategory.length === 0 && (
            <div className="infinite-banner">
              <Sparkles size={22} className="amber-icon" />
              <div className="infinite-banner-text">
                <strong>You solved every past AMC 8 question in this filter!</strong>
                <p>
                  Keep practicing with unlimited freshly generated Similar Questions matched to{' '}
                  {selectedGrade === 'all' ? 'your selected topic' : `Grade ${selectedGrade}`} — or
                  step up to the next grade!
                </p>
              </div>
              <button type="button" className="amber-btn" onClick={() => handleGenerateFresh()}>
                <Sparkles size={16} />
                Generate Similar Question
              </button>
            </div>
          )}

          {filteredPast.length === 0 ? (
            <div className="empty-state-card">
              <Sparkles size={26} className="amber-icon" />
              <h3>No past exam problems match this exact filter</h3>
              <p>
                Switch the AMC Tier or Topic back to <strong>All</strong>, or generate a brand-new
                verified Similar Question right now!
              </p>
              <button type="button" className="amber-btn" onClick={() => handleGenerateFresh()}>
                <Sparkles size={16} />
                Generate Similar Question
              </button>
            </div>
          ) : (
            <div className="question-bank-grid">
              {filteredPast.map((p) => {
                const att = store.attempts?.[p.id];
                const tMeta = TOPICS.find((t) => t.id === p.topic);
                const gMeta = GRADES_BY_NUM[p.grade];
                return (
                  <div
                    key={p.id}
                    className={`bank-item-card ${att?.status === 'correct' ? 'is-solved' : att?.status === 'wrong' ? 'is-missed' : ''}`}
                  >
                    <button
                      type="button"
                      className="bank-item-click"
                      onClick={() => {
                        setActiveProblem(p);
                        setActiveMistakeId(att?.status === 'wrong' ? p.id : null);
                      }}
                    >
                      <div className="bank-item-top">
                        <span className="bank-exam-tag">{p.examLabel}</span>
                        <span
                          className="bank-diff-tag"
                          style={{ backgroundColor: gMeta?.bgTint, color: gMeta?.color }}
                        >
                          {gMeta?.label}
                        </span>
                      </div>
                      <div className="bank-item-title">{p.title}</div>
                      <div className="bank-item-footer">
                        <span className="bank-topic-tag" style={{ color: tMeta?.color }}>
                          {tMeta?.shortName}
                        </span>
                        {att?.status === 'correct' && (
                          <span className="status-chip ok">
                            <CheckCircle2 size={14} /> Solved
                          </span>
                        )}
                        {att?.status === 'wrong' && (
                          <span className="status-chip bad">
                            <XCircle size={14} /> Missed · Retry
                          </span>
                        )}
                        {!att && <span className="status-chip new">Start →</span>}
                      </div>
                    </button>

                    {att?.status === 'wrong' && (
                      <button
                        type="button"
                        className="card-similar-strip"
                        onClick={() => handleGenerateFresh(p)}
                      >
                        <Sparkles size={13} />
                        <span>Practice a Similar Question</span>
                        <ArrowRight size={13} />
                      </button>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                className="bank-item-card is-generator-card"
                onClick={() => handleGenerateFresh()}
              >
                <div className="bank-item-top">
                  <span className="bank-exam-tag">Unlimited Practice</span>
                  <Sparkles size={16} className="amber-icon" />
                </div>
                <div className="bank-item-title">
                  {selectedGrade === 'all'
                    ? 'Generate a Fresh Similar Question'
                    : `Generate a Fresh Grade ${selectedGrade} Similar Q`}
                </div>
                <div className="bank-item-footer">
                  <span className="bank-topic-tag">New numbers &amp; verified solution</span>
                  <span className="status-chip amber">Create →</span>
                </div>
              </button>
            </div>
          )}

          {generatedHistory.length > 0 && (
            <div className="recent-twins-strip">
              <span>Recently generated in this session:</span>
              <div className="recent-twins-pills">
                {generatedHistory.slice(0, 6).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className="filter-pill subtle"
                    onClick={() => setActiveProblem(g)}
                  >
                    <Sparkles size={12} /> G{g.grade} · {g.title}
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
