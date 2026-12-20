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
    version: 1,
    honeyStars: 0,
    attempts: {}, // problemId -> { status: 'correct'|'wrong', tries, selectedIndex, topic, difficulty, skillId, source, examLabel, title, updatedAt }
    mistakes: [], // [{ id, problem, wrongChoice, missedAt, twinStreak, mastered, masteredAt }]
    dailySets: {}, // dateKey -> { problemSnapshots: [...], answers: { [id]: { selectedIndex, correct } }, completed: bool }
    mockHistory: [], // [{ id, date, mode, score, total, timeSec, byTopic, missedProblems }]
    generatedCount: 0,
  };
}

export function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStore();
    const parsed = JSON.parse(raw);
    return {
      ...createEmptyStore(),
      ...parsed,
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
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, '0');
    const d = String(cursor.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${d}`;
    const entry = dailySets?.[key];
    if (entry && entry.completed) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      // Today not finished yet — check yesterday to keep active streak
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
