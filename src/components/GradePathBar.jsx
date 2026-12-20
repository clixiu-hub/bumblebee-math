import { CheckCircle2, ArrowRight, Award, Sparkles } from 'lucide-react';
import { computeGradeProgress } from '../utils/storage';

export default function GradePathBar({
  store,
  selectedGrade,
  onSelectGrade,
  showAllOption = false,
  compact = false,
}) {
  const progressList = computeGradeProgress(store);
  const activeGradeNum = selectedGrade === 'all' ? store.currentGrade : Number(selectedGrade);
  const activeInfo = progressList.find((g) => g.grade === activeGradeNum);
  const currentInfo = progressList.find((g) => g.grade === store.currentGrade);
  const canLevelUp = currentInfo?.passed && store.currentGrade < 8;

  return (
    <div className={`grade-ladder-wrap ${compact ? 'is-compact' : ''}`}>
      <div className="grade-ladder-header">
        <div>
          <div className="grade-ladder-title">
            <Award size={16} className="amber-icon" />
            <span>AMC 8 Grade Climb · Step by Step</span>
          </div>
          {activeInfo && (
            <p className="grade-ladder-desc">
              <strong>
                {activeInfo.label} ({activeInfo.title})
              </strong>
              : {activeInfo.summary}
            </p>
          )}
        </div>
        {showAllOption && (
          <button
            type="button"
            className={`filter-pill ${selectedGrade === 'all' ? 'active' : ''}`}
            onClick={() => onSelectGrade('all')}
          >
            All Grades (4–8)
          </button>
        )}
      </div>

      <div className="grade-steps-grid" role="tablist" aria-label="Grade levels 4 to 8">
        {progressList.map((g) => {
          const isSelected = Number(selectedGrade) === g.grade;
          const isCurrent = store.currentGrade === g.grade;
          return (
            <button
              key={g.grade}
              type="button"
              id={`grade-step-${g.grade}`}
              className={`grade-step-card ${isSelected ? 'is-selected' : ''} ${g.passed ? 'is-passed' : ''}`}
              style={{
                '--grade-color': g.color,
                '--grade-bg': g.bgTint,
                '--grade-border': g.borderTint,
              }}
              onClick={() => onSelectGrade(g.grade)}
            >
              <div className="grade-step-top">
                <span className="grade-step-label">{g.label}</span>
                {g.passed ? (
                  <span className="grade-status-pill passed">
                    <CheckCircle2 size={12} /> Passed
                  </span>
                ) : isCurrent ? (
                  <span className="grade-status-pill current">Active</span>
                ) : (
                  <span className="grade-status-pill upcoming">{g.title}</span>
                )}
              </div>

              <div className="grade-step-sub">
                {g.title} · {g.cnLabel}
              </div>

              <div className="grade-progress-track">
                <div
                  className="grade-progress-fill"
                  style={{ width: `${g.pct}%`, backgroundColor: g.color }}
                />
              </div>

              <div className="grade-step-foot">
                <span>
                  {Math.min(g.solvedCount, g.passTarget)}/{g.passTarget} to pass
                </span>
                <span>{g.pastTotal} past Qs</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Celebratory Level-Up Prompt when she passes her current grade! */}
      {canLevelUp && (
        <div className="levelup-banner">
          <div className="levelup-text">
            <Sparkles size={19} className="amber-icon" />
            <div>
              <strong>
                Awesome work! You passed {currentInfo.label} ({currentInfo.solvedCount} solved)!
              </strong>
              <span>
                Ready to climb to Grade {store.currentGrade + 1}? You can always come back to review
                earlier grades anytime.
              </span>
            </div>
          </div>
          <button
            type="button"
            className="amber-btn compact"
            onClick={() => onSelectGrade(store.currentGrade + 1, { setAsCurrent: true })}
          >
            Move Up to Grade {store.currentGrade + 1}
            <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
