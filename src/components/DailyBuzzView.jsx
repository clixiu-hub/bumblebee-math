import { useMemo, useState } from 'react';
import {
  Sparkles,
  Flame,
  Star,
  CheckCircle2,
  RefreshCw,
  ArrowRight,
  Target,
} from 'lucide-react';
import ProblemCard from './ProblemCard';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { generateSimilarProblem, generateForFilter } from '../data/similarGenerator';
import { getTodayKey, computeDailyStreak } from '../utils/storage';

function hashDateKey(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickDailyQuestions(store, dateKey, variantOffset = 0) {
  const seed = hashDateKey(`${dateKey}-v${variantOffset}`);
  const solvedIds = new Set(
    Object.entries(store.attempts || {})
      .filter(([, a]) => a.status === 'correct')
      .map(([id]) => id)
  );

  const chooseFrom = (diff, count, offset) => {
    const pool = PAST_PROBLEMS.filter((p) => p.difficulty === diff);
    const unsolved = pool.filter((p) => !solvedIds.has(p.id));
    const source = unsolved.length >= count ? unsolved : pool;
    const picked = [];
    for (let i = 0; i < count; i++) {
      if (unsolved.length === 0) {
        picked.push(generateForFilter({ difficulty: diff }));
      } else {
        picked.push(source[(seed + offset + i * 7) % source.length]);
      }
    }
    return picked;
  };

  // 2 Warm-Up, 2 Core, 1 Challenge + 1 Targeted Mistake Twin (or fresh Core Twin)
  const warmups = chooseFrom('easy', 2, 1);
  const cores = chooseFrom('medium', 2, 13);
  const challenges = chooseFrom('hard', 1, 29);

  const unmasteredMistakes = (store.mistakes || []).filter((m) => !m.mastered);
  let sixth;
  if (unmasteredMistakes.length > 0) {
    const targetMistake = unmasteredMistakes[variantOffset % unmasteredMistakes.length];
    sixth = generateSimilarProblem(targetMistake.problem, { seed: seed + 997 });
    sixth.examLabel = `Mistake Coach Twin · ${targetMistake.problem.title}`;
  } else {
    sixth = generateForFilter({ difficulty: 'medium' });
    sixth.examLabel = 'Daily Bonus Twin';
  }

  return [...warmups, ...cores, ...challenges, sixth];
}

export default function DailyBuzzView({ store, onRecordAnswer, onSaveDailySet, onNavigate }) {
  const todayKey = getTodayKey();
  const savedToday = store.dailySets?.[todayKey];
  const [variant, setVariant] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [twinOverlay, setTwinOverlay] = useState(null);

  const problems = useMemo(() => {
    if (variant === 0 && savedToday?.problems?.length === 6) {
      return savedToday.problems;
    }
    return pickDailyQuestions(store, todayKey, variant);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayKey, variant, savedToday?.problems?.length]);

  const answersMap = variant === 0 ? savedToday?.answers || {} : {};
  const [bonusAnswers, setBonusAnswers] = useState({});
  const effectiveAnswers = variant === 0 ? answersMap : bonusAnswers;

  const answeredCount = problems.filter((p) => effectiveAnswers[p.id]).length;
  const correctCount = problems.filter((p) => effectiveAnswers[p.id]?.correct).length;
  const isComplete = answeredCount === problems.length;
  const streak = computeDailyStreak(store.dailySets);

  const currentProblem = twinOverlay || problems[activeIdx];
  const currentAns = twinOverlay ? null : effectiveAnswers[currentProblem?.id];

  const handleSubmit = (prob, selectedIndex, isCorrect) => {
    onRecordAnswer(prob, selectedIndex, isCorrect);
    if (twinOverlay) return;

    const nextAnswers = {
      ...effectiveAnswers,
      [prob.id]: { selectedIndex, correct: isCorrect },
    };
    const nextDone = problems.every((p) => nextAnswers[p.id]);
    if (variant === 0) {
      onSaveDailySet(todayKey, {
        dateKey: todayKey,
        problems,
        answers: nextAnswers,
        completed: nextDone,
      });
    } else {
      setBonusAnswers(nextAnswers);
    }
  };

  const handleSpawnTwin = (prob) => {
    const twin = generateSimilarProblem(prob);
    setTwinOverlay(twin);
  };

  const handleNext = () => {
    if (twinOverlay) {
      setTwinOverlay(null);
      return;
    }
    if (activeIdx < problems.length - 1) {
      setActiveIdx(activeIdx + 1);
    }
  };

  const handleStartBonusSet = () => {
    setTwinOverlay(null);
    setBonusAnswers({});
    setActiveIdx(0);
    setVariant((v) => v + 1);
  };

  return (
    <section className="studio-section">
      {/* Warm Welcome Strip */}
      <div className="daily-hero-card">
        <div className="daily-hero-left">
          <div className="eyebrow-tag">
            <Sparkles size={13} /> Today’s AMC 8 Mission · {todayKey}
          </div>
          <h1 className="page-heading">Daily Buzz Practice</h1>
          <p className="page-lead">
            Six balanced AMC 8 questions — 2 Warm-Up, 2 Core, 1 Challenge, plus 1 personalized
            Similar Twin. Steady daily practice builds real competition confidence!
          </p>
        </div>

        <div className="daily-stats-strip">
          <div className="stat-chip">
            <Flame size={18} className="stat-icon amber" />
            <div>
              <div className="stat-num">{streak}</div>
              <div className="stat-label">Day Streak</div>
            </div>
          </div>
          <div className="stat-chip">
            <Star size={18} className="stat-icon green" />
            <div>
              <div className="stat-num">{store.honeyStars}</div>
              <div className="stat-label">Honey Stars</div>
            </div>
          </div>
          <div className="stat-chip">
            <Target size={18} className="stat-icon terra" />
            <div>
              <div className="stat-num">
                {answeredCount}/{problems.length}
              </div>
              <div className="stat-label">Today’s Set</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stepper Bar */}
      <div className="daily-stepper-bar">
        <div className="stepper-dots" role="tablist" aria-label="Daily questions">
          {problems.map((p, idx) => {
            const ans = effectiveAnswers[p.id];
            const cls = [
              'stepper-dot',
              !twinOverlay && activeIdx === idx ? 'is-active' : '',
              ans ? (ans.correct ? 'is-correct' : 'is-wrong') : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={p.id}
                type="button"
                className={cls}
                onClick={() => {
                  setTwinOverlay(null);
                  setActiveIdx(idx);
                }}
              >
                <span>Q{idx + 1}</span>
                <small>{p.difficulty === 'easy' ? 'L1' : p.difficulty === 'medium' ? 'L2' : 'L3'}</small>
              </button>
            );
          })}
        </div>

        {twinOverlay && (
          <button type="button" className="ghost-btn" onClick={() => setTwinOverlay(null)}>
            ← Back to Daily Q{activeIdx + 1}
          </button>
        )}
      </div>

      {/* Active Problem */}
      <ProblemCard
        problem={currentProblem}
        initialSelected={currentAns ? currentAns.selectedIndex : null}
        initialSubmitted={Boolean(currentAns)}
        onSubmitAnswer={handleSubmit}
        onGenerateSimilar={handleSpawnTwin}
        onNext={twinOverlay ? () => setTwinOverlay(null) : activeIdx < problems.length - 1 ? handleNext : null}
        nextLabel={twinOverlay ? `Return to Q${activeIdx + 1}` : `Next: Question ${activeIdx + 2}`}
      />

      {/* Completion Banner */}
      {isComplete && !twinOverlay && (
        <div className="daily-complete-card">
          <div className="daily-complete-info">
            <CheckCircle2 size={28} className="ok-icon" />
            <div>
              <h3>
                Daily Buzz Complete! Score: {correctCount} / {problems.length}
              </h3>
              <p>
                {correctCount === problems.length
                  ? 'Perfect 6/6! Ready for a fresh bonus set or a timed AMC 8 sprint?'
                  : 'Awesome effort! Any missed problems are waiting in your Mistake Coach with unlimited Similar Twins.'}
              </p>
            </div>
          </div>
          <div className="daily-complete-actions">
            <button type="button" className="amber-btn" onClick={handleStartBonusSet}>
              <RefreshCw size={15} />
              Generate Bonus 6-Pack
            </button>
            <button type="button" className="secondary-btn" onClick={() => onNavigate('mistakes')}>
              Open Mistake Coach
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
