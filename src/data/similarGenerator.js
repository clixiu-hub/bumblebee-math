import { createRng, pick } from './generators/helpers.js';
import { GENERATORS_PART_A } from './generators/partA.js';
import { GENERATORS_PART_B } from './generators/partB.js';
import { PAST_PROBLEMS } from './pastProblems.js';

export const ALL_GENERATORS = {
  ...GENERATORS_PART_A,
  ...GENERATORS_PART_B,
};

// Map (topic, difficulty) -> list of skillIds so we can generate fresh problems
// whenever a student runs out of past exam questions in ANY category & level!
const SKILLS_BY_TOPIC_DIFF = {};
for (const p of PAST_PROBLEMS) {
  if (!ALL_GENERATORS[p.skillId]) continue;
  const key = `${p.topic}|${p.difficulty}`;
  if (!SKILLS_BY_TOPIC_DIFF[key]) SKILLS_BY_TOPIC_DIFF[key] = new Set();
  SKILLS_BY_TOPIC_DIFF[key].add(p.skillId);

  const topicKey = `${p.topic}|all`;
  if (!SKILLS_BY_TOPIC_DIFF[topicKey]) SKILLS_BY_TOPIC_DIFF[topicKey] = new Set();
  SKILLS_BY_TOPIC_DIFF[topicKey].add(p.skillId);

  const diffKey = `all|${p.difficulty}`;
  if (!SKILLS_BY_TOPIC_DIFF[diffKey]) SKILLS_BY_TOPIC_DIFF[diffKey] = new Set();
  SKILLS_BY_TOPIC_DIFF[diffKey].add(p.skillId);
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
  // Try up to 4 times to avoid generating the exact same prompt text as the source problem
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
    ...generated,
  };
}

/**
 * Generates a fresh practice problem matching the chosen topic and difficulty filter.
 * Used seamlessly when a student finishes all past exam questions in a category!
 */
export function generateForFilter({ topic = 'all', difficulty = 'all', avoidSkillId = null } = {}) {
  const key = `${topic}|${difficulty}`;
  let pool = SKILLS_BY_TOPIC_DIFF[key] ? [...SKILLS_BY_TOPIC_DIFF[key]] : [];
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
