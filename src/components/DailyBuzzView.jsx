import { useMemo, useState, useEffect } from 'react';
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
import GradePathBar from './GradePathBar';
import { PAST_PROBLEMS } from '../data/pastProblems';
import { GRADES_BY_NUM } from '../data/taxonomy';
import { getGradeForSkill } from '../data/gradeMap';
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

function pickDailyQuestions(store, dateKey, grade, variantOffset = 0) {
  const seed = hashDateKey(`${dateKey}-g${grade}-v${variantOffset}`);
  const solvedIds = new Set(
    Object.entries(store.attempts || {})
      .filter(([, a]) => a.status === 'correct')
      .map(([id]) => id)
  );

  const gradePool = PAST_PROBLEMS.filter((p) => p.grade === grade);
  const unsolvedInGrade = gradePool.filter((p) => !solvedIds.has(p.id));

  // Pick 5 problems at her exact current grade (mix of distinct topics where possible!)
  const picked = [];
  const usedIds = new Set();
  const sourcePool = unsolvedInGrade.length > 0 ? unsolvedInGrade : gradePool;

  // Deterministic shuffled order for today's seed
  const ordered = [...sourcePool].sort(
    (a, b) => hashDateKey(`${seed}-${a.id}`) - hashDateKey(`${seed}-${b.id}`)
  );

  for (const p of ordered) {
    if (picked.length >= 5) break;
    if (!usedIds.has(p.id)) {
      picked.push(p);
      usedIds.add(p.id);
    }
  }

  // If fewer than 5 unsolved past problems remain at this grade, fill with fresh verified twins at the same grade!
  while (picked.length < 5) {
    const twin = generateForFilter({
      grade,
      avoidSkillId: picked[picked.length - 1]?.skillId,
    });
    twin.examLabel = `Grade ${grade} Similar Twin`;
    picked.push(twin);
  }

  // 6th question: personalized Mistake Coach Twin (preferring her current/lower grade), or a Bonus Twin!
  const unmastered = (store.mistakes || []).filter((m) => {
    if (m.mastered) return false;
    const mGrade = m.problem.grade ?? getGradeForSkill(m.problem.skillId, m.problem.difficulty);
    return mGrade <= grade;
  });
  let sixth;
  if (unmastered.length > 0) {
    const target = unmastered[variantOffset % unmastered.length];
    sixth = generateSimilarProblem(target.problem, { seed: seed + 997 });
    sixth.examLabel = `Mistake Coach Twin · ${target.problem.title}`;
  } else {
    // Gentle bonus twin at current grade
    sixth = generateForFilter({ grade, avoidSkillId: picked[4]?.skillId });
    sixth.examLabel = `Grade ${grade} Bonus Twin`;
  }

  return [...picked, sixth];
}

export default function DailyBuzzView({
  store,
  onSelectGrade,
  onRecordAnswer,
  onSaveDailySet,
  onNavigate,
}) {
  const todayKey = getTodayKey();
  const currentGrade = store.currentGrade || 4;
  const gradeMeta = GRADES_BY_NUM[currentGrade];
  const dailyStorageKey = `${todayKey}-g${currentGrade}`;
  const savedToday = store.dailySets?.[dailyStorageKey];

  const [variant, setVariant] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [twinOverlay, setTwinOverlay] = useState(null);
  const [bonusAnswers, setBonusAnswers] = useState({});

  useEffect(() => {
    setVariant(0);
    setActiveIdx(0);
    setTwinOverlay(null);
    setBonusAnswers({});
  }, [currentGrade]);

  const problems = useMemo(() => {
    if (variant === 0 && savedToday?.problems?.length === 6) {
      return savedToday.problems;
    }
    return pickDailyQuestions(store, todayKey, currentGrade, variant);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [todayKey, currentGrade, variant, savedToday?.problems?.length]);

  const effectiveAnswers = variant === 0 ? savedToday?.answers || {} : bonusAnswers;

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
      onSaveDailySet(dailyStorageKey, {
        dateKey: todayKey,
        grade: currentGrade,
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
            <Sparkles size={13} /> {gradeMeta?.label} ({gradeMeta?.title}) · {todayKey}
          </div>
          <h1 className="page-heading">Daily Buzz · {gradeMeta?.label}</h1>
          <p className="page-lead">
            Six friendly {gradeMeta?.label}-level AMC 8 questions tailored to where she is right now.
            Pass {gradeMeta?.passTarget} problems at {gradeMeta?.label} to celebrate and climb up to{' '}
            {currentGrade < 8 ? `Grade ${currentGrade + 1}` : 'AMC 8 Mastery'}!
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

      {/* Visual Grade 4 -> Grade 8 Ladder */}
      <GradePathBar
        store={store}
        selectedGrade={currentGrade}
        onSelectGrade={(g) => onSelectGrade(g)}
        compact
      />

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
                <small>G{p.grade}</small>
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
        onNext={
          twinOverlay
            ? () => setTwinOverlay(null)
            : activeIdx < problems.length - 1
              ? handleNext
              : null
        }
        nextLabel={twinOverlay ? `Return to Q${activeIdx + 1}` : `Next: Question ${activeIdx + 2}`}
      />

      {/* Completion Banner */}
      {isComplete && !twinOverlay && (
        <div className="daily-complete-card">
          <div className="daily-complete-info">
            <CheckCircle2 size={28} className="ok-icon" />
            <div>
              <h3>
                {gradeMeta?.label} Daily Buzz Complete! Score: {correctCount} / {problems.length}
              </h3>
              <p>
                {correctCount === problems.length
                  ? 'Perfect 6/6! Ready for another Grade ' + currentGrade + ' bonus set or to try the next level?'
                  : 'Awesome effort! Any missed problems are waiting in Mistake Coach with unlimited Similar Twins.'}
              </p>
            </div>
          </div>
          <div className="daily-complete-actions">
            <button type="button" className="amber-btn" onClick={handleStartBonusSet}>
              <RefreshCw size={15} />
              Generate Grade {currentGrade} Bonus 6-Pack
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
