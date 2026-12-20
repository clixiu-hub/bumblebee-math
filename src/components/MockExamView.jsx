import { useState, useEffect } from 'react';
import {
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  Sparkles,
  Play,
  Eye,
  EyeOff,
  Award,
  RotateCcw,
} from 'lucide-react';
import MathText from './MathText';
import ProblemDiagram from './ProblemDiagram';
import Scratchpad from './Scratchpad';
import ProblemCard from './ProblemCard';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { generateForFilter, generateSimilarProblem } from '../data/similarGenerator';
import { TOPICS_BY_ID, DIFFICULTIES_BY_ID, GRADES_BY_NUM, CHOICE_LETTERS } from '../data/taxonomy';

function buildMockPaper(mode, currentGrade = 4) {
  const shuffleArr = (arr) => {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };
  const pickLevel = (diff, count) => {
    const pool = shuffleArr(PAST_PROBLEMS.filter((p) => p.difficulty === diff));
    const list = pool.slice(0, count);
    while (list.length < count) {
      list.push(generateForFilter({ difficulty: diff }));
    }
    return list;
  };

  if (mode === 'grade-mini') {
    const g = Number(currentGrade) || 4;
    const pool = shuffleArr(PAST_PROBLEMS.filter((p) => p.grade === g));
    const list = pool.slice(0, 8);
    while (list.length < 8) {
      list.push(generateForFilter({ grade: g }));
    }
    return {
      mode: 'grade-mini',
      title: `Grade ${g} Mini-Mock (8 Questions)`,
      durationSec: 15 * 60,
      questions: list,
    };
  }

  if (mode === 'sprint') {
    // 10 questions: 4 Easy (#1-4), 4 Medium (#5-8), 2 Hard (#9-10) — 16 minutes
    return {
      mode: 'sprint',
      title: '10-Question AMC 8 Sprint',
      durationSec: 16 * 60,
      questions: [...pickLevel('easy', 4), ...pickLevel('medium', 4), ...pickLevel('hard', 2)],
    };
  }
  // Full 25-question official AMC 8 pacing: 10 Easy, 8 Medium, 7 Hard — 40 minutes
  return {
    mode: 'full',
    title: 'Full 25-Question AMC 8 Mock',
    durationSec: 40 * 60,
    questions: [...pickLevel('easy', 10), ...pickLevel('medium', 8), ...pickLevel('hard', 7)],
  };
}

