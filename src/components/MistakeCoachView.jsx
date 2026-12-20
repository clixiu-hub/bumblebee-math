import { useState, useMemo } from 'react';
import {
  Sparkles,
  CheckCircle2,
  RotateCcw,
  Trophy,
  AlertCircle,
  ArrowRight,
  Target,
} from 'lucide-react';
import ProblemCard from './ProblemCard';
import { TOPICS, TOPICS_BY_ID, DIFFICULTIES_BY_ID, CHOICE_LETTERS } from '../data/taxonomy';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { generateSimilarProblem } from '../data/similarGenerator';

export default function MistakeCoachView({
  store,
  onRecordAnswer,
  onRecordTwinDrillResult,
  onNavigate,
}) {
  const [drillState, setDrillState] = useState(null);
  // drillState = { mistakeEntry, mode: 'twin' | 'original', currentProblem, streakInDrill }

  const mistakes = store.mistakes || [];
  const activeMistakes = mistakes.filter((m) => !m.mastered);
  const masteredMistakes = mistakes.filter((m) => m.mastered);

  const topicStats = useMemo(() => {
    return TOPICS.map((t) => {
      const totalPast = PAST_PROBLEMS.filter((p) => p.topic === t.id).length;
      const attemptsInTopic = Object.values(store.attempts || {}).filter((a) => a.topic === t.id);
      const correctCount = attemptsInTopic.filter((a) => a.status === 'correct').length;
      const missedCount = activeMistakes.filter((m) => m.problem.topic === t.id).length;
      const accuracy =
        attemptsInTopic.length > 0
          ? Math.round((correctCount / attemptsInTopic.length) * 100)
          : null;
      return { ...t, totalPast, correctCount, attemptsCount: attemptsInTopic.length, missedCount, accuracy };
    });
  }, [store.attempts, activeMistakes]);

  const startTwinDrill = (mistakeEntry) => {
    const twin = generateSimilarProblem(mistakeEntry.problem);
    twin.examLabel = `Mastery Twin #${(mistakeEntry.twinStreak || 0) + 1} · ${mistakeEntry.problem.examLabel}`;
    setDrillState({
      mistakeId: mistakeEntry.id,
      mistakeEntry,
      mode: 'twin',
      currentProblem: twin,
      streak: mistakeEntry.twinStreak || 0,
    });
  };

  const startOriginalRetry = (mistakeEntry) => {
    setDrillState({
      mistakeId: mistakeEntry.id,
      mistakeEntry,
      mode: 'original',
      currentProblem: mistakeEntry.problem,
      streak: mistakeEntry.twinStreak || 0,
    });
  };

  const handleDrillSubmit = (prob, selectedIndex, isCorrect) => {
    onRecordAnswer(prob, selectedIndex, isCorrect);
    if (!drillState) return;
    if (drillState.mode === 'twin') {
      const nextStreak = isCorrect ? drillState.streak + 1 : 0;
      onRecordTwinDrillResult(drillState.mistakeId, isCorrect);
      setDrillState((prev) => (prev ? { ...prev, streak: nextStreak } : null));
    }
  };

  const handleNextTwinInDrill = () => {
    if (!drillState) return;
    if (drillState.streak >= 2) {
      setDrillState(null);
      return;
    }
    const nextTwin = generateSimilarProblem(drillState.mistakeEntry.problem);
    nextTwin.examLabel = `Mastery Twin #${drillState.streak + 1} · ${drillState.mistakeEntry.problem.examLabel}`;
    setDrillState((prev) => ({
      ...prev,
      mode: 'twin',
      currentProblem: nextTwin,
    }));
  };

  return (
    <section className="studio-section">
      <div className="section-header-row">
        <div>
          <h1 className="page-heading">Mistake Coach & Mastery</h1>
          <p className="page-lead">
            Every missed problem is saved here automatically. Solve <strong>2 Similar Twins in a row</strong>{' '}
            to turn a tricky pattern into a mastered superpower!
          </p>
        </div>
        <div className="header-progress-badge">
          <Trophy size={16} />
          <span>
            <strong>{masteredMistakes.length}</strong> Mastered ·{' '}
            <strong>{activeMistakes.length}</strong> Active
          </span>
        </div>
      </div>

      {/* Focused Twin Mastery Drill View */}
      {drillState ? (
        <div className="active-solver-wrap">
          <div className="drill-banner">
            <button type="button" className="ghost-btn" onClick={() => setDrillState(null)}>
              ← Back to Mistake Notebook
            </button>
            <div className="drill-progress-pill">
              <Target size={15} />
              {drillState.mode === 'original' ? (
                <span>Retrying Original Problem</span>
              ) : drillState.streak >= 2 ? (
                <span className="ok-text">Mastered! 2/2 Similar Twins Conquered!</span>
              ) : (
                <span>Twin Mastery Progress: {drillState.streak} / 2 in a row</span>
              )}
            </div>
          </div>

          <ProblemCard
            problem={drillState.currentProblem}
            onSubmitAnswer={handleDrillSubmit}
            onGenerateSimilar={() => {
              const nextTwin = generateSimilarProblem(drillState.mistakeEntry.problem);
              setDrillState((prev) => ({ ...prev, mode: 'twin', currentProblem: nextTwin }));
            }}
            onNext={handleNextTwinInDrill}
            nextLabel={
              drillState.streak >= 2
                ? 'Finish & Return to Notebook'
                : 'Next Similar Twin'
            }
          />
        </div>
      ) : (
        <>
          {/* Topic Mastery Bars */}
          <div className="mastery-grid">
            {topicStats.map((t) => (
              <div key={t.id} className="mastery-card">
                <div className="mastery-card-top">
                  <span className="mastery-topic-name">{t.shortName}</span>
                  <span className="mastery-acc" style={{ color: t.color }}>
                    {t.accuracy === null ? 'Not tried yet' : `${t.accuracy}% accuracy`}
                  </span>
                </div>
                <div className="mastery-bar-track">
                  <div
                    className="mastery-bar-fill"
                    style={{
                      width: `${t.accuracy ?? 0}%`,
                      backgroundColor: t.color,
                    }}
                  />
                </div>
                <div className="mastery-card-meta">
                  <span>{t.attemptsCount} attempted</span>
                  {t.missedCount > 0 ? (
                    <span className="needs-buzz">{t.missedCount} to review</span>
                  ) : (
                    <span className="all-clear">All clear</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Active Mistakes List */}
          <div className="subsection-title">
            <AlertCircle size={18} className="terra-icon" />
            <h2>Needs Extra Buzz ({activeMistakes.length})</h2>
          </div>

          {activeMistakes.length === 0 ? (
            <div className="empty-state-card">
              <Trophy size={28} className="green-icon" />
              <h3>Your Mistake Notebook is spotless!</h3>
              <p>
                Whenever she misses a question in Grades &amp; Topics or a Mock Exam, it is saved
                right here automatically with unlimited Similar Question drills to turn mistakes
                into strengths.
              </p>
              <button
                type="button"
                className="primary-btn"
                onClick={() => onNavigate('practice')}
              >
                Explore AMC 8 Topics
                <ArrowRight size={15} />
              </button>
            </div>
          ) : (
            <div className="mistake-list">
              {activeMistakes.map((entry) => {
                const p = entry.problem;
                const tMeta = TOPICS_BY_ID[p.topic];
                const dMeta = DIFFICULTIES_BY_ID[p.difficulty];
                return (
                  <div key={entry.id} className="mistake-card">
                    <div className="mistake-card-main">
                      <div className="problem-badges">
                        <span
                          className="meta-pill"
                          style={{ backgroundColor: tMeta?.bgTint, color: tMeta?.color }}
                        >
                          {tMeta?.shortName}
                        </span>
                        <span
                          className="meta-pill"
                          style={{ backgroundColor: dMeta?.bgTint, color: dMeta?.color }}
                        >
                          {dMeta?.label}
                        </span>
                        <span className="meta-pill source-pill is-past">{p.examLabel}</span>
                      </div>
                      <h3 className="mistake-title">{p.title}</h3>
                      <p className="mistake-meta">
                        Last picked ({CHOICE_LETTERS[entry.wrongChoice]}) · Correct is (
                        {CHOICE_LETTERS[p.answerIndex]}) · Twin Mastery:{' '}
                        <strong>{entry.twinStreak || 0}/2</strong>
                      </p>
                    </div>
                    <div className="mistake-card-actions">
                      <button
                        type="button"
                        className="amber-btn"
                        onClick={() => startTwinDrill(entry)}
                      >
                        <Sparkles size={15} />
                        Drill Similar Twins
                      </button>
                      <button
                        type="button"
                        className="ghost-btn"
                        onClick={() => startOriginalRetry(entry)}
                      >
                        <RotateCcw size={14} />
                        Retry Original
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Mastered Archive */}
          {masteredMistakes.length > 0 && (
            <>
              <div className="subsection-title" style={{ marginTop: 28 }}>
                <CheckCircle2 size={18} className="green-icon" />
                <h2>Conquered & Mastered ({masteredMistakes.length})</h2>
              </div>
              <div className="mastered-grid">
                {masteredMistakes.map((entry) => (
                  <div key={entry.id} className="mastered-chip-card">
                    <div>
                      <strong>{entry.problem.title}</strong>
                      <small>{entry.problem.examLabel}</small>
                    </div>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => startTwinDrill(entry)}
                    >
                      <Sparkles size={13} /> Practice Again
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </section>
  );
}
