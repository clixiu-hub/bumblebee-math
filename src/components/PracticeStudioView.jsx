import { useMemo, useState, useEffect } from 'react';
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
import GradePathBar from './GradePathBar';
import { TOPICS, DIFFICULTIES, GRADES_BY_NUM } from '../data/taxonomy';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { generateSimilarProblem, generateForFilter } from '../data/similarGenerator';

export default function PracticeStudioView({ store, onSelectGrade, onRecordAnswer }) {
  const [selectedGrade, setSelectedGrade] = useState(store.currentGrade || 4);
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedDiff, setSelectedDiff] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unsolved' | 'missed'
  const [activeProblem, setActiveProblem] = useState(null);
  const [generatedHistory, setGeneratedHistory] = useState([]);

  // Keep synced when user levels up from header/banner
  useEffect(() => {
    setSelectedGrade(store.currentGrade || 4);
  }, [store.currentGrade]);

  const handleGradeChange = (gradeOrAll, opts = {}) => {
    setSelectedGrade(gradeOrAll);
    setActiveProblem(null);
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

  const handleGenerateFresh = (baseProblem = null) => {
    const next = baseProblem
      ? generateSimilarProblem(baseProblem)
      : generateForFilter({
          grade: selectedGrade,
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
          <h1 className="page-heading">Grades, Topics & Difficulty</h1>
          <p className="page-lead">
            Start at <strong>Grade 4</strong> and climb smoothly up to <strong>Grade 8</strong> as
            she masters each level — or browse all {PAST_PROBLEMS.length} authentic past AMC 8
            questions by topic and difficulty.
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

      {/* Topic Selector Cards (counts dynamically respect the selected grade!) */}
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
              : `Generate Grade ${selectedGrade} Twin`}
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
                ? `Generate Fresh Grade ${activeProblem.grade} Twin`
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
          {unsolvedInCategory.length === 0 && (
            <div className="infinite-banner">
              <Sparkles size={22} className="amber-icon" />
              <div className="infinite-banner-text">
                <strong>You solved every past AMC 8 question in this filter!</strong>
                <p>
                  Keep practicing with unlimited freshly generated twins matched to{' '}
                  {selectedGrade === 'all' ? 'your selected topic' : `Grade ${selectedGrade}`} — or
                  step up to the next grade!
                </p>
              </div>
              <button type="button" className="amber-btn" onClick={() => handleGenerateFresh()}>
                <Sparkles size={16} />
                Generate Fresh Twin
              </button>
            </div>
          )}

          {filteredPast.length === 0 ? (
            <div className="empty-state-card">
              <Sparkles size={26} className="amber-icon" />
              <h3>No past exam problems match this exact combination</h3>
              <p>
                Try switching the AMC Tier or Topic back to <strong>All</strong>, or generate a
                brand-new verified similar problem right now!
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
                          <XCircle size={14} /> Review
                        </span>
                      )}
                      {!att && <span className="status-chip new">Start →</span>}
                    </div>
                  </button>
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
                    : `Generate a Fresh Grade ${selectedGrade} Twin`}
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
