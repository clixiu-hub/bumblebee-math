import {
  gcd,
  randInt,
  pick,
  buildNumericChoices,
  NAMES,
} from './helpers.js';

// Extra Grade 4 & Grade 5 authentic AMC 8 twin generators (from 2019 & 2020 AMC 8)
export const GENERATORS_GRADE45 = {
  arith_garden_harvest(rng) {
    const name = pick(rng, NAMES);
    const w = randInt(rng, 4, 8);
    const l = randInt(rng, 6, 10);
    const perSq = pick(rng, [3, 4, 5]);
    const yieldPerPlant = pick(rng, [8, 10, 12, 15]);
    const area = w * l;
    const plants = area * perSq;
    const ans = plants * yieldPerPlant;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      Math.round(ans / 2),
      ans * 2,
      (w + l) * 2 * perSq * yieldPerPlant,
      ans + yieldPerPlant * perSq * 4,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      grade: 4,
      title: 'Garden Berry Harvest',
      prompt: `${name} has a rectangular garden measuring $${w}$ feet by $${l}$ feet. ${name} plants $${perSq}$ berry bushes in every square foot, and each bush grows an average of $${yieldPerPlant}$ berries. How many berries can ${name} expect to harvest?`,
      choices,
      answerIndex,
      hints: [
        `First find the area of the garden: $${w} \\times ${l} = ${area}$ square feet.`,
        `Multiply the area by $${perSq}$ bushes per square foot, then by $${yieldPerPlant}$ berries per bush.`,
      ],
      solution: `The garden’s area is $${w} \\times ${l} = ${area}$ square feet. That holds $${area} \\times ${perSq} = ${plants}$ bushes, producing $${plants} \\times ${yieldPerPlant} = ${ans}$ berries in total.`,
      takeaway: 'Multiply step by step: Area $\\to$ Total Plants $\\to$ Total Harvest.',
    };
  },

  arith_sandwich_budget(rng) {
    const budget = pick(rng, [24, 28, 30, 32, 36]);
    const sandPrice = pick(rng, [3.5, 4.5, 5.5]);
    const drinkPrice = 1;
    const sandwiches = Math.floor(budget / sandPrice);
    const leftover = budget - sandwiches * sandPrice;
    const drinks = Math.floor(leftover / drinkPrice);
    const ans = sandwiches + drinks;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      grade: 4,
      title: 'Lunch Shop Budget',
      prompt: `Two friends walk into a sandwich shop with $\\$${budget}.00$. Sandwiches cost $\\$${sandPrice.toFixed(2)}$ each and juice boxes cost $\\$1.00$ each. They buy as many sandwiches as they can afford, then spend all remaining dollars on juice boxes. Counting both sandwiches and juice boxes, how many items do they buy in total?`,
      choices,
      answerIndex,
      hints: [
        `Find the largest whole number of $\\$${sandPrice.toFixed(2)}$ sandwiches that fit inside $\\$${budget}.00$.`,
        `Subtract the sandwich cost from $\\$${budget}$ to see how many $\\$1$ juice boxes they can buy, then add both counts!`,
      ],
      solution: `Buying $${sandwiches}$ sandwiches costs $${sandwiches} \\times \\$${sandPrice.toFixed(2)} = \\$${(sandwiches * sandPrice).toFixed(2)}$, leaving $\\$${leftover.toFixed(2)}$ (not enough for another sandwich). With the leftover money they can buy $${drinks}$ juice boxes, for a total of $${sandwiches} + ${drinks} = ${ans}$ items.`,
      takeaway: 'Keep track of what the final question asks: total ITEMS (sandwiches + drinks), not just sandwiches!',
    };
  },

  geo_three_rectangles(rng) {
    const s = randInt(rng, 3, 9);
    const longSide = 2 * s;
    const totalW = longSide + s; // 3s
    const totalH = longSide;     // 2s
    const ans = totalW * totalH; // 6s^2
    const { choices, answerIndex } = buildNumericChoices(ans, [
      3 * s * s,
      4 * s * s,
      5 * s * s,
      ans + s * s,
      ans - s * s,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'easy',
      grade: 4,
      title: 'Three Identical Rectangles',
      prompt: `Three identical rectangles are placed together to form a large rectangle $ABCD$, as shown below. If the shorter side of each small rectangle is $${s}$ feet, what is the area of rectangle $ABCD$ in square feet?`,
      diagram: { type: 'three-rectangles', shortSide: s },
      choices,
      answerIndex,
      hints: [
        `Look at the two stacked horizontal rectangles on the left: two short sides equal ONE long side, so each long side is $2 \\times ${s} = ${longSide}$ feet!`,
        `Now multiply the large rectangle’s dimensions ($${totalW}$ by $${totalH}$), OR find one small rectangle’s area ($${s} \\times ${longSide}$) and multiply by $3$!`,
      ],
      solution: `Since two short sides match one long side, each small rectangle has long side $2 \\times ${s} = ${longSide}$ feet and area $${s} \\times ${longSide} = ${s * longSide}\\text{ ft}^2$. Three identical rectangles give total area $3 \\times ${s * longSide} = ${ans}\\text{ ft}^2$.`,
      takeaway: 'Compare matching edges in tiled-rectangle diagrams to discover the unknown side length right away!',
    };
  },

  arith_order_fractions(rng) {
    // Compare (d+k)/d for three denominators d1 < d2 < d3 -> since each = 1 + k/d,
    // larger denominator means SMALLER fraction!
    const k = pick(rng, [3, 4, 5]);
    const base = pick(rng, [7, 9, 11, 13]);
    const d1 = base;
    const d2 = base + 2;
    const d3 = base + 4;
    const f1 = `\\dfrac{${d1 + k}}{${d1}}`;
    const f2 = `\\dfrac{${d2 + k}}{${d2}}`;
    const f3 = `\\dfrac{${d3 + k}}{${d3}}`;
    // Correct ascending order: f3 < f2 < f1
    const allOrders = [
      `$${f1} < ${f2} < ${f3}$`,
      `$${f1} < ${f3} < ${f2}$`,
      `$${f2} < ${f3} < ${f1}$`,
      `$${f3} < ${f1} < ${f2}$`,
      `$${f3} < ${f2} < ${f1}$`,
    ];
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      grade: 5,
      title: 'Ordering Improper Fractions',
      prompt: `Which of the following lists the fractions $${f1}$, $${f3}$, and $${f2}$ in order from **least to greatest**?`,
      choices: allOrders,
      answerIndex: 4,
      hints: [
        'Subtract $1$ from each fraction so they all have the EXACT same numerator!',
        `Comparing $\\frac{${k}}{${d1}}$, $\\frac{${k}}{${d2}}$, and $\\frac{${k}}{${d3}}$: when numerators match, a BIGGER denominator makes a SMALLER fraction!`,
      ],
      solution: `Rewrite each fraction as $1$ plus a remainder: $${f1} = 1 + \\frac{${k}}{${d1}}$, $${f2} = 1 + \\frac{${k}}{${d2}}$, and $${f3} = 1 + \\frac{${k}}{${d3}}$. Since the numerators are all $${k}$, the larger the denominator, the smaller the fraction: $\\frac{${k}}{${d3}} < \\frac{${k}}{${d2}} < \\frac{${k}}{${d1}}$. Thus $${f3} < ${f2} < ${f1}$.`,
      takeaway: 'Subtract $1$ from improper fractions when numerator minus denominator is constant!',
    };
  },

  arith_min_test_score(rng) {
    const name = pick(rng, NAMES);
    const targetAvg = randInt(rng, 80, 88);
    const s1 = targetAvg - randInt(rng, 2, 8);
    const s2 = targetAvg + randInt(rng, 4, 12);
    const s3 = targetAvg + randInt(rng, 1, 7);
    const totalNeed = 5 * targetAvg;
    const minScore = totalNeed - (s1 + s2 + s3 + 100);
    const { choices, answerIndex } = buildNumericChoices(minScore, [
      minScore - 4,
      minScore + 4,
      minScore + 10,
      minScore + 16,
    ]);
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      grade: 5,
      title: 'Lowest Possible Test Score',
      prompt: `${name} takes $5$ math quizzes, each worth a maximum of $100$ points. ${name}’s scores on the first three quizzes are $${s1}$, $${s2}$, and $${s3}$. To earn an average of $${targetAvg}$ across all $5$ quizzes, what is the **lowest** score ${name} could earn on one of the last two quizzes?`,
      choices,
      answerIndex,
      hints: [
        `An average of $${targetAvg}$ over $5$ quizzes requires a total of $5 \\times ${targetAvg} = ${totalNeed}$ points.`,
        'To make one remaining quiz score as LOW as possible, make the other remaining quiz score as HIGH as possible ($100$)!',
      ],
      solution: `All $5$ quizzes must total $5 \\times ${targetAvg} = ${totalNeed}$ points. To minimize one of the final two scores, maximize the other at $100$. The four known scores total $${s1} + ${s2} + ${s3} + 100 = ${s1 + s2 + s3 + 100}$, leaving $${totalNeed} - ${s1 + s2 + s3 + 100} = ${minScore}$ as the lowest possible fifth score.`,
      takeaway: 'To minimize one number in a fixed sum, push all other free numbers to their maximum!',
    };
  },

  arith_successive_percent(rng) {
    const configs = [
      { p1: 20, p2: 10, p3: 25, ans: 54 },
      { p1: 20, p2: 25, p3: 10, ans: 54 },
      { p1: 10, p2: 20, p3: 25, ans: 54 },
      { p1: 25, p2: 20, p3: 20, ans: 48 },
      { p1: 20, p2: 25, p3: 25, ans: 45 },
      { p1: 10, p2: 50, p3: 20, ans: 36 },
      { p1: 20, p2: 50, p3: 25, ans: 30 },
    ];
    const cfg = pick(rng, configs);
    const after1 = 100 - cfg.p1;
    const after2 = (after1 * (100 - cfg.p2)) / 100;
    const { choices, answerIndex } = buildNumericChoices(
      cfg.ans,
      [100 - cfg.p1 - cfg.p2 - cfg.p3, cfg.ans - 6, cfg.ans + 6, cfg.ans + 10],
      (v) => `$${v}\\%$`
    );
    return {
      topic: 'arithmetic',
      difficulty: 'easy',
      grade: 5,
      title: 'Sharing Marbles Step by Step',
      prompt: `Clara starts with a bag of stickers. She gives $${cfg.p1}\\%$ of them to her best friend. Next, she gives $${cfg.p2}\\%$ of **what is left** to her cousin. Finally, she gives $${cfg.p3}\\%$ of **what is now left** to her little brother. What percent of her original stickers does Clara have left?`,
      choices,
      answerIndex,
      hints: [
        'Pretend Clara starts with $100$ stickers so every step uses easy whole numbers!',
        `After giving away $${cfg.p1}\\%$, she keeps $${after1}$. Then take $${cfg.p2}\\%$ off $${after1}$ (leaving $${after2}$), and finally take $${cfg.p3}\\%$ off $${after2}$!`,
      ],
      solution: `Start with $100$ stickers:\n• After giving away $${cfg.p1}\\%$: $100 - ${cfg.p1} = ${after1}$ left.\n• After giving away $${cfg.p2}\\%$ of $${after1}$: $${after1} \\times ${((100 - cfg.p2) / 100).toFixed(2)} = ${after2}$ left.\n• After giving away $${cfg.p3}\\%$ of $${after2}$: $${after2} \\times ${((100 - cfg.p3) / 100).toFixed(2)} = ${cfg.ans}$ left.\nSo Clara keeps $${cfg.ans}\\%$ of her original stickers.`,
      takeaway: 'Never just add percentages taken sequentially—pretend you start with $100$ and multiply step by step!',
    };
  },

  cp_venn_only_one(rng) {
    const total = randInt(rng, 70, 110);
    const both = randInt(rng, 18, 35);
    const onlyA = randInt(rng, 22, 42);
    const onlyB = total - both - onlyA;
    const aTotal = onlyA + both;
    const bTotal = onlyB + both;
    const { choices, answerIndex } = buildNumericChoices(onlyA, [
      both,
      onlyB,
      onlyA - 6,
      onlyA + 6,
      aTotal,
    ]);
    return {
      topic: 'counting',
      difficulty: 'easy',
      grade: 5,
      title: 'Two-Circle Venn Diagram',
      prompt: `There are $${total}$ students in the fifth grade at Maple Elementary. Every student joins the Art Club, the Robotics Club, or both. There are $${aTotal}$ students in Art Club and $${bTotal}$ students in Robotics Club. How many students are in **only** the Art Club (and not Robotics)?`,
      choices,
      answerIndex,
      hints: [
        `Add $${aTotal} + ${bTotal} = ${aTotal + bTotal}$. Why is this larger than $${total}$? Because students in BOTH clubs were counted twice!`,
        `Subtract $${total}$ to find how many are in BOTH clubs ($${both}$), then subtract that from Art Club ($${aTotal}$)!`,
      ],
      solution: `The number of students in both clubs is $${aTotal} + ${bTotal} - ${total} = ${both}$. Subtracting the overlap from the Art Club gives $${aTotal} - ${both} = ${onlyA}$ students who take only Art Club.`,
      takeaway: 'In a two-circle Venn diagram: $\\text{Both} = |A| + |B| - |\\text{Total}|$, and $\\text{Only } A = |A| - \\text{Both}$.',
    };
  },

  nt_two_digit_palindromes(rng) {
    // Sum of 3 distinct 2-digit palindromes is always a multiple of 11.
    // Ask for smallest (110 -> sum 2) OR largest (99+88+77 = 264 -> sum 12) OR least 3-digit palindrome (121 -> sum 4)
    const mode = pick(rng, ['least_non_pal', 'greatest_sum', 'least_pal']);
    if (mode === 'greatest_sum') {
      // 99 + 88 + 77 = 264 -> digit sum 12
      const ans = 12;
      const { choices, answerIndex } = buildNumericChoices(ans, [9, 10, 11, 13, 14]);
      return {
        topic: 'number-theory',
        difficulty: 'medium',
        grade: 5,
        title: 'Largest Sum of Three 2-Digit Palindromes',
        prompt: 'A *palindrome* reads the same forward and backward (like $44$ or $131$). Let $N$ be the **greatest** integer that is the sum of three **distinct** two-digit palindromes. What is the sum of the digits of $N$?',
        choices,
        answerIndex,
        hints: [
          'What are the three largest two-digit palindromes?',
          'Add $99 + 88 + 77$, then sum the digits of that result!',
        ],
        solution: 'The three largest distinct two-digit palindromes are $99, 88,$ and $77$. Their sum is $N = 99 + 88 + 77 = 264$, whose digits add up to $2 + 6 + 4 = 12$.',
        takeaway: 'Two-digit palindromes are simply the multiples of $11$: $11, 22, 33, \\dots, 99$.',
      };
    }
    if (mode === 'least_pal') {
      // Least 3-digit palindrome that is sum of 3 distinct 2-digit palindromes: 111 is not div by 11; 121 = 11+22+88! Digit sum = 4.
      const ans = 4;
      const { choices, answerIndex } = buildNumericChoices(ans, [2, 3, 5, 6]);
      return {
        topic: 'number-theory',
        difficulty: 'medium',
        grade: 5,
        title: 'Smallest 3-Digit Palindrome Sum',
        prompt: 'A *palindrome* reads the same forward and backward. Let $N$ be the **least three-digit palindrome** that can be written as the sum of three distinct two-digit palindromes. What is the sum of the digits of $N$?',
        choices,
        answerIndex,
        hints: [
          'Every two-digit palindrome is a multiple of $11$, so $N$ must also be a multiple of $11$!',
          'Check three-digit multiples of $11$: $110$ (not a palindrome), $121$ (is a palindrome! Can $121 = 11 + 22 + 88$?).',
        ],
        solution: 'Every two-digit palindrome ($11, 22, \\dots, 99$) is a multiple of $11$, so $N$ must be a multiple of $11$. The smallest three-digit multiple of $11$ is $110$ (not a palindrome); the next is $121 = 11 + 22 + 88$, which IS a palindrome! Its digit sum is $1 + 2 + 1 = 4$.',
        takeaway: 'Adding multiples of $11$ always produces another multiple of $11$!',
      };
    }
    // Least 3-digit non-palindrome sum of 3 distinct 2-digit palindromes > 120 -> 132 (digit sum 6)
    const ans = 6;
    const { choices, answerIndex } = buildNumericChoices(ans, [3, 4, 5, 7]);
    return {
      topic: 'number-theory',
      difficulty: 'medium',
      grade: 5,
      title: 'Multiples of 11 & Palindromes',
      prompt: 'Let $N$ be the **least integer greater than $120$** that is **not** a palindrome, yet equals the sum of three distinct two-digit palindromes. What is the sum of the digits of $N$?',
      choices,
      answerIndex,
      hints: [
        'Every two-digit palindrome is a multiple of $11$, so $N$ must be a multiple of $11$ greater than $120$.',
        'Check $121$ (palindrome—skip!), then $132$ ($11 + 33 + 88$).',
      ],
      solution: 'Since every two-digit palindrome is divisible by $11$, $N$ must be a multiple of $11$ above $120$. The first is $121$ (a palindrome), so the next is $N = 132 = 11 + 33 + 88$. Its digit sum is $1 + 3 + 2 = 6$.',
      takeaway: 'Spotting a hidden common factor ($11$) narrows down possibilities immediately.',
    };
  },

  logic_calendar_coupons(rng) {
    // Redeem 6 coupons every step days (gcd(step, 7) === 1), avoiding closedDay
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const step = pick(rng, [9, 10, 11, 12]);
    const closedIdx = randInt(rng, 0, 6);
    const shift = step % 7;
    // The 6 visited offsets from start (0..5)*shift mod 7 miss exactly (6*shift mod 7)!
    const missedOffset = (6 * shift) % 7;
    // We need (start + missedOffset) % 7 === closedIdx
    const startIdx = (closedIdx - missedOffset + 7) % 7;
    const choices = [0, 1, 2, 3, 4].map((offset) => days[(startIdx + offset - 2 + 7) % 7]);
    // Keep 5 consecutive weekdays in calendar order centered or including startIdx
    const orderedIdx = [];
    for (let i = 0; i < 5; i++) {
      orderedIdx.push((startIdx - 2 + i + 7) % 7);
    }
    // Sort weekday choices cleanly as Mon..Fri or rotate so startIdx is at a natural spot
    const finalChoices = orderedIdx.map((i) => days[i]);
    const answerIndex = orderedIdx.indexOf(startIdx);
    return {
      topic: 'logic',
      difficulty: 'medium',
      grade: 5,
      title: 'Ice Cream Coupon Calendar',
      prompt: `Nora has $6$ coupons for free ice cream cones. She plans to use one coupon every **$${step}$ days** until all $6$ are used. The shop is closed on **${days[closedIdx]}s**, and luckily none of her $6$ circled dates lands on a ${days[closedIdx]}. On what day of the week did Nora use her **first** coupon?`,
      choices: finalChoices,
      answerIndex,
      hints: [
        `Since a week has $7$ days, jumping forward $${step}$ days moves the weekday forward by $${shift}$ days each time!`,
        `Starting from day $0$, $6$ jumps hit $6$ of the $7$ weekdays and skip ONLY the $7$th jump ($6 \\times ${shift} \\equiv ${missedOffset} \\pmod{7}$ days after her first coupon)!`,
      ],
      solution: `Each $${step}$-day jump advances the weekday by $${step} \\equiv ${shift} \\pmod{7}$ days. Across $6$ coupons, Nora visits $6$ distinct weekdays and skips only the weekday $${missedOffset}$ days after her start day. Since that skipped day is ${days[closedIdx]}, counting back $${missedOffset}$ days gives **${days[startIdx]}**.`,
      takeaway: 'On calendar problems, replace day counts by their remainder modulo $7$!',
    };
  },
};
