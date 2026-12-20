export const TOPICS = [
  {
    id: 'arithmetic',
    name: 'Arithmetic & Word Problems',
    shortName: 'Arithmetic',
    cnLabel: '算术与应用题',
    description: 'Ratios, percentages, fractions, averages, rates, and unit conversions.',
    color: '#2b6751',
    bgTint: '#ebf3ee',
    borderTint: 'rgba(43, 103, 81, 0.25)',
  },
  {
    id: 'number-theory',
    name: 'Number Theory',
    shortName: 'Number Theory',
    cnLabel: '数论基础',
    description: 'Divisibility, primes, factor counting, units digits, and digit puzzles.',
    color: '#b87a1e',
    bgTint: '#fbf3e2',
    borderTint: 'rgba(184, 122, 30, 0.28)',
  },
  {
    id: 'geometry',
    name: 'Geometry',
    shortName: 'Geometry',
    cnLabel: '几何图形',
    description: 'Areas, coordinate geometry, circles, Pythagorean theorem, and 3D solids.',
    color: '#be4f38',
    bgTint: '#fbefe9',
    borderTint: 'rgba(190, 79, 56, 0.25)',
  },
  {
    id: 'counting',
    name: 'Counting & Probability',
    shortName: 'Counting & Prob',
    cnLabel: '排列组合与概率',
    description: 'Permutations, casework, inclusion-exclusion, paths, and probability.',
    color: '#345c8a',
    bgTint: '#eaf0f7',
    borderTint: 'rgba(52, 92, 138, 0.25)',
  },
  {
    id: 'algebra',
    name: 'Algebra & Equations',
    shortName: 'Algebra',
    cnLabel: '代数与方程',
    description: 'Linear equations, custom operations, systems, sequences, and ages.',
    color: '#6b4c8c',
    bgTint: '#f2edf7',
    borderTint: 'rgba(107, 76, 140, 0.25)',
  },
  {
    id: 'logic',
    name: 'Logic & Puzzles',
    shortName: 'Logic & Puzzles',
    cnLabel: '逻辑推理',
    description: 'Deduction, working backwards, parity, invariants, and process puzzles.',
    color: '#7d5a3c',
    bgTint: '#f5eee7',
    borderTint: 'rgba(125, 90, 60, 0.25)',
  },
];

export const TOPICS_BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export const DIFFICULTIES = [
  {
    id: 'easy',
    level: 1,
    label: 'Warm-Up',
    amcRange: 'AMC #1–10',
    description: 'Core fundamentals, clean setups, and confidence builders.',
    color: '#2b6751',
    bgTint: '#ebf3ee',
  },
  {
    id: 'medium',
    level: 2,
    label: 'Core',
    amcRange: 'AMC #11–18',
    description: 'Multi-step reasoning, clever shortcuts, and classic AMC patterns.',
    color: '#b87a1e',
    bgTint: '#fbf3e2',
  },
  {
    id: 'hard',
    level: 3,
    label: 'Challenge',
    amcRange: 'AMC #19–25',
    description: 'Competition stretch problems requiring insight and careful casework.',
    color: '#be4f38',
    bgTint: '#fbefe9',
  },
];

export const DIFFICULTIES_BY_ID = Object.fromEntries(DIFFICULTIES.map((d) => [d.id, d]));

export const CHOICE_LETTERS = ['A', 'B', 'C', 'D', 'E'];
