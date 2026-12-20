import {
  gcd,
  randInt,
  pick,
  buildNumericChoices,
  buildFractionChoices,
  countDivisors,
  NAMES,
} from './helpers.js';

// Arithmetic, Number Theory, and Algebra parameterized AMC 8 twin generators
export const GENERATORS_PART_A = {
  // ======================= ARITHMETIC =======================
  arith_order_ops(rng) {
    const a = randInt(rng, 5, 12);
    const b = randInt(rng, 3, 7);
    const c = randInt(rng, 2, 6);
    const left = a * b + c;
    const right = a + b * c;
    const ans = Math.abs(left - right);
    const swap = left < right;
    const expr = swap
      ? `(${a} + ${b} \\times ${c}) - (${a} \\times ${b} + ${c})`
      : `(${a} \\times ${b} + ${c}) - (${a} + ${b} \\times ${c})`;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      0,
      Math.max(2, ans - 6),
      ans + 4,
      ans + 8,
      Math.abs((a + b) * c - a * (b + c)),
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Order of Operations Twin',
      prompt: `What is the value of the following expression?\n$$${expr}$$`,
      choices,
      answerIndex,
      hints: [
        'Multiply before adding inside each set of parentheses.',
        `Evaluate the two parentheses separately: $${swap ? right : left}$ and $${swap ? left : right}$.`,
      ],
      solution: `Following order of operations: $${a} \\times ${b} + ${c} = ${a * b} + ${c} = ${left}$ and $${a} + ${b} \\times ${c} = ${a} + ${b * c} = ${right}$. Subtracting gives $${Math.max(left, right)} - ${Math.min(left, right)} = ${ans}$.`,
      takeaway: 'Always multiply before adding inside parentheses before subtracting the two results.',
    };
  },

  arith_fraction_decimal(rng) {
    const k = pick(rng, [7, 9, 11, 13]);
    const a = pick(rng, [3, 4, 5, 6]);
    const bPair = pick(rng, [
      [5, 2, 2.5],
      [7, 2, 3.5],
      [9, 4, 2.25],
      [11, 4, 2.75],
      [6, 5, 1.2],
    ]);
    const c = pick(rng, [2, 3, 4, 6, 7]);
    const ans = Number((a + bPair[2] + c / 100).toFixed(2));
    const { choices, answerIndex } = buildNumericChoices(
      ans,
      [
        Number((a + bPair[2] + c / 10).toFixed(2)),
        Number((a + bPair[2] + c / 1000).toFixed(3)),
        Number((a + bPair[2]).toFixed(2)),
        Number((ans + 0.4).toFixed(2)),
      ],
      (v) => `$${v}$`
    );
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Cancel & Convert to Decimal',
      prompt: `What is the value of this expression in decimal form?\n$$\\frac{${a * k}}{${k}} + \\frac{${bPair[0] * k * 10}}{${bPair[1] * k * 10}} + \\frac{${c * k}}{${100 * k}}$$`,
      choices,
      answerIndex,
      hints: [
        `Factor out $${k}$ from the top and bottom of every fraction!`,
        `After canceling, convert $${a}$, $\\frac{${bPair[0]}}{${bPair[1]}}$, and $\\frac{${c}}{100}$ into decimals.`,
      ],
      solution: `Cancel $${k}$ (and $10$ in the middle term): $\\frac{${a * k}}{${k}} = ${a}$, $\\frac{${bPair[0] * k * 10}}{${bPair[1] * k * 10}} = \\frac{${bPair[0]}}{${bPair[1]}} = ${bPair[2]}$, and $\\frac{${c * k}}{${100 * k}} = \\frac{${c}}{100} = ${(c / 100).toFixed(2)}$. Summing gives $${a} + ${bPair[2]} + ${(c / 100).toFixed(2)} = ${ans}$.`,
      takeaway: 'Cancel shared factors first so every fraction simplifies into an easy decimal.',
    };
  },

  arith_chained_ratio(rng) {
    const name = pick(rng, NAMES);
    const m1 = randInt(rng, 2, 4);
    const m2 = randInt(rng, 3, 5);
    const base = randInt(rng, 2, 5);
    const mid = base * m1;
    const ans = mid * m2;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      mid,
      base * (m1 + m2),
      ans - base,
      ans + m2,
      base * m2,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Chained Recipe Ratios',
      prompt: `${name} is mixing honey-lemon punch for a bake sale. The recipe calls for $${m2}$ times as much water as honey, and $${m1}$ times as much honey as lemon juice. If ${name} uses $${base}$ cups of lemon juice, how many cups of water are needed?`,
      choices,
      answerIndex,
      hints: [
        `Start with the $${base}$ cups of lemon juice and find the honey first.`,
        `Honey $= ${m1} \\times ${base} = ${mid}$ cups; then water is $${m2}$ times that.`,
      ],
      solution: `${name} needs $${m1} \\times ${base} = ${mid}$ cups of honey, and then $${m2} \\times ${mid} = ${ans}$ cups of water.`,
      takeaway: 'Work step by step from the known ingredient to the target ingredient.',
    };
  },

  arith_equal_split(rng) {
    const avg = randInt(rng, 18, 35);
    const d1 = randInt(rng, 4, 10);
    const d2 = randInt(rng, 1, 6);
    const d3 = randInt(rng, 2, 8);
    const a1 = avg - d1;
    const a2 = avg - d2;
    const a3 = avg - d3;
    const a4 = avg + d1 + d2 + d3;
    const ans = a4 - avg;
    const { choices, answerIndex } = buildNumericChoices(
      ans,
      [ans - 5, ans + 5, avg, a4 - a3, ans + 10],
      (v) => `$\\$${v}$`
    );
    const list = [a1, a2, a3, a4].sort((x, y) => x - y);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Equal Split of Earnings',
      prompt: `Four friends earn $\\$${list[0]}$, $\\$${list[1]}$, $\\$${list[2]}$, and $\\$${list[3]}$ by walking dogs over the weekend. They decide to split all their earnings equally. How many dollars in total will the friend who earned $\\$${a4}$ give to the others?`,
      choices,
      answerIndex,
      hints: [
        'Add all four amounts and divide by $4$ to find each friend’s equal share.',
        `The equal share is $\\$${avg}$. Subtract that from $\\$${a4}$.`,
      ],
      solution: `Total earnings $= ${list[0]} + ${list[1]} + ${list[2]} + ${list[3]} = ${4 * avg}$ dollars, so each friend’s equal share is $\\frac{${4 * avg}}{4} = ${avg}$ dollars. The top earner gives away $${a4} - ${avg} = ${ans}$ dollars.`,
      takeaway: 'Compare the highest amount directly with the average to see how much gets shared.',
    };
  },

  arith_fraction_percent(rng) {
    const [num, den, cups] = pick(rng, [
      [3, 4, 5],
      [4, 5, 4],
      [3, 5, 4],
      [3, 4, 3],
      [2, 5, 4],
      [4, 5, 5],
      [9, 10, 6],
    ]);
    const pct = (num * 100) / (den * cups);
    const { choices, answerIndex } = buildNumericChoices(
      pct,
      [pct - 5, pct + 5, pct * 2, (num * 100) / den, pct + 10],
      (v) => `$${v}\\%$`
    );
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Pitcher Poured into Cups',
      prompt: `A pitcher is $\\dfrac{${num}}{${den}}$ full of apple cider. All of the cider is poured equally into $${cups}$ identical glasses. What percent of the pitcher’s full capacity does each glass receive?`,
      choices,
      answerIndex,
      hints: [
        `Each glass receives $\\frac{1}{${cups}}$ of $\\frac{${num}}{${den}}$ of the pitcher.`,
        `Multiply $\\frac{${num}}{${den}} \\times \\frac{1}{${cups}}$ and multiply by $100\\%$.`,
      ],
      solution: `Each glass gets $\\frac{${num}}{${den}} \\div ${cups} = \\frac{${num}}{${den * cups}}$ of the pitcher. Converting to a percentage: $\\frac{${num}}{${den * cups}} \\times 100\\% = ${pct}\\%$.`,
      takeaway: 'Dividing a fraction by $k$ multiplies its denominator by $k$; then scale to $100\\%$.',
    };
  },

  arith_proportion_sample(rng) {
    const mult = randInt(rng, 4, 8);
    const sampleTagged = pick(rng, [20, 25, 30, 35, 40]);
    const sampleTotal = sampleTagged * mult;
    const totalTagged = pick(rng, [180, 220, 240, 260, 300, 320]);
    const ans = totalTagged * mult;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - totalTagged,
      ans + totalTagged,
      Math.round(ans * 0.75),
      ans + 200,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Capture-Recapture Wildlife Sample',
      prompt: `A nature preserve has $${totalTagged}$ tagged honeybees in a meadow. Biologists gently catch a sample of $${sampleTotal}$ bees and find that $${sampleTagged}$ of them are tagged. Assuming the same ratio holds for the whole meadow, how many bees live in the meadow?`,
      choices,
      answerIndex,
      hints: [
        `Reduce the sample ratio $\\frac{${sampleTagged}}{${sampleTotal}}$ to lowest terms.`,
        `Since $\\frac{1}{${mult}}$ of the bees are tagged, multiply $${totalTagged}$ by $${mult}$.`,
      ],
      solution: `In the sample, $\\frac{${sampleTagged}}{${sampleTotal}} = \\frac{1}{${mult}}$ of the bees are tagged. Therefore the total population is $${mult} \\times ${totalTagged} = ${ans}$ bees.`,
      takeaway: 'Reduce sample ratios first—often the fraction simplifies to $\\frac{1}{k}$!',
    };
  },

  arith_unit_rate(rng) {
    const mins = randInt(rng, 4, 12);
    const speedKbps = pick(rng, [40, 48, 56, 64, 72, 80]);
    const totalKb = mins * 60 * speedKbps;
    const mb = Number((totalKb / 8000).toFixed(2));
    // Ensure clean 1-decimal or 2-decimal MB
    const { choices, answerIndex } = buildNumericChoices(mins, [
      mins * 60,
      Number((mins / 10).toFixed(1)),
      mins + 4,
      mins * 2,
      Math.max(1, mins - 3),
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'medium',
      title: 'File Download Time',
      prompt: `A retro modem downloads data at $${speedKbps}$ kilobits per second. How many **minutes** will it take to download a $${mb}$-megabyte audio book? (There are $8000$ kilobits in $1$ megabyte.)`,
      choices,
      answerIndex,
      hints: [
        `Convert $${mb}$ megabytes into kilobits by multiplying by $8000$, then divide by $${speedKbps}$ to get seconds.`,
        'Don’t forget to divide seconds by $60$ to get minutes!',
      ],
      solution: `Total kilobits $= ${mb} \\times 8000 = ${totalKb}$. At $${speedKbps}$ kilobits/second, the download takes $\\frac{${totalKb}}{${speedKbps}} = ${mins * 60}$ seconds, which is $\\frac{${mins * 60}}{60} = ${mins}$ minutes.`,
      takeaway: 'Track units carefully: $\\text{MB} \\to \\text{kb} \\to \\text{seconds} \\to \\text{minutes}$.',
    };
  },

  arith_telescoping_prod(rng) {
    const n = pick(rng, [14, 16, 18, 22, 24, 28]);
    // Product of k/(k+2) for k=1..n = (1*2)/((n+1)*(n+2))
    const ansFrac = [2, (n + 1) * (n + 2)];
    const { choices, answerIndex } = buildFractionChoices(ansFrac, [
      [1, (n + 1) * (n + 2)],
      [1, n * (n + 1)],
      [1, n + 2],
      [2, n * (n + 2)],
    ]);
    const g = gcd(2, (n + 1) * (n + 2));
    const sn = 2 / g;
    const sd = ((n + 1) * (n + 2)) / g;
    return {
      topic: 'arithmetic',
      difficulty: 'medium',
      title: 'Telescoping Product Twin',
      prompt: `What is the value of the following product?\n$$\\frac{1}{3} \\cdot \\frac{2}{4} \\cdot \\frac{3}{5} \\cdots \\frac{${n - 1}}{${n + 1}} \\cdot \\frac{${n}}{${n + 2}}$$`,
      choices,
      answerIndex,
      hints: [
        'Write out the first few fractions and cancel every number that appears in both a numerator and a denominator.',
        `Every integer from $3$ through $${n}$ cancels out! What two numbers stay on top and bottom?`,
      ],
      solution: `All factors from $3$ to $${n}$ appear once in the numerator and once in the denominator, so they cancel. We are left with $\\frac{1 \\cdot 2}{${n + 1} \\cdot ${n + 2}} = \\frac{2}{${(n + 1) * (n + 2)}} = \\frac{${sn}}{${sd}}$.`,
      takeaway: 'In a telescoping product with offset $2$, only the first two numerators and last two denominators survive.',
    };
  },

  arith_halving_cooling(rng) {
    const room = pick(rng, [64, 68, 70, 72]);
    const steps = pick(rng, [3, 4]);
    const finalDiff = randInt(rng, 9, 20);
    const startTemp = room + finalDiff * Math.pow(2, steps);
    const interval = pick(rng, [4, 5, 6]);
    const totalMin = interval * steps;
    const ans = room + finalDiff;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      room + finalDiff * 2,
      room + Math.round(finalDiff / 2),
      ans + 6,
      ans - 6,
      Math.round(startTemp / Math.pow(2, steps)),
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'medium',
      title: 'Cooling Hot Cocoa',
      prompt: `A mug of hot cocoa at $${startTemp}^\\circ\\text{F}$ is set in a room kept at a steady $${room}^\\circ\\text{F}$. Suppose the difference between the cocoa’s temperature and the room temperature is halved every $${interval}$ minutes. What is the cocoa’s temperature, in degrees Fahrenheit, after $${totalMin}$ minutes?`,
      choices,
      answerIndex,
      hints: [
        `Find the starting temperature gap above room temperature: $${startTemp} - ${room} = ${startTemp - room}^\\circ\\text{F}$.`,
        `In $${totalMin}$ minutes, the gap is halved $${steps}$ times (divided by $${Math.pow(2, steps)}$). Don’t forget to add back $${room}^\\circ\\text{F}$!`,
      ],
      solution: `The initial gap above room temperature is $${startTemp} - ${room} = ${startTemp - room}^\\circ\\text{F}$. Over $${totalMin}$ minutes there are $${steps}$ intervals of $${interval}$ minutes, so the gap becomes $\\frac{${startTemp - room}}{2^{${steps}}} = ${finalDiff}^\\circ\\text{F}$. Adding back the room temperature gives $${room} + ${finalDiff} = ${ans}^\\circ\\text{F}$.`,
      takeaway: 'Halve the difference from room temperature—never halve the raw temperature directly!',
    };
  },

  arith_simpsons_paradox(rng) {
    // Player A: half 1 = p1/q1, half 2 = q2/q2 (100%). Total attempts T = q1 + q2.
    // Player B: half 1 attempts = b1, half 2 attempts = b2 with b1 + b2 = T.
    // Need floor(b1 * p1 / q1 - eps) + (b2 - 1) = p1 + q2!
    const configs = [
      { p1: 15, q1: 20, q2: 10, b1: 12, b2: 18, f: 8, s: 17 },
      { p1: 12, q1: 16, q2: 8, b1: 8, b2: 16, f: 5, s: 15 },
      { p1: 12, q1: 15, q2: 10, b1: 10, b2: 15, f: 7, s: 14 },
      { p1: 16, q1: 20, q2: 10, b1: 15, b2: 15, f: 11, s: 14 },
      { p1: 10, q1: 15, q2: 9, b1: 9, b2: 15, f: 5, s: 14 },
    ];
    const cfg = pick(rng, configs);
    const totalMade = cfg.p1 + cfg.q2;
    const totalAtt = cfg.q1 + cfg.q2;
    const ans = cfg.s - cfg.f;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'hard',
      title: 'Two-Half Shooting Paradox',
      prompt: `In a basketball shootout, Maya made $${cfg.p1}$ of $${cfg.q1}$ shots in the first half and $${cfg.q2}$ of $${cfg.q2}$ shots in the second half. Zoe took $${cfg.b1}$ shots in the first half and $${cfg.b2}$ shots in the second half. In **each** half, Maya had a strictly higher shooting percentage than Zoe, yet both players finished with the **exact same** overall shooting percentage! How many more shots did Zoe make in the second half than in the first?`,
      choices,
      answerIndex,
      hints: [
        `Both players took $${totalAtt}$ shots total and finished with the same overall percentage, so Zoe also made $${totalMade}$ shots!`,
        `Find the maximum integer shots Zoe could make in each half while staying strictly below Maya’s percentage in that half.`,
      ],
      solution: `Maya made $${cfg.p1} + ${cfg.q2} = ${totalMade}$ of $${totalAtt}$ shots, so Zoe also made $${totalMade}$ of $${totalAtt}$ shots. Let $f$ and $s$ be Zoe’s first- and second-half makes ($f + s = ${totalMade}$). Since $\\frac{f}{${cfg.b1}} < \\frac{${cfg.p1}}{${cfg.q1}}$, we get $f \\le ${cfg.f}$. Since $\\frac{s}{${cfg.b2}} < 1$, we get $s \\le ${cfg.s}$. Because $${cfg.f} + ${cfg.s} = ${totalMade}$, the unique solution is $f = ${cfg.f}$ and $s = ${cfg.s}$, giving $s - f = ${ans}$.`,
      takeaway: 'When the upper bounds for two integers add up to their exact required sum, every bound must be met with equality!',
    };
  },

  arith_linear_growth(rng) {
    const startYear = pick(rng, [1985, 1990, 1995, 2000]);
    const span = pick(rng, [30, 40, 50, 60]);
    const endYear = startYear + span;
    const startVal = randInt(rng, 220, 360);
    const rate = pick(rng, [1.25, 1.45, 1.65, 1.75, 2.15, 1.35]);
    const exact = startVal + span * rate;
    const ans = Math.round(exact);
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 15,
      ans - 6,
      ans + 8,
      ans + 18,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      title: 'Steady Annual Increase',
      prompt: `In January $${startYear}$, a mountain glacier weather station recorded an average reading of $${startVal}$ units. Since then, the reading has increased by about $${rate}$ units each year. Rounded to the nearest integer, what reading is expected in January $${endYear}$?`,
      choices,
      answerIndex,
      hints: [
        `First find the number of years elapsed: $${endYear} - ${startYear} = ${span}$.`,
        `Multiply $${span} \\times ${rate}$ and add it to $${startVal}$.`,
      ],
      solution: `Over $${endYear} - ${startYear} = ${span}$ years, the reading increases by $${span} \\times ${rate} = ${(span * rate).toFixed(2)}$. Adding to $${startVal}$ gives $${exact.toFixed(2)}$, which rounds to $${ans}$.`,
      takeaway: 'Break decimal multiplication into clean chunks (like $40 \\times 1.45 = 4 \\times 14.5 = 58$).',
    };
  },

  // ======================= NUMBER THEORY =======================
  nt_units_subtraction(rng) {
    const d = pick(rng, [3, 4, 6, 7, 8, 9]);
    const subCount = pick(rng, [4, 5, 6]);
    const ans = (((d - subCount * d) % 10) + 10) % 10;
    const terms = [];
    for (let len = subCount + 1; len >= 1; len--) {
      terms.push(String(d).repeat(len).replace(/\B(?=(\d{3})+(?!\d))/g, '{,}'));
    }
    const { choices, answerIndex } = buildNumericChoices(ans, [0, 2, 4, 6, 8, 1, 3, 5, 7, 9]);
    return {
      topic: 'number-theory',
      difficulty: 'easy',
      title: 'Units Digit Subtraction Twin',
      prompt: `What is the ones digit of\n$$${terms.join(' - ')}\\,?$$`,
      choices,
      answerIndex,
      hints: [
        'Only the ones digits of the numbers affect the ones digit of the answer!',
        `You start with $${d}$ and subtract $${subCount}$ copies of $${d}$: find the ones digit of $${d} - ${subCount * d}$ modulo $10$.`,
      ],
      solution: `Looking only at the ones place, we compute $${d} - ${subCount} \\times ${d} = ${d - subCount * d}$. Adding multiples of $10$ (borrowing from higher places) gives a ones digit of $${ans}$.`,
      takeaway: 'To find a ones digit, work purely modulo $10$—never compute the whole giant subtraction!',
    };
  },

  nt_missing_square_sum(rng) {
    // Pick n so that triangular(n) - k is a unique perfect square in [T(n)-n, T(n)-1]
    const configs = [
      { n: 9, sum: 45, sq: 36, miss: 9 },
      { n: 10, sum: 55, sq: 49, miss: 6 },
      { n: 12, sum: 78, sq: 64, miss: 14 }, // skip miss>n
      { n: 13, sum: 91, sq: 81, miss: 10 },
      { n: 15, sum: 120, sq: 100, miss: 20 }, // skip
      { n: 11, sum: 66, sq: 64, miss: 2 },
      { n: 14, sum: 105, sq: 100, miss: 5 },
      { n: 8, sum: 36, sq: 25, miss: 11 }, // skip
      { n: 7, sum: 28, sq: 25, miss: 3 },
    ].filter((c) => c.miss >= 1 && c.miss <= c.n);
    const cfg = pick(rng, configs);
    const name = pick(rng, NAMES);
    const { choices, answerIndex } = buildNumericChoices(cfg.miss, [
      cfg.miss - 2,
      cfg.miss - 1,
      cfg.miss + 1,
      cfg.miss + 2,
      cfg.n,
    ]);
    return {
      topic: 'number-theory',
      difficulty: 'easy',
      title: 'Left-Out Integer Square Sum',
      prompt: `When ${name} added all the integers from $1$ to $${cfg.n}$, one integer was accidentally skipped. The resulting sum was a perfect square. Which integer did ${name} skip?`,
      choices,
      answerIndex,
      hints: [
        `Compute the full sum $1 + 2 + \\cdots + ${cfg.n} = \\frac{${cfg.n} \\times ${cfg.n + 1}}{2} = ${cfg.sum}$.`,
        `Skipping one number from $1$ to $${cfg.n}$ leaves a sum between $${cfg.sum - cfg.n}$ and $${cfg.sum - 1}$. Which perfect square lies in that range?`,
      ],
      solution: `The sum of $1$ through $${cfg.n}$ is $\\frac{${cfg.n}(${cfg.n + 1})}{2} = ${cfg.sum}$. Leaving out one integer between $1$ and $${cfg.n}$ puts the sum in $[${cfg.sum - cfg.n}, ${cfg.sum - 1}]$. The only perfect square in this range is $${cfg.sq} = ${Math.round(Math.sqrt(cfg.sq))}^2$, so the skipped integer is $${cfg.sum} - ${cfg.sq} = ${cfg.miss}$.`,
      takeaway: 'Use $\\frac{n(n+1)}{2}$ for $1 + 2 + \\cdots + n$, then find the perfect square inside the narrowed window.',
    };
  },

  nt_ordered_triple_product(rng) {
    const N = pick(rng, [72, 90, 108, 120, 144, 150, 180, 200]);
    const triples = [];
    for (let a = 1; a * a * a < N; a++) {
      if (N % a !== 0) continue;
      const rem = N / a;
      for (let b = a + 1; b * b < rem; b++) {
        if (rem % b === 0) {
          const c = rem / b;
          if (b < c) triples.push([a, b, c]);
        }
      }
    }
    const ans = triples.length;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    return {
      topic: 'number-theory',
      difficulty: 'easy',
      title: 'Distinct Factor Triples',
      prompt: `Three positive integers $a < b < c$ have product $abc = ${N}$. How many different triples $(a, b, c)$ satisfy this condition?`,
      choices,
      answerIndex,
      hints: [
        `Since $a < b < c$ and $abc = ${N}$, the smallest integer $a$ must satisfy $a^3 < ${N}$.`,
        `Test each divisor $a$ of $${N}$ with $a^3 < ${N}$ and count factor pairs $(b, c)$ of $\\frac{${N}}{a}$ with $a < b < c$.`,
      ],
      solution: `Listing all valid triples $(a, b, c)$ with $a < b < c$ and $abc = ${N}$ systematically by $a$ gives: ${triples
        .map(([a, b, c]) => `(${a},${b},${c})`)
        .join(', ')}. In total there are $${ans}$ triples.`,
      takeaway: 'Always fix the smallest factor $a$ first using $a^3 < N$ so no triple is missed or repeated.',
    };
  },

  nt_factorial_equation(rng) {
    // k! * m! = d * N! where k! / d = (m+1) or (m+1)(m+2)
    const configs = [
      { k: 5, m: 9, d: 12, N: 10 },
      { k: 4, m: 7, d: 3, N: 8 },
      { k: 5, m: 11, d: 10, N: 12 },
      { k: 6, m: 14, d: 48, N: 15 },
      { k: 5, m: 14, d: 8, N: 15 },
      { k: 6, m: 11, d: 60, N: 12 },
      { k: 6, m: 8, d: 8, N: 10 }, // 720/8=90=9*10 -> 10!
    ];
    const cfg = pick(rng, configs);
    const { choices, answerIndex } = buildNumericChoices(cfg.N, [
      cfg.N - 1,
      cfg.N + 1,
      cfg.N + 2,
      cfg.N + 3,
    ]);
    return {
      topic: 'number-theory',
      difficulty: 'medium',
      title: 'Factorial Cancellation',
      prompt: `What positive integer $N$ satisfies the equation?\n$$${cfg.k}! \\times ${cfg.m}! = ${cfg.d} \\times N!$$`,
      choices,
      answerIndex,
      hints: [
        `Don’t expand $${cfg.m}!$ — compute $${cfg.k}!$ and divide it by $${cfg.d}$ instead!`,
        `Rewrite $\\frac{${cfg.k}!}{${cfg.d}} \\times ${cfg.m}!$ as a single factorial.`,
      ],
      solution: `Divide both sides by $${cfg.d}$: $N! = \\frac{${cfg.k}!}{${cfg.d}} \\times ${cfg.m}!$. Evaluating $\\frac{${cfg.k}!}{${cfg.d}}$ gives the exact product of integers from $${cfg.m + 1}$ to $${cfg.N}$, so $N! = ${cfg.N}!$ and $N = ${cfg.N}$.`,
      takeaway: 'Cancel the small factorial with the constant coefficient, then absorb the leftover factors into the big factorial.',
    };
  },

  nt_divisors_of_divisors(rng) {
    // Pick N = p^a * q * r (clean year-like or composite numbers)
    const N = pick(rng, [1020, 1260, 1800, 2016, 2024, 2028, 2100, 2400, 720, 600]);
    const divs = [];
    for (let i = 1; i * i <= N; i++) {
      if (N % i === 0) {
        divs.push(i);
        if (i * i !== N) divs.push(N / i);
      }
    }
    const le3 = divs.filter((d) => countDivisors(d) <= 3);
    const ans = divs.length - le3.length;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    return {
      topic: 'number-theory',
      difficulty: 'medium',
      title: 'Factors Having >3 Factors',
      prompt: `How many positive factors of $${N}$ have **more than $3$** positive factors of their own?`,
      choices,
      answerIndex,
      hints: [
        `Find the prime factorization of $${N}$ to count all $${divs.length}$ of its positive factors.`,
        'Subtract the factors that have $\\le 3$ factors: $1$, the distinct prime factors, and squares of primes dividing ' + `$${N}$.`,
      ],
      solution: `$${N}$ has $${divs.length}$ positive factors in total. A positive integer has $\\le 3$ factors only if it is $1$, a prime $p$, or the square of a prime $p^2$. Among the factors of $${N}$, those are ${le3
        .sort((a, b) => a - b)
        .join(', ')} ($${le3.length}$ numbers). Therefore $${divs.length} - ${le3.length} = ${ans}$ factors have more than $3$ factors.`,
      takeaway: 'Numbers with $\\le 3$ divisors are ONLY $1$, primes $p$, and prime squares $p^2$.',
    };
  },

  nt_double_factorial_units(rng) {
    // Sum of odd double factorials OR shifted even double factorials
    const isOdd = rng() < 0.5;
    if (isOdd) {
      // 1!! + 3!! + 5!! + ... + 2025!! -> from 5!! onward every odd double factorial ends in 5!
      const countTerms = pick(rng, [501, 502, 503, 504, 1011, 1013]);
      const last = 2 * countTerms - 1;
      // 1!!=1, 3!!=3; remaining (countTerms - 2) terms all end in 5
      const fiveTerms = countTerms - 2;
      const ans = (1 + 3 + (fiveTerms % 2 === 1 ? 5 : 0)) % 10;
      const { choices, answerIndex } = buildNumericChoices(ans, [0, 1, 4, 5, 9]);
      return {
        topic: 'number-theory',
        difficulty: 'medium',
        title: 'Odd Double Factorial Units Digit',
        prompt: `For an odd positive integer $n$, let $n!!$ be the product of all odd integers from $1$ to $n$ (for example, $7!! = 1 \\times 3 \\times 5 \\times 7$). What is the units digit of\n$$1!! + 3!! + 5!! + \\cdots + ${last}!!\\,?$$`,
        choices,
        answerIndex,
        hints: [
          'Starting at $5!!$, every term is an odd multiple of $5$, so its units digit is ALWAYS $5$!',
          `Count how many terms are from $5!!$ through $${last}!!$ ($${fiveTerms}$ terms), and remember two $5$s add to $10$ (units digit $0$).`,
        ],
        solution: `We have $1!! = 1$ and $3!! = 3$. Every term from $5!!$ to $${last}!!$ is an odd multiple of $5$, so it ends in $5$. There are $\\frac{${last} + 1}{2} = ${countTerms}$ terms total, so $${fiveTerms}$ terms end in $5$. Since $${fiveTerms}$ is ${fiveTerms % 2 === 1 ? 'odd' : 'even'}, those terms contribute $${fiveTerms % 2 === 1 ? 5 : 0}$ to the units digit. Thus $1 + 3 + ${fiveTerms % 2 === 1 ? 5 : 0} = ${ans}$.`,
        takeaway: 'Every odd product containing $5$ ends in $5$, and every even product containing $2$ and $5$ ends in $0$!',
      };
    }
    const startEven = pick(rng, [4, 6]);
    const endYear = pick(rng, [2024, 2026, 2028]);
    // 4!!=8, 6!!=48, 8!!=384; >=10!! ends in 0
    const sum = startEven === 4 ? 8 + 48 + 384 : 48 + 384;
    const ans = sum % 10;
    const { choices, answerIndex } = buildNumericChoices(ans, [0, 2, 4, 6, 8]);
    return {
      topic: 'number-theory',
      difficulty: 'medium',
      title: 'Even Double Factorial Tail',
      prompt: `For an even positive integer $n$, let $n!!$ denote the product of all even integers from $2$ to $n$. What is the units digit of\n$$${startEven}!! + ${startEven + 2}!! + \\cdots + ${endYear}!!\\,?$$`,
      choices,
      answerIndex,
      hints: [
        'Every even double factorial from $10!!$ onward contains a factor of $10$, so its units digit is $0$.',
        `You only need to add the units digits of the terms below $10!!$ (starting from $${startEven}!!$ up to $8!!$).`,
      ],
      solution: `All terms $\\ge 10!!$ end in $0$. Adding the remaining terms: ${startEven === 4 ? '$4!! + 6!! + 8!! = 8 + 48 + 384 = 440$' : '$6!! + 8!! = 48 + 384 = 432$'}. The units digit is $${ans}$.`,
      takeaway: 'Drop every term that contains a factor of $10$ when finding a units digit.',
    };
  },

  nt_cryptarithm_repeat(rng) {
    // Find greatest 3-digit ABC with distinct digits such that m * ABC = DEF with all 6 digits distinct
    const m = pick(rng, [3, 4, 6, 7, 8]);
    let bestA = 0;
    let bestB = 0;
    for (let x = Math.floor(999 / m); x >= 100; x--) {
      const y = m * x;
      const digits = `${x}${y}`.split('');
      if (new Set(digits).size === 6) {
        bestA = x;
        bestB = y;
        break;
      }
    }
    const ans = bestA + bestB;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 9,
      ans - 18,
      ans + 9,
      ans + 18,
    ]);
    return {
      topic: 'number-theory',
      difficulty: 'medium',
      title: 'Repeated-Word Cryptarithm',
      prompt: `Let $B, E, A, H, I, V$ represent six **distinct** digits. Suppose $\\text{BEABEA}$ is the greatest six-digit number satisfying\n$$${m} \\cdot \\text{BEABEA} = \\text{HIVHIV}.$$\nWhat is the value of $\\text{BEA} + \\text{HIV}$?`,
      choices,
      answerIndex,
      hints: [
        'Divide both sides by $1001$ to reduce the problem to $3$-digit numbers: ' + `$${m} \\cdot \\text{BEA} = \\text{HIV}$.`,
        `Since $\\text{HIV} \\le 999$, start checking downward from $\\text{BEA} = ${Math.floor(999 / m)}$ until all $6$ digits are distinct!`,
      ],
      solution: `Because $\\text{XYZXYZ} = 1001 \\cdot \\text{XYZ}$, dividing by $1001$ gives $${m} \\cdot \\text{BEA} = \\text{HIV}$. Checking downward from $\\lfloor 999/${m}\\rfloor = ${Math.floor(999 / m)}$, the greatest $3$-digit number whose product with $${m}$ uses $6$ distinct digits is $\\text{BEA} = ${bestA}$, giving $\\text{HIV} = ${bestB}$. Their sum is $${bestA} + ${bestB} = ${ans}$.`,
      takeaway: 'Spot $1001 = 7 \\times 11 \\times 13$ whenever a $3$-digit block repeats twice!',
    };
  },

  nt_flippy_div15(rng) {
    // 5-digit flippy ABABA divisible by 15 -> 4; or 4-digit ABAB divisible by 15 -> B=5 or 0
    const mode = pick(rng, ['4digit15', '5digit18', '5digit45']);
    if (mode === '4digit15') {
      // ABAB divisible by 15: B in {0,5}, digit sum 2A+2B div by 3 => A+B div by 3, A!=0, A!=B
      // B=0: A in {3,6,9} -> 3; B=5: A in {1,4,7} -> 3. Total = 6!
      const ans = 6;
      const { choices, answerIndex } = buildNumericChoices(ans, [3, 4, 5, 8]);
      return {
        topic: 'number-theory',
        difficulty: 'hard',
        title: 'Four-Digit Flippy Divisible by 15',
        prompt: 'A number is called *flippy* if its digits alternate between two distinct digits (like $2020$ or $37373$). How many **four-digit** flippy numbers are divisible by $15$?',
        choices,
        answerIndex,
        hints: [
          'A four-digit flippy number has the form $ABAB$ with $A \\ne 0$ and $A \\ne B$.',
          'Divisibility by $5$ allows $B = 0$ OR $B = 5$. Check the digit sum $2(A + B)$ for divisibility by $3$ in each case!',
        ],
        solution: 'Write the number as $ABAB$ ($A \\ne 0, A \\ne B$). Divisibility by $5$ requires $B = 0$ or $B = 5$. Divisibility by $3$ requires $2A + 2B$ (hence $A + B$) to be a multiple of $3$:\n• If $B = 0$: $A \\in \\{3, 6, 9\\}$ ($3$ numbers).\n• If $B = 5$: $A \\in \\{1, 4, 7\\}$ ($3$ numbers).\nTotal: $3 + 3 = 6$ numbers.',
        takeaway: 'Check both $0$ and $5$ when the last digit is not the leading digit!',
      };
    }
    if (mode === '5digit45') {
      // ABABA divisible by 45: A=5, digit sum 15+2B div by 9 => 2B ≡ 3 (mod 9) => B=6 only! Wait let's do 4-digit ABAB div by 12 or 5-digit ABABA div by 6!
      // Let's do 5-digit ABABA divisible by 6: A in {2,4,6,8}, 3A+2B div by 3 => 2B div by 3 => B in {0,3,6,9}, B != A
      // A=2: B in {0,3,6,9} (4); A=4: (4); A=6: B in {0,3,9} (3); A=8: (4) => total 15!
      const ans = 15;
      const { choices, answerIndex } = buildNumericChoices(ans, [12, 14, 16, 18]);
      return {
        topic: 'number-theory',
        difficulty: 'hard',
        title: 'Five-Digit Flippy Divisible by 6',
        prompt: 'A number is called *flippy* if its digits alternate between two distinct digits (like $37373$). How many **five-digit** flippy numbers are divisible by $6$?',
        choices,
        answerIndex,
        hints: [
          'Write the number as $ABABA$ ($A \\ne 0, A \\ne B$). To be even, $A$ must be in $\\{2, 4, 6, 8\\}$.',
          'The digit sum is $3A + 2B$. Since $3A$ is already a multiple of $3$, what must be true about $B$? Don’t forget $B \\ne A$!',
        ],
        solution: 'Divisibility by $2$ forces $A \\in \\{2, 4, 6, 8\\}$ ($4$ choices). The digit sum $3A + 2B$ is divisible by $3$ iff $B \\in \\{0, 3, 6, 9\\}$ ($4$ choices). That gives $4 \\times 4 = 16$ pairs $(A, B)$, minus the $1$ invalid pair $(A, B) = (6, 6)$ where the digits are not distinct. Thus $16 - 1 = 15$ flippy numbers.',
        takeaway: 'Always subtract the case $A = B$ when a problem requires two *distinct* digits!',
      };
    }
    // 5-digit ABABA divisible by 18: A in {2,4,6,8}, digit sum 3A+2B div by 9
    let count = 0;
    for (const A of [2, 4, 6, 8]) {
      for (let B = 0; B <= 9; B++) {
        if (B !== A && (3 * A + 2 * B) % 9 === 0) count++;
      }
    }
    const { choices, answerIndex } = buildNumericChoices(count, [count - 2, count - 1, count + 1, count + 2]);
    return {
      topic: 'number-theory',
      difficulty: 'hard',
      title: 'Five-Digit Flippy Divisible by 18',
      prompt: 'A number is called *flippy* if its digits alternate between two distinct digits (like $37373$). How many **five-digit** flippy numbers are divisible by $18$?',
      choices,
      answerIndex,
      hints: [
        'A number is divisible by $18$ iff it is even AND its digit sum is a multiple of $9$.',
        'Test $A \\in \\{2, 4, 6, 8\\}$ and find which digits $B \\ne A$ make $3A + 2B$ a multiple of $9$.',
      ],
      solution: 'For $ABABA$ to be even with $A \\ne 0$, $A \\in \\{2, 4, 6, 8\\}$. Check $3A + 2B \\equiv 0 \\pmod{9}$ with $B \\ne A$:\n• $A = 2$: $6 + 2B \\equiv 0 \\Rightarrow B = 6$.\n• $A = 4$: $12 + 2B \\equiv 0 \\Rightarrow B = 3$.\n• $A = 6$: $18 + 2B \\equiv 0 \\Rightarrow B = 0$ or $9$.\n• $A = 8$: $24 + 2B \\equiv 0 \\Rightarrow B = 6$.\nTotal: $5$ flippy numbers.',
      takeaway: 'Factor composite divisors like $18 = 2 \\times 9$ into coprime divisibility tests.',
    };
  },

  nt_grid_multiples_cover(rng) {
    const configs = [
      { n: 8, p: 2, mults: 32 },
      { n: 9, p: 3, mults: 27 },
      { n: 10, p: 5, mults: 20 },
      { n: 7, p: 2, mults: 24 },
      { n: 8, p: 3, mults: 21 },
      { n: 10, p: 3, mults: 33 },
    ];
    const cfg = pick(rng, configs);
    const total = cfg.n * cfg.n;
    const k = Math.floor(total / cfg.p);
    let minSum = 2 * cfg.n;
    let bestR = cfg.n;
    let bestC = cfg.n;
    for (let r = 1; r <= cfg.n; r++) {
      for (let c = 1; c <= cfg.n; c++) {
        if (r * c >= k && r + c < minSum) {
          minSum = r + c;
          bestR = r;
          bestC = c;
        }
      }
    }
    const { choices, answerIndex } = buildNumericChoices(minSum, [
      minSum - 2,
      minSum - 1,
      minSum + 1,
      minSum + 2,
    ]);
    return {
      topic: 'number-theory',
      difficulty: 'hard',
      title: 'Covering Multiples in a Grid',
      prompt: `The integers $1$ through $${total}$ are placed in the cells of a $${cfg.n} \\times ${cfg.n}$ grid in some order. For each row and each column, we compute the product of its numbers. What is the **least** possible total number of rows and columns (combined) whose product is divisible by $${cfg.p}$?`,
      choices,
      answerIndex,
      hints: [
        `There are $\\lfloor ${total}/${cfg.p}\\rfloor = ${k}$ multiples of $${cfg.p}$ among $1, \\dots, ${total}$.`,
        `All $${k}$ multiples must sit inside the intersection of $r$ rows and $c$ columns, so $r \\cdot c \\ge ${k}$. Minimize $r + c$!`,
      ],
      solution: `Since $${cfg.p}$ is prime, a row or column product is divisible by $${cfg.p}$ iff it contains at least one of the $${k}$ multiples of $${cfg.p}$. Placing all $${k}$ multiples inside $r$ rows and $c$ columns requires $r \\cdot c \\ge ${k}$. To minimize $r + c$, make $r$ and $c$ as equal as possible: $${bestR} \\times ${bestC} = ${bestR * bestC} \\ge ${k}$, while any smaller sum has maximum product $< ${k}$. Thus the minimum is $${bestR} + ${bestC} = ${minSum}$.`,
      takeaway: 'For a fixed sum $r + c$, the product $r \\cdot c$ is maximized when $r$ and $c$ are as close as possible.',
    };
  },

  nt_dice_product_div(rng) {
    // Two 6-sided dice, product is a multiple of 4 or 6 or 12
    const target = pick(rng, [4, 6, 10, 12]);
    const possibleSums = new Set();
    for (let a = 1; a <= 6; a++) {
      for (let b = 1; b <= 6; b++) {
        if ((a * b) % target === 0) possibleSums.add(a + b);
      }
    }
    const impossible = [];
    const possible = [];
    for (let s = 3; s <= 11; s++) {
      if (possibleSums.has(s)) possible.push(s);
      else impossible.push(s);
    }
    const ans = pick(rng, impossible);
    // Pick 4 possible sums close to ans
    possible.sort((x, y) => Math.abs(x - ans) - Math.abs(y - ans));
    const distractors = possible.slice(0, 4);
    const { choices, answerIndex } = buildNumericChoices(ans, distractors);
    return {
      topic: 'number-theory',
      difficulty: 'easy',
      title: 'Impossible Dice Sum',
      prompt: `Two standard $6$-sided dice are rolled. The product of the two numbers rolled is a multiple of $${target}$. Which of the following integers **cannot** be the sum of the two numbers?`,
      choices,
      answerIndex,
      hints: [
        `List the dice pairs $(a, b)$ whose product $ab$ is divisible by $${target}$.`,
        `Check which of the five answer choices has NO pair $(a, b)$ with $a + b$ equal to it and $${target} \\mid ab$.`,
      ],
      solution: `Testing the pairs that add up to $${ans}$, none of them has a product divisible by $${target}$, whereas every other choice (${distractors.sort((a, b) => a - b).join(', ')}) can be formed by a valid pair whose product is a multiple of $${target}$. Thus $${ans}$ is impossible.`,
      takeaway: 'When checking a small finite set like two dice, test each choice against valid pairs systematically.',
    };
  },

  // ======================= ALGEBRA =======================
  alg_custom_operation(rng) {
    const a = randInt(rng, 4, 8);
    const b = randInt(rng, 2, a - 1);
    const c = randInt(rng, 3, 10);
    const step1 = a * a - b * b;
    const ans = (step1 - c) * (step1 - c);
    const { choices, answerIndex } = buildNumericChoices(ans, [
      step1 - c * c,
      (a - b) * (a - b) - c * c,
      step1 + c,
      ans + 20,
      Math.max(1, ans - 16),
    ]);
    return {
      topic: 'algebra',
      difficulty: 'easy',
      title: 'Custom Operations Twin',
      prompt: `Define two operations:\n$$x \\blacklozenge y = x^2 - y^2 \\qquad \\text{and} \\qquad x \\star y = (x - y)^2.$$\nWhat is the value of $(${a} \\blacklozenge ${b}) \\star ${c}$?`,
      choices,
      answerIndex,
      hints: [
        `First evaluate inside the parentheses: $${a} \\blacklozenge ${b} = ${a}^2 - ${b}^2$.`,
        `Then compute $${step1} \\star ${c} = (${step1} - ${c})^2$.`,
      ],
      solution: `First, $${a} \\blacklozenge ${b} = ${a}^2 - ${b}^2 = ${a * a} - ${b * b} = ${step1}$. Next, $${step1} \\star ${c} = (${step1} - ${c})^2 = (${step1 - c})^2 = ${ans}$.`,
      takeaway: 'Substitute values cleanly from the innermost parentheses outward.',
    };
  },

  alg_age_sum(rng) {
    const yrsAgo = randInt(rng, 3, 7);
    const youngerThen = randInt(rng, 4, 8);
    const diff = randInt(rng, 2, 6);
    const youngerNow = youngerThen + yrsAgo;
    const petNow = yrsAgo;
    const olderNow = youngerNow + diff;
    const sum = youngerNow + petNow + olderNow;
    const { choices, answerIndex } = buildNumericChoices(diff, [
      diff - 1,
      diff + 1,
      diff + 2,
      Math.max(1, diff - 2),
      yrsAgo,
    ]);
    return {
      topic: 'algebra',
      difficulty: 'easy',
      title: 'Birthdays & Puppy Ages',
      prompt: `Mia and Chloe share the same birthday. $${yrsAgo}$ years ago, when Chloe turned $${youngerThen}$, she adopted a newborn puppy. Today the sum of the ages of Mia, Chloe, and the puppy is $${sum}$ years. How many years older than Chloe is Mia?`,
      choices,
      answerIndex,
      hints: [
        `Find Chloe’s age today ($${youngerThen} + ${yrsAgo}$) and the puppy’s age today ($${yrsAgo}$).`,
        `Subtract both from $${sum}$ to find Mia’s age today, then compare with Chloe.`,
      ],
      solution: `Today Chloe is $${youngerThen} + ${yrsAgo} = ${youngerNow}$ and the puppy is $${petNow}$. Therefore Mia is $${sum} - ${youngerNow} - ${petNow} = ${olderNow}$, which is $${olderNow} - ${youngerNow} = ${diff}$ years older than Chloe.`,
      takeaway: 'Move every person and pet to the same year before summing their ages.',
    };
  },

  alg_equally_spaced(rng) {
    const mult = pick(rng, [3, 4, 5, 7]);
    const small = randInt(rng, 4, 12);
    // Ensure (small + mult * small) is even
    const s = ((1 + mult) * small) % 2 === 0 ? small : small + 1;
    const mid = ((1 + mult) * s) / 2;
    const { choices, answerIndex } = buildNumericChoices(s, [s - 2, s - 1, s + 1, s + 2]);
    return {
      topic: 'algebra',
      difficulty: 'easy',
      title: 'Equally Spaced Number Line',
      prompt: `Three positive integers are equally spaced on a number line. The middle number is $${mid}$, and the largest number is $${mult}$ times the smallest number. What is the smallest of the three numbers?`,
      choices,
      answerIndex,
      hints: [
        'For three equally spaced numbers, the middle number is the average of the smallest and largest.',
        `Set $\\frac{x + ${mult}x}{2} = ${mid}$ and solve for $x$.`,
      ],
      solution: `Let the smallest number be $x$; then the largest is $${mult}x$. Since the middle number is their average, $\\frac{x + ${mult}x}{2} = ${mid} \\Rightarrow ${1 + mult}x = ${2 * mid} \\Rightarrow x = ${s}$.`,
      takeaway: 'In any $3$-term arithmetic progression $a, b, c$, the sum $a + c$ always equals $2b$.',
    };
  },

  alg_ratio_multiple(rng) {
    const k1 = pick(rng, [2, 3]);
    const k2 = pick(rng, [2, 3]);
    const unitSum = 1 + k1 + k1 * k2; // e.g., 1+2+4=7, 1+2+6=9, 1+3+6=10, 1+3+9=13
    const mult = randInt(rng, 3, 6);
    const ans = unitSum * mult;
    // Choose 4 consecutive non-multiples around ans
    const cands = [];
    for (let off = -4; off <= 4; off++) {
      if (off !== 0 && (ans + off) % unitSum !== 0 && ans + off > 0) cands.push(ans + off);
    }
    const { choices, answerIndex } = buildNumericChoices(ans, cands.slice(0, 4));
    return {
      topic: 'algebra',
      difficulty: 'easy',
      title: 'Marble Ratio Total',
      prompt: `Every marble in a jar is red, green, or blue. There are $${k1}$ times as many green marbles as red marbles, and $${k2}$ times as many blue marbles as green marbles. Which of the following could be the total number of marbles in the jar?`,
      choices,
      answerIndex,
      hints: [
        `Let $r$ be the number of red marbles. Then green $= ${k1}r$ and blue $= ${k1 * k2}r$.`,
        `The total is $(1 + ${k1} + ${k1 * k2})r = ${unitSum}r$, so it must be a multiple of $${unitSum}$!`,
      ],
      solution: `With $r$ red marbles, there are $${k1}r$ green and $${k2}(${k1}r) = ${k1 * k2}r$ blue marbles. The total is $r + ${k1}r + ${k1 * k2}r = ${unitSum}r$. Among the answer choices, only $${ans}$ is a multiple of $${unitSum}$.`,
      takeaway: 'Express all parts in terms of the smallest group to spot the required divisor immediately.',
    };
  },

  alg_tank_step_sum(rng) {
    const d1 = randInt(rng, 1, 3);
    const d2 = d1 + randInt(rng, 1, 3);
    const d3 = d2 + randInt(rng, 1, 3);
    const x = randInt(rng, 12, 28);
    const offsetSum = d1 + (d1 + d2) + (d1 + d2 + d3);
    const total = 4 * x + offsetSum;
    const fourth = x + d1 + d2 + d3;
    const { choices, answerIndex } = buildNumericChoices(fourth, [
      x,
      x + d1,
      x + d1 + d2,
      fourth + 2,
      fourth - 2,
    ]);
    return {
      topic: 'algebra',
      difficulty: 'medium',
      title: 'Four Fish Tanks',
      prompt: `Leo keeps $${total}$ goldfish in $4$ tanks:\n• Tank $2$ has $${d1}$ more fish than Tank $1$.\n• Tank $3$ has $${d2}$ more fish than Tank $2$.\n• Tank $4$ has $${d3}$ more fish than Tank $3$.\nHow many goldfish are in Tank $4$?`,
      choices,
      answerIndex,
      hints: [
        `Let Tank $1$ have $x$ fish. Then the four tanks hold $x$, $x + ${d1}$, $x + ${d1 + d2}$, and $x + ${d1 + d2 + d3}$.`,
        `Solve $4x + ${offsetSum} = ${total}$ for $x$, then add $${d1 + d2 + d3}$ to get Tank $4$!`,
      ],
      solution: `Writing all four tanks in terms of Tank $1$ ($x$) gives $x + (x + ${d1}) + (x + ${d1 + d2}) + (x + ${d1 + d2 + d3}) = 4x + ${offsetSum} = ${total}$. Thus $4x = ${4 * x} \\Rightarrow x = ${x}$, so Tank $4$ holds $${x} + ${d1 + d2 + d3} = ${fourth}$ goldfish.`,
      takeaway: 'Accumulate the step differences carefully, and make sure you answer for the tank requested!',
    };
  },

  alg_count_positive_blanks(rng) {
    const mult = pick(rng, [2, 3, 4]);
    const coeff = mult + 1;
    const S = randInt(rng, 22, 45);
    const ans = Math.floor((S - 1) / coeff);
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    const word = mult === 2 ? 'twice' : mult === 3 ? 'three times' : 'four times';
    return {
      topic: 'algebra',
      difficulty: 'medium',
      title: 'Counting Valid Positive Blanks',
      prompt: `How many positive integers can fill the blank in the sentence below?\n\n*"One positive integer is ___ more than ${word} another, and the sum of the two numbers is $${S}$."*`,
      choices,
      answerIndex,
      hints: [
        `Let the smaller integer be $x$ and the blank be $c$. Then the larger integer is $${mult}x + c$.`,
        `From $x + (${mult}x + c) = ${S}$, we get $c = ${S} - ${coeff}x > 0$. Count positive integers $x$!`,
      ],
      solution: `Let the two positive integers be $x$ and $${mult}x + c$ with $c > 0$. Their sum is $${coeff}x + c = ${S}$, so $c = ${S} - ${coeff}x$. For $c$ to be a positive integer, $${coeff}x < ${S} \\Rightarrow x \\le ${ans}$. Every $x \\in \\{1, 2, \\dots, ${ans}\\}$ gives a distinct positive integer $c$, so there are $${ans}$ possible values.`,
      takeaway: 'Solve for the blank $c$ in terms of $x$ and apply the strict inequality $c > 0$.',
    };
  },

  alg_four_pairwise_avg(rng) {
    const m1 = randInt(rng, 14, 28);
    const m2 = randInt(rng, 20, 34);
    const m3 = randInt(rng, 24, 40);
    // (a+d)/2 = m1 + m3 - m2
    const ans = m1 + m3 - m2;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    return {
      topic: 'algebra',
      difficulty: 'medium',
      title: 'Four Numbers Pairwise Averages',
      prompt: `Four numbers are written in a row. The average of the first two is $${m1}$, the average of the middle two is $${m2}$, and the average of the last two is $${m3}$. What is the average of the first and last numbers?`,
      choices,
      answerIndex,
      hints: [
        `Convert averages to sums: $a + b = ${2 * m1}$, $b + c = ${2 * m2}$, and $c + d = ${2 * m3}$.`,
        'Compute $(a + b) + (c + d) - (b + c)$ to find $a + d$, then divide by $2$!',
      ],
      solution: `We have $a + b = ${2 * m1}$, $b + c = ${2 * m2}$, and $c + d = ${2 * m3}$. Therefore $a + d = (a + b) + (c + d) - (b + c) = ${2 * m1} + ${2 * m3} - ${2 * m2} = ${2 * ans}$. Dividing by $2$ gives the average $\\frac{a + d}{2} = ${ans}$.`,
      takeaway: 'Shortcut: $\\text{avg}(a,d) = \\text{avg}(a,b) + \\text{avg}(c,d) - \\text{avg}(b,c)$!',
    };
  },

  alg_percent_relation(rng) {
    const configs = [
      { p: 12, q: 15, ans: 80 },
      { p: 15, q: 25, ans: 60 },
      { p: 18, q: 20, ans: 90 },
      { p: 16, q: 20, ans: 80 },
      { p: 14, q: 20, ans: 70 },
      { p: 15, q: 30, ans: 50 },
      { p: 24, q: 30, ans: 80 },
      { p: 18, q: 24, ans: 75 },
    ];
    const cfg = pick(rng, configs);
    const { choices, answerIndex } = buildNumericChoices(
      cfg.ans,
      [cfg.q - cfg.p, cfg.p + cfg.q, Math.round((cfg.q / cfg.p) * 100), cfg.ans - 15],
      (v) => `$${v}\\%$`
    );
    return {
      topic: 'algebra',
      difficulty: 'medium',
      title: 'Linking Two Percentages',
      prompt: `Suppose $x \\ne 0$ and $${cfg.p}\\%$ of $x$ equals $${cfg.q}\\%$ of $y$. What percentage of $x$ is $y$?`,
      choices,
      answerIndex,
      hints: [
        `Write $${cfg.p}x = ${cfg.q}y$ and solve for $\\frac{y}{x}$.`,
        `Or pick $x = 100$: $${cfg.p}\\%$ of $100$ is $${cfg.p}$. Find $y$ such that $${cfg.q}\\%$ of $y$ is $${cfg.p}$.`,
      ],
      solution: `From $\\frac{${cfg.p}}{100}x = \\frac{${cfg.q}}{100}y$, we get $y = \\frac{${cfg.p}}{${cfg.q}}x = ${cfg.ans / 100}x$. Thus $y$ is $${cfg.ans}\\%$ of $x$.`,
      takeaway: 'Check direction carefully: "$y$ is what percent of $x$?" means compute $\\frac{y}{x} \\times 100\\%$.',
    };
  },

  alg_ratio_transfer(rng) {
    // Initial ratio r1:1, net shift +k to first and -k to second -> new ratio r2:1
    // (r1*y + k) / (y - k) = r2 => r1*y + k = r2*y - r2*k => (r2 - r1)y = (r2 + 1)k
    const configs = [
      { r1: 3, r2: 4, leave: 2, arrive: 5, k: 3, y: 15 },
      { r1: 2, r2: 3, leave: 4, arrive: 7, k: 3, y: 12 },
      { r1: 3, r2: 5, leave: 2, arrive: 6, k: 4, y: 12 },
      { r1: 2, r2: 4, leave: 3, arrive: 7, k: 4, y: 10 },
      { r1: 4, r2: 5, leave: 1, arrive: 3, k: 2, y: 12 },
    ];
    const cfg = pick(rng, configs);
    const newA = cfg.r1 * cfg.y + cfg.k;
    const newB = cfg.y - cfg.k;
    const ans = newA - newB;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 8,
      ans - 4,
      ans + 4,
      ans + 8,
      cfg.r1 * cfg.y - cfg.y,
    ]);
    return {
      topic: 'algebra',
      difficulty: 'hard',
      title: 'Shifting Ratio Transfer',
      prompt: `In a garden, ladybugs rest on either sunny leaves or shady leaves. Initially, the ratio of ladybugs in the shade to ladybugs in the sun was $${cfg.r1}:1$. Then $${cfg.leave}$ shady ladybugs flew to the sun and $${cfg.arrive}$ sunny ladybugs flew to the shade. Now the ratio of shady to sunny ladybugs is $${cfg.r2}:1$. What is the difference between the number of shady and sunny ladybugs now?`,
      choices,
      answerIndex,
      hints: [
        `Let the initial counts be $${cfg.r1}y$ (shade) and $y$ (sun). What is the net change in each group?`,
        `Shade gains $${cfg.arrive} - ${cfg.leave} = +${cfg.k}$ while sun loses $${cfg.k}$. Solve $\\frac{${cfg.r1}y + ${cfg.k}}{y - ${cfg.k}} = ${cfg.r2}$.`,
      ],
      solution: `With $${cfg.r1}y$ in the shade and $y$ in the sun initially, the net change makes the new counts $${cfg.r1}y + ${cfg.k}$ and $y - ${cfg.k}$. Setting $\\frac{${cfg.r1}y + ${cfg.k}}{y - ${cfg.k}} = ${cfg.r2}$ gives $${cfg.r1}y + ${cfg.k} = ${cfg.r2}y - ${cfg.r2 * cfg.k} \\Rightarrow y = ${cfg.y}$. Now there are $${newA}$ shady and $${newB}$ sunny ladybugs, so the difference is $${newA} - ${newB} = ${ans}$.`,
      takeaway: 'Compute the net transfer first ($+${cfg.k} / -${cfg.k}$), then cross-multiply cleanly.',
    };
  },

  alg_coin_extremes(rng) {
    const N = pick(rng, [100, 250, 500, 1000, 2024, 2026]);
    const [c1Name, c1Val, c2Name, c2Val] = pick(rng, [
      ['pennies', 1, 'nickels', 5],
      ['pennies', 1, 'dimes', 10],
      ['nickels', 5, 'dimes', 10],
      ['nickels', 5, 'quarters', 25],
    ]);
    const swaps = N - 2;
    const diffPerSwap = c2Val - c1Val;
    const ans = swaps * diffPerSwap;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      (N - 1) * diffPerSwap,
      N * diffPerSwap,
      ans - diffPerSwap,
      ans - 2 * diffPerSwap,
    ]);
    return {
      topic: 'algebra',
      difficulty: 'easy',
      title: 'Max vs. Min Coin Value',
      prompt: `A jar holds $${N}$ coins made up entirely of ${c1Name} ($${c1Val}$-cent coins) and ${c2Name} ($${c2Val}$-cent coins), with at least one of each type. What is the difference, in cents, between the greatest possible and least possible total value of the coins?`,
      choices,
      answerIndex,
      hints: [
        `Max value has $${N - 1}$ ${c2Name} and $1$ of the smaller coin; min value flips those counts.`,
        `How many coins change type between the minimum and maximum? Multiply $${N - 2}$ swaps by $(${c2Val} - ${c1Val})$ cents!`,
      ],
      solution: `The maximum uses $${N - 1}$ ${c2Name} and $1$ smaller coin; the minimum uses $1$ of the larger coin and $${N - 1}$ ${c1Name}. Going from minimum to maximum replaces $${N - 2}$ ${c1Name} with ${c2Name}, adding $${diffPerSwap}$ cents each time. Thus the difference is $${swaps} \\times ${diffPerSwap} = ${ans}$ cents.`,
      takeaway: 'Fix the $1$ required coin of each type, then multiply the $(N-2)$ swappable coins by the coin difference!',
    };
  },
};
