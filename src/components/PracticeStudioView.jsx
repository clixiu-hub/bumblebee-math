import { useMemo, useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  BookOpen,
  Shuffle,
  Layers,
  Filter,
} from 'lucide-react';
import ProblemCard from './ProblemCard';
import { TOPICS, DIFFICULTIES } from '../data/taxonomy';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { generateSimilarProblem, generateForFilter } from '../data/similarGenerator';

export default function PracticeStudioView({ store, onRecordAnswer }) {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedDiff, setSelectedDiff] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unsolved' | 'missed'
  const [activeProblem, setActiveProblem] = useState(null);
  const [generatedHistory, setGeneratedHistory] = useState([]);

  const filteredPast = useMemo(() => {
    return PAST_PROBLEMS.filter((p) => {
      if (selectedTopic !== 'all' && p.topic !== selectedTopic) return false;
      if (selectedDiff !== 'all' && p.difficulty !== selectedDiff) return false;
      const att = store.attempts?.[p.id];
      if (statusFilter === 'unsolved' && att?.status === 'correct') return false;
      if (statusFilter === 'missed' && att?.status !== 'wrong') return false;
      return true;
    });
  }, [selectedTopic, selectedDiff, statusFilter, store.attempts]);

  const unsolvedInCategory = useMemo(() => {
    return PAST_PROBLEMS.filter((p) => {
      if (selectedTopic !== 'all' && p.topic !== selectedTopic) return false;
      if (selectedDiff !== 'all' && p.difficulty !== selectedDiff) return false;
      return store.attempts?.[p.id]?.status !== 'correct';
    });
  }, [selectedTopic, selectedDiff, store.attempts]);

  const solvedPastCount = useMemo(() => {
    return PAST_PROBLEMS.filter((p) => store.attempts?.[p.id]?.status === 'correct').length;
  }, [store.attempts]);

  const handleGenerateFresh = (baseProblem = null) => {
    const next = baseProblem
      ? generateSimilarProblem(baseProblem)
      : generateForFilter({
          topic: selectedTopic,
          difficulty: selectedDiff,
          avoidSkillId: activeProblem?.skillId,
        });
    setGeneratedHistory((prev) => [next, ...prev.slice(0, 19)]);
    setActiveProblem(next);
  };

  const handleNextInStudio = () => {
    if (!activeProblem) return;
    if (activeProblem.source === 'past') {
      const idx = filteredPast.findIndex((p) => p.id === activeProblem.id);
      if (idx >= 0 && idx < filteredPast.length - 1) {
        setActiveProblem(filteredPast[idx + 1]);
        return;
      }
      // Ran out of past problems in this category -> seamlessly generate a fresh similar one!
      handleGenerateFresh();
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
          <h1 className="page-heading">Topics & Difficulty Explorer</h1>
          <p className="page-lead">
            Browse {PAST_PROBLEMS.length} authentic past AMC 8 exam questions (2020–2024) by topic
            and level — or generate unlimited similar questions whenever you want more practice.
          </p>
        </div>
        <div className="header-progress-badge">
          <BookOpen size={16} />
          <span>
            <strong>{solvedPastCount}</strong> / {PAST_PROBLEMS.length} Past AMC 8 Solved
          </span>
        </div>
      </div>

      {/* Topic Selector Cards */}
      <div className="topic-grid">
        <button
          type="button"
          className={`topic-tile ${selectedTopic === 'all' ? 'active' : ''}`}
          onClick={() => {
            setSelectedTopic('all');
            setActiveProblem(null);
          }}
        >
          <div className="topic-tile-top">
            <Layers size={16} />
            <span className="topic-count">{PAST_PROBLEMS.length} Qs</span>
          </div>
          <div className="topic-tile-name">All AMC 8 Topics</div>
          <div className="topic-tile-sub">Full competition spectrum</div>
        </button>

        {TOPICS.map((t) => {
          const allInTopic = PAST_PROBLEMS.filter((p) => p.topic === t.id);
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
            <Filter size={14} /> Difficulty:
          </span>
          <button
            type="button"
            className={`filter-pill ${selectedDiff === 'all' ? 'active' : ''}`}
            onClick={() => {
              setSelectedDiff('all');
              setActiveProblem(null);
            }}
          >
            All Levels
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
            Generate Similar Question
          </button>
        </div>
      </div>

      {/* Active Problem Solver Mode OR Question Catalog */}
      {activeProblem ? (
        <div className="active-solver-wrap">
          <div className="solver-breadcrumb">
            <button type="button" className="ghost-btn" onClick={() => setActiveProblem(null)}>
              ← Back to Question List ({filteredPast.length})
            </button>
            <button type="button" className="ghost-btn" onClick={() => handleGenerateFresh()}>
              <Shuffle size={14} /> New Question in This Filter
            </button>
          </div>
          <ProblemCard
            problem={activeProblem}
            initialSelected={null}
            initialSubmitted={false}
            onSubmitAnswer={onRecordAnswer}
            onGenerateSimilar={handleGenerateFresh}
            onNext={handleNextInStudio}
            nextLabel={
              activeProblem.source === 'past' &&
              filteredPast.findIndex((p) => p.id === activeProblem.id) === filteredPast.length - 1
                ? 'Generate Fresh Similar Question'
                : 'Next Question'
            }
            badgeExtra={
              activeAttempt?.status === 'correct' ? (
                <span className="meta-pill solved-pill">✓ Previously Solved</span>
              ) : null
            }
          />
        </div>
      ) : (
        <>
          {/* Out-of-past-questions banner when all past problems in this slice are solved */}
          {unsolvedInCategory.length === 0 && (
            <div className="infinite-banner">
              <Sparkles size={22} className="amber-icon" />
              <div className="infinite-banner-text">
                <strong>You solved every past AMC 8 question in this category!</strong>
                <p>
                  Never run out of practice — launch unlimited freshly generated AMC 8 twins with
                  verified answers, diagrams, and step-by-step solutions.
                </p>
              </div>
              <button type="button" className="amber-btn" onClick={() => handleGenerateFresh()}>
                <Sparkles size={16} />
                Generate Fresh Twin
              </button>
            </div>
          )}

          {/* Question Grid */}
          {filteredPast.length === 0 ? (
            <div className="empty-state-card">
              <Sparkles size={26} className="amber-icon" />
              <h3>No past exam problems match this filter right now</h3>
              <p>
                Switch the status filter back to <strong>All</strong>, or generate a brand-new
                verified similar AMC 8 problem right now!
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
                const dMeta = DIFFICULTIES.find((d) => d.id === p.difficulty);
                return (
                  <button
                    key={p.id}
                    type="button"
                    className={`bank-item-card ${att?.status === 'correct' ? 'is-solved' : att?.status === 'wrong' ? 'is-missed' : ''}`}
                    onClick={() => setActiveProblem(p)}
                  >
                    <div className="bank-item-top">
                      <span className="bank-exam-tag">{p.examLabel}</span>
                      <span
                        className="bank-diff-tag"
                        style={{ backgroundColor: dMeta?.bgTint, color: dMeta?.color }}
                      >
                        {dMeta?.label}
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
                          <XCircle size={14} /> Review
                        </span>
                      )}
                      {!att && <span className="status-chip new">Start →</span>}
                    </div>
                  </button>
                );
              })}

              {/* Always-available Infinite Twin Generator Card at the end of every list */}
              <button
                type="button"
                className="bank-item-card is-generator-card"
                onClick={() => handleGenerateFresh()}
              >
                <div className="bank-item-top">
                  <span className="bank-exam-tag">Unlimited Practice</span>
                  <Sparkles size={16} className="amber-icon" />
                </div>
                <div className="bank-item-title">Generate a Fresh Similar Question</div>
                <div className="bank-item-footer">
                  <span className="bank-topic-tag">New numbers & verified solution</span>
                  <span className="status-chip amber">Create →</span>
                </div>
              </button>
            </div>
          )}

          {/* Recent Generated Twins in this session */}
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
                    <Sparkles size={12} /> {g.title}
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
