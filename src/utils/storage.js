import { GRADES } from '../data/taxonomy';
import { PAST_PROBLEMS } from '../data/pastProblems';

const STORAGE_KEY = 'bumblebee_math_amc8_v1';

export function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyStore() {
  return {
    version: 2,
    currentGrade: 4, // Starts gently at Grade 4 and climbs to Grade 8!
    honeyStars: 0,
    attempts: {}, // problemId -> { status, tries, selectedIndex, topic, difficulty, grade, skillId, source, examLabel, title, updatedAt }
    mistakes: [], // [{ id, problem, wrongChoice, missedAt, twinStreak, mastered, masteredAt }]
    dailySets: {}, // `${dateKey}-g${grade}` -> { problems, answers, completed }
    mockHistory: [],
    generatedCount: 0,
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw);
    const grade = Number(parsed.currentGrade);
    return {
      ...createEmptyStore(),
      ...parsed,
      currentGrade: grade >= 4 && grade <= 8 ? grade : 4,
      attempts: parsed.attempts || {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      dailySets: parsed.dailySets || {},
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
    };
  } catch {
    return createEmptyStore();
  }
}

export function saveStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota errors
  }
}

export function computeDailyStreak(dailySets) {
  const completedDates = new Set();
  for (const [key, entry] of Object.entries(dailySets || {})) {
    if (entry && entry.completed) {
      completedDates.add(entry.dateKey || key.slice(0, 10));
    }
  }
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    if (completedDates.has(key)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function computeGradeProgress(store) {
  const attempts = store?.attempts || {};
  const pastById = Object.fromEntries(PAST_PROBLEMS.map((p) => [p.id, p]));

  return GRADES.map((g) => {
    const pastInGrade = PAST_PROBLEMS.filter((p) => p.grade === g.grade);
    const pastSolved = pastInGrade.filter((p) => attempts[p.id]?.status === 'correct').length;

    // Count all unique solved problems at this grade (both past AMC 8 + Similar Twins!)
    let totalSolved = 0;
    for (const [id, att] of Object.entries(attempts)) {
      if (att?.status !== 'correct') continue;
      const attGrade = att.grade ?? pastById[id]?.grade;
      if (attGrade === g.grade) totalSolved++;
    }

    const passed = totalSolved >= g.passTarget;
    const pct = Math.min(100, Math.round((totalSolved / g.passTarget) * 100));

    return {
      ...g,
      pastTotal: pastInGrade.length,
      pastSolved,
      solvedCount: totalSolved,
      passed,
      pct,
    };
  });
}