function formatTime(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export default function MockExamView({ store, onRecordAnswer, onSaveMockResult }) {
  const [phase, setPhase] = useState('lobby'); // 'lobby' | 'exam' | 'report'
  const [paper, setPaper] = useState(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [flagged, setFlagged] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [hideTimer, setHideTimer] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [reviewTwin, setReviewTwin] = useState(null);
  const [expandedSolution, setExpandedSolution] = useState(null);

  useEffect(() => {
    if (phase !== 'exam') return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Auto-submit if clock hits 0
  useEffect(() => {
    if (phase === 'exam' && secondsLeft === 0 && paper) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, phase]);

  const startExam = (mode) => {
    const newPaper = buildMockPaper(mode, store.currentGrade || 4);
    setPaper(newPaper);
    setIdx(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(newPaper.durationSec);
    setReviewTwin(null);
    setExpandedSolution(null);
    setPhase('exam');
  };

  const finishExam = () => {
    if (!paper) return;
    let score = 0;
    const missedProblems = [];
    const byTopic = {};

    for (const q of paper.questions) {
      const sel = answers[q.id];
      const isCorrect = sel === q.answerIndex;
      if (isCorrect) score++;
      else missedProblems.push(q);

      if (!byTopic[q.topic]) byTopic[q.topic] = { right: 0, total: 0 };
      byTopic[q.topic].total++;
      if (isCorrect) byTopic[q.topic].right++;

      if (sel !== undefined) {
        onRecordAnswer(q, sel, isCorrect);
      }
    }

    onSaveMockResult({
      id: `mock-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      mode: paper.mode,
      title: paper.title,
      score,
      total: paper.questions.length,
      timeUsedSec: paper.durationSec - secondsLeft,
      byTopic,
    });
    setPhase('report');
  };

  if (phase === 'lobby') {
    const history = store.mockHistory || [];
    const g = store.currentGrade || 4;
    const gMeta = GRADES_BY_NUM[g];
    return (
      <section className="studio-section">
        <div className="section-header-row">
          <div>
            <h1 className="page-heading">Timed AMC 8 Mock Exam</h1>
            <p className="page-lead">
              Start gently with a <strong>Grade {g} Mini-Mock</strong> right at her level, or try a
              10-question Sprint or the full 25-question (40-minute) AMC 8 exam whenever she’s ready!
            </p>
          </div>
        </div>

        <div className="mock-mode-grid">
          <div className="mock-mode-card">
            <div className="mock-mode-badge green">Best for {gMeta?.label}</div>
            <h2>{gMeta?.label} Mini-Mock</h2>
            <p>
              8 real {gMeta?.label}-level AMC 8 questions in 15 minutes — gentle timed practice
              without scary 8th-grade topics yet!
            </p>
            <button
              type="button"
              id="start-grade-mini-mock"
              className="primary-btn"
              onClick={() => startExam('grade-mini')}
            >
              <Play size={16} /> Start {gMeta?.label} Mini-Mock
            </button>
          </div>

          <div className="mock-mode-card">
            <div className="mock-mode-badge amber">Mixed Challenge</div>
            <h2>10-Question Sprint</h2>
            <p>
              4 Warm-Up (#1–4), 4 Core (#5–8), and 2 Challenge (#9–10) questions in 16 minutes
              across all grades.
            </p>
            <button type="button" className="secondary-btn" onClick={() => startExam('sprint')}>
              <Play size={16} /> Start 10-Question Sprint
            </button>
          </div>

          <div className="mock-mode-card">
            <div className="mock-mode-badge amber">Official AMC 8 Exam</div>
            <h2>Full 25-Question AMC 8</h2>
            <p>
              10 Warm-Up (#1–10), 8 Core (#11–18), and 7 Challenge (#19–25) questions in 40 minutes —
              exact official AMC 8 test experience!
            </p>
            <button type="button" className="amber-btn" onClick={() => startExam('full')}>
              <Play size={16} /> Start Full 25-Question Mock
            </button>
          </div>
        </div>

        {history.length > 0 && (
          <div className="mock-history-box">
            <h3>Past Mock Exam Scores</h3>
            <div className="mock-history-list">
              {history.slice(0, 8).map((h) => (
                <div key={h.id} className="mock-history-row">
                  <div>
                    <strong>{h.title}</strong>
                    <small>
                      {h.date} · {formatTime(h.timeUsedSec)} used
                    </small>
                  </div>
                  <div className="mock-score-pill">
                    {h.score} / {h.total}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    );
  }

  if (phase === 'exam' && paper) {
    const q = paper.questions[idx];
    const answeredTotal = Object.keys(answers).length;
    const isFlagged = Boolean(flagged[q.id]);

    return (
      <section className="studio-section">
        <div className="exam-topbar">
          <div>
            <strong>{paper.title}</strong>
            <span className="exam-sub">
              Question {idx + 1} of {paper.questions.length} · {answeredTotal} answered
            </span>
          </div>

          <div className="exam-topbar-right">
            <button
              type="button"
              className="ghost-btn"
              onClick={() => setHideTimer((v) => !v)}
              title="Toggle timer visibility"
            >
              {hideTimer ? <Eye size={15} /> : <EyeOff size={15} />}
              {!hideTimer && (
                <span className={`timer-readout ${secondsLeft < 180 ? 'low' : ''}`}>
                  <Clock size={14} /> {formatTime(secondsLeft)}
                </span>
              )}
              {hideTimer && 'Show Clock'}
            </button>
            <button type="button" className="amber-btn compact" onClick={finishExam}>
              Submit Exam
            </button>
          </div>
        </div>

        {/* Question Navigator Strip */}
        <div className="exam-nav-grid">
          {paper.questions.map((item, i) => {
            const isAns = answers[item.id] !== undefined;
            const isFlg = Boolean(flagged[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className={`exam-nav-cell ${i === idx ? 'current' : ''} ${isAns ? 'answered' : ''} ${isFlg ? 'flagged' : ''}`}
                onClick={() => setIdx(i)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        {/* Question Body */}
        <article className="problem-card">
          <div className="problem-meta-row">
            <div className="problem-badges">
              <span className="meta-pill source-pill is-past">Problem #{idx + 1}</span>
              <span className="meta-pill">
                {DIFFICULTIES_BY_ID[q.difficulty]?.label}
              </span>
            </div>
            <div className="exam-card-tools">
              <button
                type="button"
                className={`tool-toggle-btn ${isFlagged ? 'active-flag' : ''}`}
                onClick={() => setFlagged((f) => ({ ...f, [q.id]: !f[q.id] }))}
              >
                <Flag size={14} /> {isFlagged ? 'Flagged' : 'Flag'}
              </button>
              <button
                type="button"
                className={`tool-toggle-btn ${showScratchpad ? 'active' : ''}`}
                onClick={() => setShowScratchpad((v) => !v)}
              >
                {showScratchpad ? 'Hide Scratchpad' : 'Scratchpad'}
              </button>
            </div>
          </div>

          <div className="problem-prompt">
            <MathText text={q.prompt} />
          </div>
          {q.diagram && <ProblemDiagram diagram={q.diagram} />}
          {showScratchpad && <Scratchpad problemId={q.id} />}

          <div className="choices-grid">
            {q.choices.map((c, ci) => {
              const letter = CHOICE_LETTERS[ci];
              const isPicked = answers[q.id] === ci;
              return (
                <button
                  key={letter}
                  type="button"
                  className={`choice-btn ${isPicked ? 'is-selected' : ''}`}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: ci }))}
                >
                  <span className="choice-letter">{letter}</span>
                  <span className="choice-text">
                    <MathText text={c} inline />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="problem-action-bar">
            <button
              type="button"
              className="ghost-btn"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
            >
              ← Previous
            </button>
            {idx < paper.questions.length - 1 ? (
              <button type="button" className="primary-btn" onClick={() => setIdx((i) => i + 1)}>
                Next Question →
              </button>
            ) : (
              <button type="button" className="amber-btn" onClick={finishExam}>
                Finish & Grade Exam
              </button>
            )}
          </div>
        </article>
      </section>
    );
  }

  // Score Report Phase
  if (phase === 'report' && paper) {
    const score = paper.questions.filter((q) => answers[q.id] === q.answerIndex).length;
    const total = paper.questions.length;
    const missed = paper.questions.filter((q) => answers[q.id] !== q.answerIndex);

    return (
      <section className="studio-section">
        <div className="report-hero-card">
          <div className="report-score-circle">
            <Award size={22} className="amber-icon" />
            <div className="report-score-big">
              {score}
              <span>/{total}</span>
            </div>
          </div>
          <div className="report-hero-text">
            <h1 className="page-heading">{paper.title} Report</h1>
            <p className="page-lead">
              Time used: <strong>{formatTime(paper.durationSec - secondsLeft)}</strong> ·{' '}
              {score / total >= 0.8
                ? 'Honor Roll pace — phenomenal problem solving!'
                : score / total >= 0.6
                  ? 'Strong performance! Drill the missed patterns below to push even higher.'
                  : 'Great practice run! Every missed question has a step-by-step solution and instant Similar Twin below.'}
            </p>
            <div className="report-actions">
              <button type="button" className="primary-btn" onClick={() => setPhase('lobby')}>
                <RotateCcw size={15} /> New Mock Exam
              </button>
              {missed.length > 0 && (
                <button
                  type="button"
                  className="amber-btn"
                  onClick={() => setReviewTwin(generateSimilarProblem(missed[0]))}
                >
                  <Sparkles size={15} /> Practice Similar Twin for Missed Q
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Inline Similar Twin Practice Modal/Panel */}
        {reviewTwin && (
          <div className="active-solver-wrap" style={{ marginBottom: 24 }}>
            <div className="drill-banner">
              <strong>Similar Twin Practice</strong>
              <button type="button" className="ghost-btn" onClick={() => setReviewTwin(null)}>
                Close Twin
              </button>
            </div>
            <ProblemCard
              problem={reviewTwin}
              onSubmitAnswer={onRecordAnswer}
              onGenerateSimilar={(p) => setReviewTwin(generateSimilarProblem(p))}
            />
          </div>
        )}

        {/* Question-by-Question Review */}
        <div className="report-list">
          {paper.questions.map((q, i) => {
            const sel = answers[q.id];
            const ok = sel === q.answerIndex;
            const isOpen = expandedSolution === q.id;
            const tMeta = TOPICS_BY_ID[q.topic];
            return (
              <div key={q.id} className={`report-row ${ok ? 'ok' : 'bad'}`}>
                <div className="report-row-top">
                  <div className="report-row-left">
                    {ok ? (
                      <CheckCircle2 size={18} className="ok-icon" />
                    ) : (
                      <XCircle size={18} className="bad-icon" />
                    )}
                    <div>
                      <strong>
                        #{i + 1} · {q.title}
                      </strong>
                      <small>
                        {q.examLabel} · {tMeta?.shortName} · Your answer:{' '}
                        {sel === undefined ? 'Blank' : `(${CHOICE_LETTERS[sel]})`} · Correct: (
                        {CHOICE_LETTERS[q.answerIndex]})
                      </small>
                    </div>
                  </div>
                  <div className="report-row-btns">
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => setExpandedSolution(isOpen ? null : q.id)}
                    >
                      {isOpen ? 'Hide Solution' : 'Solution'}
                    </button>
                    {!ok && (
                      <button
                        type="button"
                        className="amber-btn compact"
                        onClick={() => setReviewTwin(generateSimilarProblem(q))}
                      >
                        <Sparkles size={14} /> Similar Twin
                      </button>
                    )}
                  </div>
                </div>
                {isOpen && (
                  <div className="report-solution-body">
                    <MathText text={q.prompt} />
                    <div className="solution-card" style={{ marginTop: 10 }}>
                      <div className="solution-label">Step-by-Step Solution</div>
                      <MathText text={q.solution} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  return null;
}
