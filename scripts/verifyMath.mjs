import { PAST_PROBLEMS } from '../src/data/pastProblems.js';
import { ALL_GENERATORS, generateSimilarProblem, generateForFilter } from '../src/data/similarGenerator.js';
import { TOPICS_BY_ID, DIFFICULTIES_BY_ID, GRADES, GRADES_BY_NUM } from '../src/data/taxonomy.js';

let errors = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error('FAIL:', msg);
    errors++;
  }
}

console.log(`Verifying ${PAST_PROBLEMS.length} past AMC 8 problems...`);

const ids = new Set();
const byTopic = {};
const byDiff = {};
const byGrade = {};

for (const p of PAST_PROBLEMS) {
  assert(!ids.has(p.id), `Duplicate id ${p.id}`);
  ids.add(p.id);
  assert(TOPICS_BY_ID[p.topic], `Unknown topic ${p.topic} in ${p.id}`);
  assert(DIFFICULTIES_BY_ID[p.difficulty], `Unknown difficulty ${p.difficulty} in ${p.id}`);
  assert(GRADES_BY_NUM[p.grade], `Unknown grade ${p.grade} in ${p.id}`);
  assert(Array.isArray(p.choices) && p.choices.length === 5, `Choices length !== 5 in ${p.id}`);
  assert(new Set(p.choices).size === 5, `Duplicate choices in ${p.id}: ${p.choices}`);
  assert(Number.isInteger(p.answerIndex) && p.answerIndex >= 0 && p.answerIndex < 5, `Invalid answerIndex in ${p.id}`);
  assert(Array.isArray(p.hints) && p.hints.length >= 2, `Need 2 hints in ${p.id}`);
  assert(typeof p.solution === 'string' && p.solution.length > 20, `Missing solution in ${p.id}`);
  assert(typeof ALL_GENERATORS[p.skillId] === 'function', `Missing similar generator for skillId=${p.skillId} (${p.id})`);

  byTopic[p.topic] = (byTopic[p.topic] || 0) + 1;
  byDiff[p.difficulty] = (byDiff[p.difficulty] || 0) + 1;
  byGrade[`G${p.grade}`] = (byGrade[`G${p.grade}`] || 0) + 1;
}

console.log('Distribution by topic:', byTopic);
console.log('Distribution by difficulty:', byDiff);
console.log('Distribution by grade:', byGrade);

const skillIds = Object.keys(ALL_GENERATORS);
console.log(`Stress-testing ${skillIds.length} similar-problem generators x 30 seeds each...`);

for (const skillId of skillIds) {
  for (let i = 1; i <= 30; i++) {
    const g = generateSimilarProblem(skillId, { seed: i * 9973 + skillId.length * 31 });
    assert(GRADES_BY_NUM[g.grade], `${skillId} seed ${i}: missing/bad grade ${g.grade}`);
    assert(g.choices.length === 5, `${skillId} seed ${i}: choices length ${g.choices.length}`);
    assert(new Set(g.choices).size === 5, `${skillId} seed ${i}: duplicate choices ${JSON.stringify(g.choices)}`);
    assert(g.answerIndex >= 0 && g.answerIndex < 5, `${skillId} seed ${i}: bad answerIndex ${g.answerIndex}`);
    assert(!g.prompt.includes('NaN') && !g.prompt.includes('undefined'), `${skillId} seed ${i}: NaN/undefined in prompt`);
    assert(!g.solution.includes('NaN') && !g.solution.includes('undefined'), `${skillId} seed ${i}: NaN/undefined in solution`);
    for (const c of g.choices) {
      assert(!c.includes('NaN') && !c.includes('undefined'), `${skillId} seed ${i}: NaN/undefined in choice ${c}`);
    }
  }
}

for (const gradeObj of GRADES) {
  const g = generateForFilter({ grade: gradeObj.grade });
  assert(g && g.grade === gradeObj.grade, `generateForFilter failed to match grade ${gradeObj.grade}`);
}

if (errors > 0) {
  console.error(`\nVerification FAILED with ${errors} errors.`);
  process.exit(1);
}

console.log(`\nALL CHECKS PASSED! ${PAST_PROBLEMS.length} past problems + ${skillIds.length * 30} generated instances verified across Grades 4–8.`);
