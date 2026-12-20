import { createRng, pick } from './generators/helpers.js';
import { GENERATORS_PART_A } from './generators/partA.js';
import { GENERATORS_PART_B } from './generators/partB.js';
import { GENERATORS_GRADE45 } from './generators/grade45.js';
import { PAST_PROBLEMS } from './pastProblems.js';
import { getGradeForSkill } from './gradeMap.js';

export const ALL_GENERATORS = {
  ...GENERATORS_PART_A,
  ...GENERATORS_PART_B,
  ...GENERATORS_GRADE45,
};

// Map (grade, topic, difficulty) -> list of skillIds so we can generate fresh problems
// whenever a student runs out of past exam questions in ANY grade, topic, or difficulty!
function getMatchingSkills({ grade = 'all', topic = 'all', difficulty = 'all' } = {}) {
  const matched = new Set();
  for (const p of PAST_PROBLEMS) {
    if (!ALL_GENERATORS[p.skillId]) continue;
    if (grade !== 'all' && p.grade !== Number(grade)) continue;
    if (topic !== 'all' && p.topic !== topic) continue;
    if (difficulty !== 'all' && p.difficulty !== difficulty) continue;
    matched.add(p.skillId);
  }
  return [...matched];
}

let genCounter = 0;

/**
 * Generates a brand-new, mathematically verified similar twin problem
 * for a given skillId (or directly from a past/generated problem object).
 */
export function generateSimilarProblem(sourceOrSkill, options = {}) {
  const isObj = typeof sourceOrSkill === 'object' && sourceOrSkill !== null;
  const skillId = isObj ? sourceOrSkill.skillId : sourceOrSkill;
  const fn = ALL_GENERATORS[skillId];
  if (!fn) {
    throw new Error(`No similar-problem generator registered for skillId: ${skillId}`);
  }

  const seed = options.seed ?? ((Date.now() + ++genCounter * 7919 + Math.floor(Math.random() * 1e6)) >>> 0);
  let generated = null;
  for (let attempt = 0; attempt < 4; attempt++) {
    const rng = createRng(seed + attempt * 104729);
    const candidate = fn(rng);
    if (!isObj || candidate.prompt !== sourceOrSkill.prompt) {
      generated = candidate;
      break;
    }
    generated = candidate;
  }

  return {
    id: `gen-${skillId}-${seed}`,
    source: 'generated',
    examLabel: isObj && sourceOrSkill.examLabel
      ? `Similar Twin · ${sourceOrSkill.examLabel.replace(/^Similar Twin · /, '')}`
      : 'Similar Practice',
    year: null,
    problemNumber: null,
    basedOnId: isObj ? sourceOrSkill.basedOnId || sourceOrSkill.id : null,
    skillId,
    grade: getGradeForSkill(skillId, generated.difficulty),
    ...generated,
  };
}

/**
 * Generates a fresh practice problem matching the chosen grade, topic, and difficulty filter.
 * Gracefully relaxes difficulty/topic if an exact triple has no matching skill, while preserving grade first!
 */
export function generateForFilter({
  grade = 'all',
  topic = 'all',
  difficulty = 'all',
  avoidSkillId = null,
} = {}) {
  let pool = getMatchingSkills({ grade, topic, difficulty });
  if (pool.length === 0 && difficulty !== 'all') {
    pool = getMatchingSkills({ grade, topic, difficulty: 'all' });
  }
  if (pool.length === 0 && topic !== 'all') {
    pool = getMatchingSkills({ grade, topic: 'all', difficulty: 'all' });
  }
  if (pool.length === 0) {
    pool = Object.keys(ALL_GENERATORS);
  }
  if (avoidSkillId && pool.length > 1) {
    pool = pool.filter((s) => s !== avoidSkillId);
  }
  const rng = createRng((Date.now() + ++genCounter * 3571) >>> 0);
  const skillId = pick(rng, pool);
  return generateSimilarProblem(skillId);
}
