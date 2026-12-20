import { useState, useEffect } from 'react';
import {
  Sparkles,
  Lightbulb,
  PenTool,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Award,
} from 'lucide-react';
import MathText from './MathText';
import ProblemDiagram from './ProblemDiagram';
import Scratchpad from './Scratchpad';
import { TOPICS_BY_ID, DIFFICULTIES_BY_ID, GRADES_BY_NUM, CHOICE_LETTERS } from '../data/taxonomy';

export default function ProblemCard({
  problem,
  initialSelected = null,
  initialSubmitted = false,
  onSubmitAnswer,
  onGenerateSimilar,
  onOpenMistakes,
  onNext,
  nextLabel = 'Next Question',
  badgeExtra = null,
  hideSimilarButton = false,
}) {
  const [selected, setSelected] = useState(initialSelected);
  const [submitted, setSubmitted] = useState(initialSubmitted);
  const [hintLevel, setHintLevel] = useState(0); // 0 = hidden, 1 = hint 1, 2 = hint 2
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [showSolution, setShowSolution] = useState(initialSubmitted);

  useEffect(() => {
    setSelected(initialSelected);
    setSubmitted(initialSubmitted);
    setHintLevel(0);
    setShowSolution(initialSubmitted);
  }, [problem?.id, initialSelected, initialSubmitted]);

  if (!problem) return null;

  const topicMeta = TOPICS_BY_ID[problem.topic];
  const diffMeta = DIFFICULTIES_BY_ID[problem.difficulty];
  const gradeMeta = GRADES_BY_NUM[problem.grade];
  const isCorrect = submitted && selected === problem.answerIndex;
  const isWrong = submitted && selected !== problem.answerIndex;

  const handleCheck = () => {
    if (selected === null || submitted) return;
    setSubmitted(true);
    setShowSolution(true);
    onSubmitAnswer?.(problem, selected, selected === problem.answerIndex);
  };

  const handleTryAgain = () => {
    setSelected(null);
    setSubmitted(false);
    setShowSolution(false);
  };

  return (
    <article className="problem-card">
      {/* Top Meta Bar */}
      <div className="problem-meta-row">
        <div className="problem-badges">
          {gradeMeta && (
            <span
              className="meta-pill grade-pill"
              style={{
                backgroundColor: gradeMeta.bgTint,
                color: gradeMeta.color,
                borderColor: gradeMeta.borderTint,
              }}
            >
              {gradeMeta.label} · {gradeMeta.title}
            </span>
          )}
          <span
            className="meta-pill"
            style={{
              backgroundColor: topicMeta?.bgTint,
              color: topicMeta?.color,
              borderColor: topicMeta?.borderTint,
            }}
          >
            {topicMeta?.shortName}
          </span>
          <span
            className="meta-pill"
            style={{
              backgroundColor: diffMeta?.bgTint,
              color: diffMeta?.color,
            }}
          >
            {diffMeta?.label} · {diffMeta?.amcRange}
          </span>
          <span className={`meta-pill source-pill ${problem.source === 'generated' ? 'is-twin' : 'is-past'}`}>
            {problem.source === 'generated' ? <Sparkles size={13} /> : <BookOpen size={13} />}
            {problem.examLabel}
          </span>
          {badgeExtra}
        </div>

        <button
          type="button"
          className={`tool-toggle-btn ${showScratchpad ? 'active' : ''}`}
          onClick={() => setShowScratchpad((v) => !v)}
        >
          <PenTool size={14} />
          {showScratchpad ? 'Hide Scratchpad' : 'Scratchpad'}
        </button>
      </div>

      {/* Problem Title & Prompt */}
      <h2 className="problem-title">{problem.title}</h2>
      <div className="problem-prompt">
        <MathText text={problem.prompt} />
      </div>

      {/* Optional Geometry / Visual Diagram */}
      {problem.diagram && <ProblemDiagram diagram={problem.diagram} />}

      {/* Optional Scratchpad */}
      {showScratchpad && <Scratchpad problemId={problem.id} />}

      {/* AMC Choices (A)-(E) */}
      <div className="choices-grid" role="radiogroup" aria-label="Answer choices">
        {problem.choices.map((choice, idx) => {
          const letter = CHOICE_LETTERS[idx];
          const isPicked = selected === idx;
          let stateClass = '';
          if (submitted) {
            if (idx === problem.answerIndex) stateClass = 'is-correct';
            else if (isPicked) stateClass = 'is-wrong';
          } else if (isPicked) {
            stateClass = 'is-selected';
          }
          return (
            <button
              key={letter}
              type="button"
              id={`choice-${problem.id}-${letter}`}
              disabled={submitted}
              className={`choice-btn ${stateClass}`}
              onClick={() => setSelected(idx)}
              aria-pressed={isPicked}
            >
              <span className="choice-letter">{letter}</span>
              <span className="choice-text">
                <MathText text={choice} inline />
              </span>
              {submitted && idx === problem.answerIndex && (
                <CheckCircle2 size={18} className="choice-status-icon ok" />
              )}
              {submitted && isPicked && idx !== problem.answerIndex && (
                <XCircle size={18} className="choice-status-icon bad" />
              )}
            </button>
          );
        })}
      </div>

      {/* Action Row before submitting */}
      {!submitted && (
        <div className="problem-action-bar">
          <div className="hint-triggers">
            {problem.hints?.length > 0 && hintLevel < problem.hints.length && (
              <button
                type="button"
                className="ghost-btn"
                onClick={() => setHintLevel((h) => Math.min(problem.hints.length, h + 1))}
              >
                <Lightbulb size={15} />
                {hintLevel === 0 ? 'Need a Hint?' : 'Show Big Hint'}
              </button>
            )}
            {!hideSimilarButton && onGenerateSimilar && (
              <button
                type="button"
                className="ghost-btn"
                onClick={() => onGenerateSimilar(problem)}
              >
                <Sparkles size={15} />
                Fresh Similar Twin
              </button>
            )}
          </div>

          <button
            type="button"
            id="check-answer-btn"
            className="primary-btn"
            disabled={selected === null}
            onClick={handleCheck}
          >
            Check Answer
          </button>
        </div>
      )}

      {/* Progressive Hints */}
      {hintLevel > 0 && !submitted && (
        <div className="hints-box">
          {problem.hints.slice(0, hintLevel).map((h, i) => (
            <div key={i} className="hint-item">
              <span className="hint-tag">{i === 0 ? 'Hint 1 · Strategy' : 'Hint 2 · Setup'}</span>
              <MathText text={h} />
            </div>
          ))}
        </div>
      )}

      {/* Post-Submission Coaching Feedback & Solution */}
      {submitted && (
        <div className={`feedback-panel ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
          <div className="feedback-header">
            <div className="feedback-headline">
              {isCorrect ? (
                <>
                  <CheckCircle2 size={22} className="fb-icon ok" />
                  <div>
                    <strong>Spot on! Great math thinking!</strong>
                    <p>
                      The answer is ({CHOICE_LETTERS[problem.answerIndex]}). You earned a Honey Star!
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle size={22} className="fb-icon bad" />
                  <div>
                    <strong>Not quite yet — and that’s how champions grow!</strong>
                    <p>
                      You picked ({CHOICE_LETTERS[selected]}), while the correct answer is (
                      {CHOICE_LETTERS[problem.answerIndex]}). Saved to your Mistake Coach so we can
                      master this pattern together!
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Step-by-Step Solution */}
          {showSolution && (
            <div className="solution-card">
              <div className="solution-label">Step-by-Step Solution</div>
              <MathText text={problem.solution} />
              {problem.takeaway && (
                <div className="takeaway-box">
                  <Award size={16} className="takeaway-icon" />
                  <div>
                    <strong>Math Trick to Remember: </strong>
                    <MathText text={problem.takeaway} inline />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Next Action CTAs */}
          <div className="feedback-actions">
            {isWrong && !hideSimilarButton && onGenerateSimilar && (
              <button
                type="button"
                id="practice-similar-after-wrong"
                className="amber-btn"
                onClick={() => onGenerateSimilar(problem)}
              >
                <Sparkles size={16} />
                Practice a Similar Question Now
              </button>
            )}
            {isCorrect && !hideSimilarButton && onGenerateSimilar && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => onGenerateSimilar(problem)}
              >
                <Sparkles size={15} />
                Try Another Similar Question
              </button>
            )}
            {isWrong && (
              <button type="button" className="ghost-btn" onClick={handleTryAgain}>
                <RotateCcw size={15} />
                Retry This One
              </button>
            )}
            {isWrong && onOpenMistakes && (
              <button type="button" className="ghost-btn" onClick={onOpenMistakes}>
                Open Mistake Coach →
              </button>
            )}
            {onNext && (
              <button type="button" className="primary-btn" onClick={onNext}>
                {nextLabel}
                <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
