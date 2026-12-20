// Authentic past AMC 8 exam problems (2020, 2022, 2023, 2024 AMC 8)
// Organized across 6 official AMC 8 topics and 3 difficulty tiers:
//   easy   -> AMC 8 #1–10  (Warm-Up)
//   medium -> AMC 8 #11–18 (Core)
//   hard   -> AMC 8 #19–25 (Challenge)
// Every problem is linked via `skillId` to a matching parameterized generator
// in `similarGenerator.js` so students can always practice unlimited twins.

import { getGradeForSkill } from './gradeMap.js';

const RAW_PAST_PROBLEMS = [
  // =========================================================================
  // 1. ARITHMETIC & WORD PROBLEMS (10 problems: 5 Easy, 3 Medium, 2 Hard)
  // =========================================================================
  {
    id: 'amc8-2023-01',
    source: 'past',
    examLabel: '2023 AMC 8 · #1',
    year: 2023,
    problemNumber: 1,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_order_ops',
    title: 'Order of Operations Warm-Up',
    prompt: 'What is the value of the following expression?\n$$(8 \\times 4 + 2) - (8 + 4 \\times 2)$$',
    choices: ['$0$', '$6$', '$10$', '$18$', '$24$'],
    answerIndex: 3,
    hints: [
      'Remember order of operations: multiply before you add inside each set of parentheses.',
      'Evaluate $(8 \\times 4 + 2)$ and $(8 + 4 \\times 2)$ separately, then subtract.',
    ],
    solution:
      'Inside the first parentheses, $8 \\times 4 + 2 = 32 + 2 = 34$. Inside the second parentheses, $8 + 4 \\times 2 = 8 + 8 = 16$. Subtracting gives $34 - 16 = 18$.',
    takeaway: 'Always handle multiplication before addition inside parentheses before combining groups.',
  },
  {
    id: 'amc8-2024-02',
    source: 'past',
    examLabel: '2024 AMC 8 · #2',
    year: 2024,
    problemNumber: 2,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_fraction_decimal',
    title: 'Fractions to Decimals',
    prompt:
      'What is the value of this expression in decimal form?\n$$\\frac{44}{11} + \\frac{110}{44} + \\frac{44}{1100}$$',
    choices: ['$6.4$', '$6.504$', '$6.54$', '$6.9$', '$6.94$'],
    answerIndex: 2,
    hints: [
      'Divide both numerator and denominator of every fraction by $11$ first.',
      'You get $4 + \\frac{10}{4} + \\frac{4}{100}$. Convert each piece to a decimal.',
    ],
    solution:
      'Cancel a common factor of $11$ from each fraction: $\\frac{44}{11} = 4$, $\\frac{110}{44} = \\frac{10}{4} = 2.5$, and $\\frac{44}{1100} = \\frac{4}{100} = 0.04$. Adding them gives $4 + 2.5 + 0.04 = 6.54$.',
    takeaway: 'Look for a shared factor to cancel before converting fractions into decimals.',
  },
  {
    id: 'amc8-2020-01',
    source: 'past',
    examLabel: '2020 AMC 8 · #1',
    year: 2020,
    problemNumber: 1,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_chained_ratio',
    title: 'Lemonade Recipe Ratios',
    prompt:
      'Luka is making lemonade to sell at a school fundraiser. His recipe requires $4$ times as much water as sugar and twice as much sugar as lemon juice. He uses $3$ cups of lemon juice. How many cups of water does he need?',
    choices: ['$6$', '$8$', '$12$', '$18$', '$24$'],
    answerIndex: 4,
    hints: [
      'Start from the ingredient whose amount you already know: $3$ cups of lemon juice.',
      'First find cups of sugar ($2 \\times 3$), then multiply by $4$ to get cups of water.',
    ],
    solution:
      'Since Luka uses twice as much sugar as lemon juice, he needs $2 \\times 3 = 6$ cups of sugar. Since he uses $4$ times as much water as sugar, he needs $4 \\times 6 = 24$ cups of water.',
    takeaway: 'Chain ratios step by step from the known quantity to the target quantity.',
  },
  {
    id: 'amc8-2020-02',
    source: 'past',
    examLabel: '2020 AMC 8 · #2',
    year: 2020,
    problemNumber: 2,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_equal_split',
    title: 'Splitting Yardwork Earnings',
    prompt:
      'Four friends do yardwork for their neighbors over the weekend, earning $\\$15$, $\\$20$, $\\$25$, and $\\$40$ respectively. They decide to split their earnings equally among themselves. How many dollars in total will the friend who earned $\\$40$ give to the others?',
    choices: ['$\\$5$', '$\\$10$', '$\\$15$', '$\\$20$', '$\\$25$'],
    answerIndex: 2,
    hints: [
      'Find the total amount of money earned by all four friends and divide by $4$.',
      'The equal share is $\\$25$. How much extra above $\\$25$ does the $\\$40$ earner have?',
    ],
    solution:
      'The total earned is $15 + 20 + 25 + 40 = 100$ dollars, so each friend’s equal share is $\\frac{100}{4} = 25$ dollars. The friend who earned $\\$40$ gives away $40 - 25 = 15$ dollars.',
    takeaway: 'To split unevenly earned totals equally, compare each person’s amount with the average.',
  },
  {
    id: 'amc8-2020-05',
    source: 'past',
    examLabel: '2020 AMC 8 · #5',
    year: 2020,
    problemNumber: 5,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_fraction_percent',
    title: 'Pineapple Juice Pitcher',
    prompt:
      'Three fourths of a pitcher is filled with pineapple juice. The pitcher is emptied by pouring an equal amount of juice into each of $5$ cups. What percent of the total capacity of the pitcher did each cup receive?',
    choices: ['$5\\%$', '$10\\%$', '$15\\%$', '$20\\%$', '$25\\%$'],
    answerIndex: 2,
    hints: [
      'Each cup gets $\\frac{1}{5}$ of the $\\frac{3}{4}$ full pitcher.',
      'Multiply $\\frac{3}{4} \\times \\frac{1}{5} = \\frac{3}{20}$ and convert to a percent.',
    ],
    solution:
      'Dividing $\\frac{3}{4}$ of the pitcher equally among $5$ cups gives $\\frac{3}{4} \\div 5 = \\frac{3}{20}$ of the pitcher per cup. Since $\\frac{3}{20} = \\frac{15}{100}$, each cup receives $15\\%$.',
    takeaway: 'Converting fractions with denominators like $20$ or $25$ to $100$ makes percentages instant.',
  },
  {
    id: 'amc8-2023-05',
    source: 'past',
    examLabel: '2023 AMC 8 · #5',
    year: 2023,
    problemNumber: 5,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_proportion_sample',
    title: 'Trout in the Lake',
    prompt:
      'A lake contains $250$ trout, along with a variety of other fish. When a marine biologist catches and releases a sample of $180$ fish from the lake, $30$ are identified as trout. Assume that the ratio of trout to the total number of fish is the same in both the sample and the lake. How many fish are there in the lake?',
    choices: ['$1250$', '$1500$', '$1750$', '$1800$', '$2000$'],
    answerIndex: 1,
    hints: [
      'Simplify the fraction of trout in the sample: $\\frac{30}{180}$.',
      'Since $\\frac{1}{6}$ of the fish are trout, the total number of fish is $6$ times the number of trout.',
    ],
    solution:
      'In the sample, $\\frac{30}{180} = \\frac{1}{6}$ of the fish are trout. Assuming the same proportion in the lake, the total fish population is $6 \\times 250 = 1500$.',
    takeaway: 'Always reduce a sample ratio to lowest terms before scaling up.',
  },
  {
    id: 'amc8-2022-07',
    source: 'past',
    examLabel: '2022 AMC 8 · #7',
    year: 2022,
    problemNumber: 7,
    topic: 'arithmetic',
    difficulty: 'medium',
    skillId: 'arith_unit_rate',
    title: '1990s Song Download',
    prompt:
      'When the World Wide Web first became popular in the 1990s, download speeds reached a maximum of about $56$ kilobits per second. Using that speed, how many minutes would it take to download a $4.2$-megabyte song? (Note that there are $8000$ kilobits in a megabyte.)',
    choices: ['$0.6$', '$10$', '$1800$', '$7200$', '$36000$'],
    answerIndex: 1,
    hints: [
      'First convert $4.2$ megabytes into kilobits by multiplying by $8000$, then divide by $56$ to get seconds.',
      'Cancel $7 \\times 8 = 56$ from $42 \\times 800$ before multiplying, and don’t forget to convert seconds to minutes!',
    ],
    solution:
      'The file size is $4.2 \\times 8000 = 42 \\times 800$ kilobits. Dividing by $56 = 7 \\times 8$ gives $\\frac{42 \\times 800}{7 \\times 8} = 6 \\times 100 = 600$ seconds. Dividing by $60$ seconds per minute gives $10$ minutes.',
    takeaway: 'Cancel common factors before multiplying big numbers, and always check the requested units (seconds vs. minutes).',
  },
  {
    id: 'amc8-2022-08',
    source: 'past',
    examLabel: '2022 AMC 8 · #8',
    year: 2022,
    problemNumber: 8,
    topic: 'arithmetic',
    difficulty: 'medium',
    skillId: 'arith_telescoping_prod',
    title: 'Telescoping Fraction Product',
    prompt:
      'What is the value of the following product?\n$$\\frac{1}{3} \\cdot \\frac{2}{4} \\cdot \\frac{3}{5} \\cdots \\frac{18}{20} \\cdot \\frac{19}{21} \\cdot \\frac{20}{22}$$',
    choices: [
      '$\\dfrac{1}{462}$',
      '$\\dfrac{1}{231}$',
      '$\\dfrac{1}{132}$',
      '$\\dfrac{2}{213}$',
      '$\\dfrac{1}{22}$',
    ],
    answerIndex: 1,
    hints: [
      'Write out the first 4 fractions and last 3 fractions and cross out numbers that appear both on top and on the bottom.',
      'Every integer from $3$ to $20$ cancels, leaving $\\frac{1 \\cdot 2}{21 \\cdot 22}$.',
    ],
    solution:
      'Every number from $3$ through $20$ appears once in a numerator and once in a denominator, so they all cancel out. Only $1 \\cdot 2$ remains in the numerator and $21 \\cdot 22$ remains in the denominator: $\\frac{1 \\cdot 2}{21 \\cdot 22} = \\frac{1}{21 \\cdot 11} = \\frac{1}{231}$.',
    takeaway: 'In a long product of patterned fractions, look for telescoping cancellation rather than multiplying.',
  },
  {
    id: 'amc8-2022-09',
    source: 'past',
    examLabel: '2022 AMC 8 · #9',
    year: 2022,
    problemNumber: 9,
    topic: 'arithmetic',
    difficulty: 'medium',
    skillId: 'arith_halving_cooling',
    title: 'Cooling Boiling Water',
    prompt:
      'A cup of boiling water ($212^\\circ\\text{F}$) is placed to cool in a room whose temperature remains constant at $68^\\circ\\text{F}$. Suppose the difference between the water temperature and the room temperature is halved every $5$ minutes. What is the water temperature, in degrees Fahrenheit, after $15$ minutes?',
    choices: ['$77$', '$86$', '$92$', '$98$', '$104$'],
    answerIndex: 1,
    hints: [
      'Track the temperature difference $(T - 68)$ rather than the water temperature directly.',
      'Initially the difference is $212 - 68 = 144^\\circ\\text{F}$. In $15$ minutes, it halves $3$ times.',
    ],
    solution:
      'Initially, the water is $212 - 68 = 144^\\circ\\text{F}$ warmer than the room. In $15$ minutes there are $3$ five-minute intervals, so the difference halves $3$ times: $144 \\to 72 \\to 36 \\to 18$. Adding back the room temperature gives $68 + 18 = 86^\\circ\\text{F}$.',
    takeaway: 'When a quantity approaches a baseline by halving the gap, halve the difference and add the baseline back at the end.',
  },
  {
    id: 'amc8-2022-21',
    source: 'past',
    examLabel: '2022 AMC 8 · #21',
    year: 2022,
    problemNumber: 21,
    topic: 'arithmetic',
    difficulty: 'hard',
    skillId: 'arith_simpsons_paradox',
    title: 'Basketball Shooting Percentages',
    prompt:
      'Steph scored $15$ baskets out of $20$ attempts in the first half of a game, and $10$ baskets out of $10$ attempts in the second half. Candace took $12$ attempts in the first half and $18$ attempts in the second. In each half, Steph scored a higher percentage of baskets than Candace. Surprisingly, they ended with the same overall percentage of baskets scored. How many more baskets did Candace score in the second half than in the first?',
    choices: ['$7$', '$8$', '$9$', '$10$', '$11$'],
    answerIndex: 2,
    hints: [
      'Both players took $30$ total attempts, and they ended with the same overall percentage, so Candace also made $15 + 10 = 25$ total baskets.',
      'In half 1, Candace made strictly less than $\\frac{15}{20} = \\frac{3}{4}$ of $12$ (so at most $8$). In half 2, strictly less than $100\\%$ of $18$ (so at most $17$).',
    ],
    solution:
      'Steph made $15 + 10 = 25$ out of $20 + 10 = 30$ attempts. Candace also took $12 + 18 = 30$ attempts with the same overall percentage, so she made $25$ baskets total. Let $f$ and $s$ be her first- and second-half baskets ($f + s = 25$). Since $\\frac{f}{12} < \\frac{15}{20} = \\frac{3}{4}$, we get $f < 9 \\Rightarrow f \\le 8$. Since $\\frac{s}{18} < \\frac{10}{10} = 1$, we get $s \\le 17$. Because $8 + 17 = 25$, the only solution is $f = 8$ and $s = 17$, giving $s - f = 9$.',
    takeaway: 'Tight upper bounds whose sum equals the required total squeeze inequalities into a single exact solution!',
  },
  {
    id: 'amc8-2024-10',
    source: 'past',
    examLabel: '2024 AMC 8 · #10',
    year: 2024,
    problemNumber: 10,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_linear_growth',
    title: 'Mauna Loa CO₂ Trend',
    prompt:
      'In January $1980$ the Mauna Loa Observatory recorded carbon dioxide ($\\text{CO}_2$) levels of $338\\text{ ppm}$. Over the years the average $\\text{CO}_2$ reading has increased by about $1.515\\text{ ppm}$ each year. What is the expected $\\text{CO}_2$ level in ppm in January $2030$? Round your answer to the nearest integer.',
    choices: ['$399$', '$414$', '$420$', '$444$', '$459$'],
    answerIndex: 1,
    hints: [
      'Count how many years pass from January $1980$ to January $2030$.',
      'Multiply $50 \\times 1.515 = 75.75$ and add it to $338$.',
    ],
    solution:
      'From $1980$ to $2030$ is $50$ years. The total increase is $50 \\times 1.515 = 75.75\\text{ ppm}$. Adding to the starting level gives $338 + 75.75 = 413.75$, which rounds to $414$.',
    takeaway: 'Multiply $50 \\times x$ cleanly by taking half of $100 \\times x$.',
  },

  // =========================================================================
  // 2. NUMBER THEORY (10 problems: 3 Easy, 4 Medium, 3 Hard)
  // =========================================================================
  {
    id: 'amc8-2024-01',
    source: 'past',
    examLabel: '2024 AMC 8 · #1',
    year: 2024,
    problemNumber: 1,
    topic: 'number-theory',
    difficulty: 'easy',
    skillId: 'nt_units_subtraction',
    title: 'Ones Digit of Repdigit Subtraction',
    prompt:
      'What is the ones digit of\n$$222{,}222 - 22{,}222 - 2{,}222 - 222 - 22 - 2\\,?$$',
    choices: ['$0$', '$2$', '$4$', '$6$', '$8$'],
    answerIndex: 1,
    hints: [
      'Only the ones digits affect the ones digit of the final answer!',
      'There is one $+2$ and five $-2$s: compute $2 - 5 \\times 2 = 2 - 10$ modulo $10$.',
    ],
    solution:
      'Only the ones digits affect the final ones digit. We start with ones digit $2$ and subtract five numbers that each end in $2$: $2 - (2 + 2 + 2 + 2 + 2) = 2 - 10$. Borrowing from the tens place gives ones digit $12 - 10 = 2$.',
    takeaway: 'For ones-digit questions, ignore every place value except the units digit.',
  },
  {
    id: 'amc8-2024-04',
    source: 'past',
    examLabel: '2024 AMC 8 · #4',
    year: 2024,
    problemNumber: 4,
    topic: 'number-theory',
    difficulty: 'easy',
    skillId: 'nt_missing_square_sum',
    title: 'Missing Number Square Sum',
    prompt:
      'When Yunji added all the integers from $1$ to $9$, she mistakenly left out a number. Her incorrect sum turned out to be a square number. Which number did Yunji leave out?',
    choices: ['$5$', '$6$', '$7$', '$8$', '$9$'],
    answerIndex: 4,
    hints: [
      'First compute the true sum $1 + 2 + \\cdots + 9$.',
      'Since she left out one number between $1$ and $9$, her sum must lie between $45 - 9 = 36$ and $45 - 1 = 44$.',
    ],
    solution:
      'The sum of $1$ through $9$ is $\\frac{9 \\times 10}{2} = 45$. Removing one number from $1$ to $9$ leaves a sum between $36$ and $44$. The only perfect square in that range is $36 = 6^2$, so Yunji left out $45 - 36 = 9$.',
    takeaway: 'Bound the possible values first—often only one perfect square fits inside the window.',
  },
  {
    id: 'amc8-2022-03',
    source: 'past',
    examLabel: '2022 AMC 8 · #3',
    year: 2022,
    problemNumber: 3,
    topic: 'number-theory',
    difficulty: 'easy',
    skillId: 'nt_ordered_triple_product',
    title: 'Three Factors Multiplying to 100',
    prompt:
      'When three positive integers $a$, $b$, and $c$ are multiplied together, their product is $100$. Suppose $a < b < c$. In how many ways can the numbers be chosen?',
    choices: ['$0$', '$1$', '$2$', '$3$', '$4$'],
    answerIndex: 4,
    hints: [
      'Since $a < b < c$ and $abc = 100$, the smallest factor $a$ must satisfy $a^3 < 100$, so $a \\le 4$.',
      'Test each divisor of $100$ that is at most $4$: $a = 1, 2,$ and $4$.',
    ],
    solution:
      'Because $a < b < c$, we have $a^3 < 100$, so $a$ can only be a divisor of $100$ with $a \\le 4$, namely $1, 2,$ or $4$.\n• If $a = 1$, $bc = 100$ with $1 < b < c$ gives $(2, 50), (4, 25), (5, 20)$ ($3$ ways).\n• If $a = 2$, $bc = 50$ with $2 < b < c$ gives $(5, 10)$ ($1$ way).\n• If $a = 4$, $bc = 25$ has no pair with $4 < b < c$.\nTotal: $3 + 1 = 4$ triples.',
    takeaway: 'Organize factor triples by the smallest number $a$ using the bound $a^3 < N$.',
  },
  {
    id: 'amc8-2020-12',
    source: 'past',
    examLabel: '2020 AMC 8 · #12',
    year: 2020,
    problemNumber: 12,
    topic: 'number-theory',
    difficulty: 'medium',
    skillId: 'nt_factorial_equation',
    title: 'Factorial Balancing Act',
    prompt:
      'For a positive integer $n$, the factorial notation $n!$ represents the product of the integers from $n$ to $1$. What value of $N$ satisfies the following equation?\n$$5! \\times 9! = 12 \\times N!$$',
    choices: ['$10$', '$11$', '$12$', '$13$', '$14$'],
    answerIndex: 0,
    hints: [
      'Evaluate $5! = 120$ and divide both sides by $12$ instead of multiplying out $9!$.',
      'You get $10 \\times 9! = N!$. What single factorial equals $10 \\times 9!$?',
    ],
    solution:
      'Since $5! = 5 \\times 4 \\times 3 \\times 2 \\times 1 = 120 = 12 \\times 10$, we can rewrite the equation as $12 \\times 10 \\times 9! = 12 \\times N!$. Canceling $12$ gives $N! = 10 \\times 9! = 10!$, so $N = 10$.',
    takeaway: 'Never multiply out large factorials—use $k \\cdot (k-1)! = k!$ and cancel!',
  },
  {
    id: 'amc8-2020-17',
    source: 'past',
    examLabel: '2020 AMC 8 · #17',
    year: 2020,
    problemNumber: 17,
    topic: 'number-theory',
    difficulty: 'medium',
    skillId: 'nt_divisors_of_divisors',
    title: 'Factors of 2020 with >3 Factors',
    prompt:
      'How many factors of $2020$ have more than $3$ factors? (As an example, $12$ has $6$ factors, namely $1, 2, 3, 4, 6,$ and $12$.)',
    choices: ['$6$', '$7$', '$8$', '$9$', '$10$'],
    answerIndex: 1,
    hints: [
      'First prime factorize $2020 = 2^2 \\times 5 \\times 101$ and find its total number of divisors: $(2+1)(1+1)(1+1) = 12$.',
      'Which numbers have $3$ or fewer factors? Only $1$, primes, and squares of primes!',
    ],
    solution:
      'Factor $2020 = 2^2 \\cdot 5^1 \\cdot 101^1$, which has $(2+1)(1+1)(1+1) = 12$ total positive factors. A number has $\\le 3$ factors only if it is $1$ ($1$ factor), a prime ($2$ factors), or the square of a prime ($3$ factors). Among the factors of $2020$, those are $1, 2, 5, 101,$ and $2^2 = 4$ ($5$ numbers). Thus $12 - 5 = 7$ factors have more than $3$ factors.',
    takeaway: 'Complementary counting with prime factorization turns divisor puzzles into quick subtraction.',
  },
  {
    id: 'amc8-2022-17',
    source: 'past',
    examLabel: '2022 AMC 8 · #17',
    year: 2022,
    problemNumber: 17,
    topic: 'number-theory',
    difficulty: 'medium',
    skillId: 'nt_double_factorial_units',
    title: 'Double Factorial Units Digit',
    prompt:
      'If $n$ is an even positive integer, the double factorial notation $n!!$ represents the product of all the even integers from $2$ to $n$ (for example, $8!! = 2 \\times 4 \\times 6 \\times 8$). What is the units digit of the sum?\n$$2!! + 4!! + 6!! + \\cdots + 2020!! + 2022!!$$',
    choices: ['$0$', '$2$', '$4$', '$6$', '$8$'],
    answerIndex: 1,
    hints: [
      'What happens to the units digit of $n!!$ as soon as $n \\ge 10$?',
      'Every term from $10!!$ onward contains a factor of $10$, so only $2!! + 4!! + 6!! + 8!!$ matters!',
    ],
    solution:
      'For every even $n \\ge 10$, the product $n!!$ includes the factor $10$, so its units digit is $0$. Therefore, we only sum the units digits of the first four terms: $2!! = 2$, $4!! = 8$, $6!! = 48$ (ends in $8$), and $8!! = 384$ (ends in $4$). Adding the units digits: $2 + 8 + 8 + 4 = 22$, which ends in $2$.',
    takeaway: 'Whenever a factorial-like sum asks for the units digit, almost every term ends in $0$!',
  },
  {
    id: 'amc8-2024-15',
    source: 'past',
    examLabel: '2024 AMC 8 · #15',
    year: 2024,
    problemNumber: 15,
    topic: 'number-theory',
    difficulty: 'medium',
    skillId: 'nt_cryptarithm_repeat',
    title: 'FLYFLY × 8 = BUGBUG',
    prompt:
      'Let the letters $F, L, Y, B, U, G$ represent distinct digits. Suppose $\\text{FLYFLY}$ is the greatest six-digit number that satisfies the equation\n$$8 \\cdot \\text{FLYFLY} = \\text{BUGBUG}.$$\nWhat is the value of $\\text{FLY} + \\text{BUG}$?',
    choices: ['$1089$', '$1098$', '$1107$', '$1116$', '$1125$'],
    answerIndex: 2,
    hints: [
      'Notice that $\\text{FLYFLY} = 1001 \\cdot \\text{FLY}$ and $\\text{BUGBUG} = 1001 \\cdot \\text{BUG}$.',
      'Divide both sides by $1001$ to get $8 \\cdot \\text{FLY} = \\text{BUG} < 1000$, so $\\text{FLY} \\le 124$. Check downward for all $6$ distinct digits!',
    ],
    solution:
      'Since $\\text{ABCABC} = 1001 \\cdot \\text{ABC}$, dividing by $1001$ simplifies the equation to $8 \\cdot \\text{FLY} = \\text{BUG}$. Because $\\text{BUG}$ is a $3$-digit number, $\\text{FLY} \\le \\lfloor 999/8 \\rfloor = 124$. Trying $\\text{FLY} = 124$ gives $\\text{BUG} = 992$ (repeats $9$ and $2$). Trying $\\text{FLY} = 123$ gives $\\text{BUG} = 984$, whose six digits $\\{1,2,3,9,8,4\\}$ are all distinct! Thus $\\text{FLY} + \\text{BUG} = 123 + 984 = 1107$.',
    takeaway: 'A repeated $3$-digit pattern $\\text{ABCABC}$ always factors cleanly as $1001 \\times \\text{ABC}$.',
  },
  {
    id: 'amc8-2020-19',
    source: 'past',
    examLabel: '2020 AMC 8 · #19',
    year: 2020,
    problemNumber: 19,
    topic: 'number-theory',
    difficulty: 'hard',
    skillId: 'nt_flippy_div15',
    title: 'Flippy Numbers Divisible by 15',
    prompt:
      'A number is called *flippy* if its digits alternate between two distinct digits. For example, $2020$ and $37373$ are flippy, but $3883$ and $123123$ are not. How many five-digit flippy numbers are divisible by $15$?',
    choices: ['$3$', '$4$', '$5$', '$6$', '$8$'],
    answerIndex: 1,
    hints: [
      'Write a five-digit flippy number as $ABABA$ with $A \\ne 0$ and $A \\ne B$. Divisible by $15$ means divisible by both $5$ and $3$.',
      'Divisibility by $5$ forces $A = 5$. Then check the digit sum $15 + 2B$ for divisibility by $3$.',
    ],
    solution:
      'A five-digit flippy number has form $ABABA$ ($A \\ne 0$, $A \\ne B$). To be divisible by $15$, it must be divisible by $5$ and $3$. Divisibility by $5$ requires the last digit $A$ to be $0$ or $5$; since $A \\ne 0$, we must have $A = 5$, giving $5B5B5$. Its digit sum is $15 + 2B$, which is divisible by $3$ exactly when $B$ is a multiple of $3$: $B \\in \\{0, 3, 6, 9\\}$ (none equals $5$). That gives $4$ numbers.',
    takeaway: 'Split divisibility by $15$ into two easy tests: last digit ($\\div 5$) and digit sum ($\\div 3$).',
  },
  {
    id: 'amc8-2024-16',
    source: 'past',
    examLabel: '2024 AMC 8 · #16',
    year: 2024,
    problemNumber: 16,
    topic: 'number-theory',
    difficulty: 'hard',
    skillId: 'nt_grid_multiples_cover',
    title: 'Covering Multiples of 3 in a 9×9 Grid',
    prompt:
      'Minh enters the numbers $1$ through $81$ into the cells of a $9 \\times 9$ grid in some order. She calculates the product of the numbers in each row and each column. What is the least number of rows and columns (combined) that could have a product divisible by $3$?',
    choices: ['$8$', '$9$', '$10$', '$11$', '$12$'],
    answerIndex: 3,
    hints: [
      'How many numbers from $1$ to $81$ are multiples of $3$? All $27$ of them must sit inside the rows and columns whose products are divisible by $3$.',
      'If $r$ rows and $c$ columns contain all $27$ multiples of $3$, they can hold at most $r \\times c$ multiples. Minimize $r + c$ such that $r \\cdot c \\ge 27$!',
    ],
    solution:
      'There are $81 / 3 = 27$ multiples of $3$ among $1, \\dots, 81$. A row or column has a product divisible by $3$ iff it contains at least one multiple of $3$. If $r$ rows and $c$ columns are divisible by $3$, every multiple of $3$ must lie in their $r \\times c$ intersection, so $r \\cdot c \\ge 27$. For $r + c = 10$, the maximum product is $5 \\times 5 = 25 < 27$. For $r + c = 11$, $5 \\times 6 = 30 \\ge 27$, which works! Thus the minimum is $11$.',
    takeaway: 'To pack $k$ special cells into as few rows $r$ and columns $c$ as possible, make $r$ and $c$ nearly equal so $r \\cdot c \\ge k$.',
  },
  {
    id: 'amc8-2024-05',
    source: 'past',
    examLabel: '2024 AMC 8 · #5',
    year: 2024,
    problemNumber: 5,
    topic: 'number-theory',
    difficulty: 'easy',
    skillId: 'nt_dice_product_div',
    title: 'Two Dice Product Divisible by 6',
    prompt:
      'Aaliyah rolls two standard $6$-sided dice. She notices that the product of the two numbers rolled is a multiple of $6$. Which of the following integers **cannot** be the sum of the two numbers?',
    choices: ['$5$', '$6$', '$7$', '$8$', '$9$'],
    answerIndex: 1,
    hints: [
      'A product is divisible by $6$ when you roll a $6$, or when you roll an even number with a $3$.',
      'Try to build each choice ($5, 6, 7, 8, 9$) as a sum of two dice whose product is a multiple of $6$.',
    ],
    solution:
      'We can form $5 = 2 + 3$ ($2\\cdot 3 = 6$), $7 = 1 + 6$ ($1\\cdot 6 = 6$), $8 = 2 + 6$ ($12$), and $9 = 3 + 6$ ($18$). For a sum of $6$, the possible pairs are $(1,5), (2,4),$ and $(3,3)$, whose products are $5, 8,$ and $9$—none is divisible by $6$. So $6$ is impossible.',
    takeaway: 'On "which cannot happen" questions, quickly find examples for four choices to isolate the impossible one.',
  },

  // =========================================================================
  // 3. GEOMETRY (11 problems: 4 Easy, 3 Medium, 4 Hard)
  // =========================================================================
  {
    id: 'amc8-2024-03',
    source: 'past',
    examLabel: '2024 AMC 8 · #3',
    year: 2024,
    problemNumber: 3,
    topic: 'geometry',
    difficulty: 'easy',
    skillId: 'geo_nested_squares',
    title: 'Alternating Nested Squares',
    prompt:
      'Four squares of side length $4, 7, 9,$ and $10$ units are arranged in increasing size order so that their left edges and bottom edges align. The squares alternate shaded and unshaded, as shown in the figure. What is the area of the visible shaded region in square units?',
    diagram: { type: 'nested-squares', sides: [4, 7, 9, 10] },
    choices: ['$42$', '$45$', '$49$', '$50$', '$52$'],
    answerIndex: 4,
    hints: [
      'Each shaded L-shaped band is a larger square minus the square sitting right on top of it.',
      'Compute $(10^2 - 9^2) + (7^2 - 4^2)$.',
    ],
    solution:
      'The outer shaded band has area $10^2 - 9^2 = 100 - 81 = 19$. The inner shaded band has area $7^2 - 4^2 = 49 - 16 = 33$. Together, the visible shaded area is $19 + 33 = 52$ square units.',
    takeaway: 'Nested shapes are easiest to measure by subtracting square areas: $a^2 - b^2$.',
  },
  {
    id: 'amc8-2022-01',
    source: 'past',
    examLabel: '2022 AMC 8 · #1',
    year: 2022,
    problemNumber: 1,
    topic: 'geometry',
    difficulty: 'easy',
    skillId: 'geo_tilted_grid_logo',
    title: 'Math Team X-Logo Area',
    prompt:
      'The Math Team designed a logo shaped like a multiplication symbol, shown below on a grid of $1$-inch squares. What is the area of the logo in square inches?',
    diagram: { type: 'tilted-logo', armCount: 5 },
    choices: ['$10$', '$12$', '$13$', '$14$', '$15$'],
    answerIndex: 0,
    hints: [
      'Slice the X-shaped logo into $5$ identical tilted squares (one in the center and four arms).',
      'Each tilted square fits inside a $2 \\times 2$ grid square and covers exactly half of it, so its area is $2$.',
    ],
    solution:
      'The logo consists of $5$ congruent tilted squares. Each tilted square can be split along grid lines into $4$ right triangles of legs $1$ and $1$, so each tilted square has area $4 \\times \\frac{1}{2} = 2$. Thus the total area is $5 \\times 2 = 10$ square inches.',
    takeaway: 'Break tilted grid shapes into congruent pieces or compare them to upright grid boxes.',
  },
  {
    id: 'amc8-2020-09',
    source: 'past',
    examLabel: '2020 AMC 8 · #9',
    year: 2020,
    problemNumber: 9,
    topic: 'geometry',
    difficulty: 'easy',
    skillId: 'geo_iced_cake_cube',
    title: 'Akash’s Iced Birthday Cake',
    prompt:
      'Akash’s birthday cake is in the form of a $4 \\times 4 \\times 4$ inch cube. The cake has icing on the top and the four side faces, and **no icing on the bottom**. Suppose the cake is cut into $64$ smaller $1 \\times 1 \\times 1$ inch cubes. How many small pieces will have icing on **exactly two** sides?',
    diagram: { type: 'iced-cube', n: 4 },
    choices: ['$12$', '$16$', '$18$', '$20$', '$24$'],
    answerIndex: 3,
    hints: [
      'Count layer by layer! First check the top layer, then check the remaining $3$ layers below it.',
      'In the top layer, corners have $3$ iced faces and non-corner edge cubes ($4 \\times 2 = 8$) have $2$. In each of the $3$ lower layers, only the $4$ corner cubes have $2$ iced faces.',
    ],
    solution:
      'In the top layer, the $4$ corners have $3$ iced faces, while the $2$ middle cubes on each of the $4$ top edges have exactly $2$ iced faces ($4 \\times 2 = 8$ cubes). In each of the $3$ lower layers (including the un-iced bottom layer), the $4$ corner cubes have icing on their $2$ vertical side faces ($3 \\times 4 = 12$ cubes). Total: $8 + 12 = 20$.',
    takeaway: 'For 3D painted cube problems, slice the cube into horizontal layers so you never double-count.',
  },
  {
    id: 'amc8-2023-07',
    source: 'past',
    examLabel: '2023 AMC 8 · #7',
    year: 2023,
    problemNumber: 7,
    topic: 'geometry',
    difficulty: 'easy',
    skillId: 'geo_lines_hit_rect',
    title: 'Lines Meeting a Rectangle',
    prompt:
      'A rectangle, with sides parallel to the $x$-axis and $y$-axis, has opposite vertices at $(15, 3)$ and $(16, 5)$. A line is drawn through $A(0, 0)$ and $B(3, 1)$. Another line is drawn through $C(0, 10)$ and $D(2, 9)$. How many points on the rectangle lie on at least one of the two lines?',
    choices: ['$0$', '$1$', '$2$', '$3$', '$4$'],
    answerIndex: 1,
    hints: [
      'Find the equation of each line: $y = \\frac{1}{3}x$ and $y = 10 - \\frac{1}{2}x$.',
      'Plug in $x = 15$ and $x = 16$ into both equations and check whether $y$ falls in $[3, 5]$.',
    ],
    solution:
      'The rectangle covers $15 \\le x \\le 16$ and $3 \\le y \\le 5$. Line $AB$ has equation $y = \\frac{1}{3}x$: at $x = 15$, $y = 5$ (top-left corner!), and for $x > 15$, $y > 5$, so it touches only $(15, 5)$. Line $CD$ has equation $y = 10 - \\frac{1}{2}x$: at $x = 15$, $y = 2.5 < 3$, and it decreases further, missing the rectangle completely. Only $1$ point lies on either line.',
    takeaway: 'Plug the $x$-boundaries of a box directly into each line equation to see where the lines pass.',
  },
  {
    id: 'amc8-2024-11',
    source: 'past',
    examLabel: '2024 AMC 8 · #11',
    year: 2024,
    problemNumber: 11,
    topic: 'geometry',
    difficulty: 'medium',
    skillId: 'geo_coord_triangle_area',
    title: 'Coordinate Triangle Height',
    prompt:
      'The coordinates of $\\triangle ABC$ are $A(5, 7)$, $B(11, 7)$, and $C(3, y)$, with $y > 7$. The area of $\\triangle ABC$ is $12$. What is the value of $y$?',
    diagram: { type: 'coord-triangle', ax: 5, bx: 11, y0: 7, cx: 3, cy: 11 },
    choices: ['$8$', '$9$', '$10$', '$11$', '$12$'],
    answerIndex: 3,
    hints: [
      'Notice that $A(5,7)$ and $B(11,7)$ have the same $y$-coordinate, so $AB$ is a horizontal base of length $11 - 5 = 6$.',
      'Use $\\text{Area} = \\frac{1}{2} \\times \\text{base} \\times \\text{height}$ to find $y - 7$.',
    ],
    solution:
      'Segment $AB$ is horizontal with length $11 - 5 = 6$. The height from $C(3, y)$ to line $y = 7$ is $h = y - 7$. Since $\\frac{1}{2} \\cdot 6 \\cdot h = 12$, we get $3h = 12 \\Rightarrow h = 4$. Therefore $y = 7 + 4 = 11$.',
    takeaway: 'The $x$-coordinate of the third vertex does not affect the area when the base is horizontal!',
  },
  {
    id: 'amc8-2024-18',
    source: 'past',
    examLabel: '2024 AMC 8 · #18',
    year: 2024,
    problemNumber: 18,
    topic: 'geometry',
    difficulty: 'medium',
    skillId: 'geo_concentric_sector',
    title: 'Concentric Circles & Central Angle',
    prompt:
      'Three concentric circles centered at $O$ have radii of $1, 2,$ and $3$. Points $B$ and $C$ lie on the largest circle. The region between the two smaller circles is shaded, as is the portion of the region between the two larger circles bounded by central angle $\\angle BOC$. Suppose the shaded and unshaded regions are equal in area. What is the measure of $\\angle BOC$ in degrees?',
    diagram: { type: 'concentric-circles', radii: [1, 2, 3], angleDeg: 108 },
    choices: ['$108$', '$120$', '$135$', '$144$', '$150$'],
    answerIndex: 0,
    hints: [
      'The total disk has area $\\pi(3^2) = 9\\pi$, so half of it (the shaded area) must be $4.5\\pi$.',
      'The inner shaded ring has area $\\pi(2^2 - 1^2) = 3\\pi$. How much of the outer ring ($5\\pi$) still needs to be shaded?',
    ],
    solution:
      'Total disk area is $9\\pi$, so the shaded area must equal $\\frac{9\\pi}{2} = 4.5\\pi$. The shaded middle ring has area $\\pi(2^2 - 1^2) = 3\\pi$, leaving $4.5\\pi - 3\\pi = 1.5\\pi$ to come from the outer ring. Since the full outer ring has area $\\pi(3^2 - 2^2) = 5\\pi$, the shaded fraction of the outer ring is $\\frac{1.5\\pi}{5\\pi} = \\frac{3}{10}$. Thus $\\angle BOC = \\frac{3}{10} \\times 360^\\circ = 108^\\circ$.',
    takeaway: 'In concentric circles, $\\pi$ cancels out—work directly with $R^2 - r^2$!',
  },
  {
    id: 'amc8-2020-18',
    source: 'past',
    examLabel: '2020 AMC 8 · #18',
    year: 2020,
    problemNumber: 18,
    topic: 'geometry',
    difficulty: 'medium',
    skillId: 'geo_semicircle_rect',
    title: 'Rectangle Inscribed in a Semicircle',
    prompt:
      'Rectangle $ABCD$ is inscribed in a semicircle with diameter $\\overline{FE}$, as shown in the figure. Let $DA = 16$, and let $FD = AE = 9$. What is the area of rectangle $ABCD$?',
    diagram: { type: 'semicircle-rect', da: 16, fd: 9 },
    choices: ['$240$', '$248$', '$256$', '$264$', '$272$'],
    answerIndex: 0,
    hints: [
      'The full diameter is $FE = 9 + 16 + 9 = 34$, so the radius of the semicircle is $17$.',
      'Draw a radius from center $O$ to corner $C$: right triangle $ODC$ has base $OD = 8$ and hypotenuse $OC = 17$.',
    ],
    solution:
      'Diameter $FE = 9 + 16 + 9 = 34$, so the radius is $17$. Let $O$ be the midpoint of $FE$ (and of $DA$). Then $OD = \\frac{16}{2} = 8$ and $OC = 17$. By the Pythagorean theorem on $\\triangle ODC$, $DC = \\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15$. Thus the area of $ABCD$ is $16 \\times 15 = 240$.',
    takeaway: 'Always draw a radius from the circle’s center to any corner touching the arc—it almost always creates a Pythagorean triple!',
  },
  {
    id: 'amc8-2022-18',
    source: 'past',
    examLabel: '2022 AMC 8 · #18',
    year: 2022,
    problemNumber: 18,
    topic: 'geometry',
    difficulty: 'medium',
    skillId: 'geo_midpoint_quad',
    title: 'Midpoints of a Tilted Rectangle',
    prompt:
      'The midpoints of the four sides of a rectangle are $(-3, 0)$, $(2, 0)$, $(5, 4)$, and $(0, 4)$. What is the area of the rectangle?',
    diagram: { type: 'midpoint-rect', base: 5, height: 4 },
    choices: ['$20$', '$25$', '$40$', '$50$', '$80$'],
    answerIndex: 2,
    hints: [
      'Plot the four midpoints—they form a parallelogram with horizontal base $5$ and height $4$.',
      'The quadrilateral formed by the four side midpoints of ANY rectangle always has exactly half the area of the rectangle!',
    ],
    solution:
      'The four midpoints form a parallelogram with horizontal base from $(-3, 0)$ to $(2, 0)$ of length $5$ and height $4$, giving area $5 \\times 4 = 20$. Connecting the side midpoints of a rectangle slices off $4$ corner triangles that together equal half the rectangle, so the inner parallelogram has half the rectangle’s area. Thus the rectangle’s area is $2 \\times 20 = 40$.',
    takeaway: 'The midpoint quadrilateral of any rectangle (in fact, any quadrilateral!) has exactly half its area.',
  },
  {
    id: 'amc8-2024-20',
    source: 'past',
    examLabel: '2024 AMC 8 · #20',
    year: 2024,
    problemNumber: 20,
    topic: 'geometry',
    difficulty: 'hard',
    skillId: 'geo_cube_equilateral',
    title: 'Equilateral Triangles in a Cube',
    prompt:
      'Any three vertices of cube $PQRSTUVW$ can be connected to form a triangle. How many of these triangles are equilateral and contain $P$ as a vertex?',
    diagram: { type: 'cube-vertices' },
    choices: ['$0$', '$1$', '$2$', '$3$', '$6$'],
    answerIndex: 3,
    hints: [
      'Measure the distances from vertex $P$ to all $7$ other vertices of a unit cube: three are length $1$, three are length $\\sqrt{2}$ (face diagonals), and one is $\\sqrt{3}$.',
      'Can two edges of length $1$ form an equilateral triangle? No, they meet at $90^\\circ$! Try the three vertices at face-diagonal distance $\\sqrt{2}$ from $P$.',
    ],
    solution:
      'In a unit cube, segments from $P$ have lengths $1$ (edges), $\\sqrt{2}$ (face diagonals), or $\\sqrt{3}$ (space diagonal). Two edges from $P$ meet at $90^\\circ$ (so the third side is $\\sqrt{2} \\ne 1$), and there is only one space diagonal. However, the $3$ vertices a face diagonal away from $P$ are also distance $\\sqrt{2}$ from each other! Choosing any $2$ of those $3$ vertices forms an equilateral triangle with $P$, giving $\\binom{3}{2} = 3$ triangles.',
    takeaway: 'Classify distances from a fixed vertex in a 3D solid to spot equal-side triangles quickly.',
  },
  {
    id: 'amc8-2024-22',
    source: 'past',
    examLabel: '2024 AMC 8 · #22',
    year: 2024,
    problemNumber: 22,
    topic: 'geometry',
    difficulty: 'hard',
    skillId: 'geo_tape_roll',
    title: 'Unrolling a Roll of Tape',
    prompt:
      'A roll of tape is $4$ inches in diameter and is wrapped around a ring that is $2$ inches in diameter. The tape is $0.015$ inches thick. If the tape is completely unrolled, approximately how long would it be? Round your answer to the nearest $100$ inches.',
    diagram: { type: 'tape-roll', outerD: 4, innerD: 2 },
    choices: ['$300$', '$600$', '$1200$', '$1500$', '$1800$'],
    answerIndex: 1,
    hints: [
      'When you unroll the tape, its side cross-sectional area does not change!',
      'Set the ring’s area $\\pi(2^2 - 1^2) = 3\\pi$ equal to $\\text{thickness} \\times \\text{length} = 0.015 \\cdot L$.',
    ],
    solution:
      'The side cross-section of the rolled tape is an annulus with outer radius $2$ and inner radius $1$, so its area is $\\pi(2^2 - 1^2) = 3\\pi\\text{ in}^2$. Unrolled, the same cross-section is a thin rectangle of thickness $0.015$ and length $L$. Thus $0.015 L = 3\\pi \\Rightarrow L = \\frac{3\\pi}{0.015} = 200\\pi \\approx 628$ inches, which rounds to $600$.',
    takeaway: 'Conservation of area/volume lets you solve spiral and unrolling problems in two lines!',
  },
  {
    id: 'amc8-2024-24',
    source: 'past',
    examLabel: '2024 AMC 8 · #24',
    year: 2024,
    problemNumber: 24,
    topic: 'geometry',
    difficulty: 'hard',
    skillId: 'geo_two_mountains',
    title: 'Stained-Glass Twin Mountains',
    prompt:
      'Jean made a piece of stained glass art in the shape of two overlapping mountains, as shown below. One mountain peak is $8$ feet high and the other peak is $12$ feet high. Each peak forms a $90^\\circ$ angle, and the straight sides form $45^\\circ$ angles with the ground. The artwork has a total area of $183$ square feet. The sides meet at an intersection point $h$ feet above the ground. What is the value of $h$?',
    diagram: { type: 'two-mountains', h1: 8, h2: 12, hOverlap: 5 },
    choices: ['$4$', '$5$', '$4\\sqrt{2}$', '$6$', '$5\\sqrt{2}$'],
    answerIndex: 1,
    hints: [
      'A $45^\\circ$-$45^\\circ$-$90^\\circ$ mountain of height $x$ has base $2x$, so its area is $\\frac{1}{2}(2x)(x) = x^2$!',
      'By inclusion-exclusion, $\\text{Total Area} = 8^2 + 12^2 - h^2 = 183$. Solve for $h$!',
    ],
    solution:
      'Splitting a $45^\\circ$-$90^\\circ$-$45^\\circ$ mountain of height $x$ down the middle gives two $x \\times x$ right triangles, so the whole triangle has area $x^2$. The two mountains have areas $8^2 = 64$ and $12^2 = 144$, and their overlap is a smaller $45^\\circ$-$90^\\circ$-$45^\\circ$ triangle of height $h$ and area $h^2$. Thus $64 + 144 - h^2 = 183 \\Rightarrow h^2 = 25 \\Rightarrow h = 5$.',
    takeaway: 'A $45^\\circ$-$90^\\circ$-$45^\\circ$ triangle sitting on its hypotenuse with height $h$ always has area $h^2$.',
  },
  {
    id: 'amc8-2020-24',
    source: 'past',
    examLabel: '2020 AMC 8 · #24',
    year: 2020,
    problemNumber: 24,
    topic: 'geometry',
    difficulty: 'hard',
    skillId: 'geo_tiled_square_border',
    title: 'Square Tiles & Border Ratio',
    prompt:
      'A large square region is paved with $n^2$ shaded square tiles, each measuring $s$ inches on a side, with a border $d$ inches wide surrounding each tile (shown below for $n = 3$). When $n = 24$, the $576$ shaded tiles cover $64\\%$ of the area of the large square region. What is the ratio $\\frac{d}{s}$?',
    diagram: { type: 'tile-border', n: 3 },
    choices: [
      '$\\dfrac{6}{25}$',
      '$\\dfrac{1}{4}$',
      '$\\dfrac{9}{25}$',
      '$\\dfrac{7}{16}$',
      '$\\dfrac{9}{16}$',
    ],
    answerIndex: 0,
    hints: [
      'Along one side of the large square there are $24$ tiles of width $s$ and $25$ borders of width $d$, so total side length is $24s + 25d$.',
      'Since the area ratio is $64\\% = \\frac{16}{25}$, take square roots to get the side-length ratio $\\frac{24s}{24s + 25d} = \\frac{4}{5}$!',
    ],
    solution:
      'The shaded area is $(24s)^2$, while the full square has side length $24s + 25d$ ($24$ tiles and $25$ border gaps). Since $\\frac{(24s)^2}{(24s + 25d)^2} = \\frac{64}{100} = \\frac{16}{25}$, taking square roots gives $\\frac{24s}{24s + 25d} = \\frac{4}{5}$. Cross-multiplying: $120s = 96s + 100d \\Rightarrow 24s = 100d \\Rightarrow \\frac{d}{s} = \\frac{24}{100} = \\frac{6}{25}$.',
    takeaway: 'When comparing two squares, take square roots of the area ratio to get a clean linear equation!',
  },

  // =========================================================================
  // 4. COUNTING & PROBABILITY (11 problems: 3 Easy, 4 Medium, 4 Hard)
  // =========================================================================
  {
    id: 'amc8-2020-07',
    source: 'past',
    examLabel: '2020 AMC 8 · #7',
    year: 2020,
    problemNumber: 7,
    topic: 'counting',
    difficulty: 'easy',
    skillId: 'cp_increasing_digits',
    title: 'Increasing 4-Digit Numbers',
    prompt:
      'How many integers between $2020$ and $2400$ have four distinct digits arranged in increasing order? (For example, $2357$ is one such integer.)',
    choices: ['$9$', '$10$', '$15$', '$21$', '$28$'],
    answerIndex: 2,
    hints: [
      'Because the number is between $2020$ and $2400$ with increasing digits, what MUST the first two digits be?',
      'The first two digits must be $2$ and $3$. Choose any $2$ distinct digits from $\\{4, 5, 6, 7, 8, 9\\}$ for the last two!',
    ],
    solution:
      'The thousands digit must be $2$. For the digits to increase while staying below $2400$, the hundreds digit must be $3$. The last two digits must be two distinct digits chosen from $\\{4, 5, 6, 7, 8, 9\\}$ in increasing order. There are $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$ ways.',
    takeaway: 'Once a set of distinct digits is chosen, there is exactly ONE way to put them in strictly increasing order!',
  },
  {
    id: 'amc8-2020-10',
    source: 'past',
    examLabel: '2020 AMC 8 · #10',
    year: 2020,
    problemNumber: 10,
    topic: 'counting',
    difficulty: 'easy',
    skillId: 'cp_no_adjacent_pair',
    title: 'Zara’s Bumblebee Marble Shelf',
    prompt:
      'Zara has a collection of $4$ marbles: an Aggie, a **Bumblebee**, a Steelie, and a Tiger. She wants to display them in a row on a shelf, but does not want to put the Steelie and the Tiger next to one another. In how many ways can she do this?',
    choices: ['$6$', '$8$', '$12$', '$18$', '$24$'],
    answerIndex: 2,
    hints: [
      'Total arrangements of $4$ distinct marbles is $4! = 24$. Now subtract the ones where Steelie and Tiger ARE together.',
      'Glue Steelie and Tiger into one block: $3! = 6$ ways to order the $3$ items, times $2$ orders inside the block $= 12$.',
    ],
    solution:
      'There are $4! = 24$ total arrangements. Treat Steelie and Tiger as a single glued block: together with Aggie and Bumblebee, there are $3! = 6$ orders of the $3$ objects, and $2$ ways to order Steelie and Tiger inside the block, giving $6 \\times 2 = 12$ bad arrangements. Subtracting leaves $24 - 12 = 12$ valid arrangements.',
    takeaway: 'For "not next to each other," use Total minus Glued-Together (complementary counting)!',
  },
  {
    id: 'amc8-2024-08',
    source: 'past',
    examLabel: '2024 AMC 8 · #8',
    year: 2024,
    problemNumber: 8,
    topic: 'counting',
    difficulty: 'easy',
    skillId: 'cp_branching_amounts',
    title: 'Taye’s Allowance Tree',
    prompt:
      'On Monday Taye has $\\$2$. Every day, he either gains $\\$3$ or doubles the amount of money he had on the previous day. How many different dollar amounts could Taye have on Thursday, $3$ days later?',
    choices: ['$3$', '$4$', '$5$', '$6$', '$7$'],
    answerIndex: 3,
    hints: [
      'List the possible set of amounts day by day: Monday $\\{2\\}$, then Tuesday, Wednesday, and Thursday.',
      'Watch for duplicates! On Wednesday both $5+3$ and $4\\times 2$ give $8$.',
    ],
    solution:
      'Track the distinct values each day:\n• Monday: $\\{2\\}$\n• Tuesday ($+3$ or $\\times 2$): $\\{4, 5\\}$\n• Wednesday: from $4 \\to 7, 8$; from $5 \\to 8, 10$, giving $\\{7, 8, 10\\}$\n• Thursday: from $7 \\to 10, 14$; from $8 \\to 11, 16$; from $10 \\to 13, 20$, giving $\\{10, 11, 13, 14, 16, 20\\}$ — a total of $6$ distinct amounts.',
    takeaway: 'Merge duplicate values at every step of a tree diagram so the list stays tiny.',
  },
  {
    id: 'amc8-2024-13',
    source: 'past',
    examLabel: '2024 AMC 8 · #13',
    year: 2024,
    problemNumber: 13,
    topic: 'counting',
    difficulty: 'medium',
    skillId: 'cp_stair_hops_catalan',
    title: 'Buzz Bunny’s 6 Stair Hops',
    prompt:
      'Buzz Bunny is hopping up and down a set of stairs, one step at a time. In how many ways can Buzz start on the ground, make a sequence of $6$ hops, and end up back on the ground? (For example, one sequence of hops is up-up-down-down-up-down.)',
    choices: ['$4$', '$5$', '$6$', '$8$', '$12$'],
    answerIndex: 1,
    hints: [
      'Buzz must make $3$ Up ($U$) hops and $3$ Down ($D$) hops, and can never go underground (at every moment, total $U \\ge$ total $D$).',
      'List all valid $6$-letter sequences starting with $U$ and ending with $D$.',
    ],
    solution:
      'Each valid path uses $3$ $U$s and $3$ $D$s, starts with $U$, ends with $D$, and never has more $D$s than $U$s so far. Listing systematically:\n1. $UUUDDD$\n2. $UUDUDD$\n3. $UUDDUD$\n4. $UDUUDD$\n5. $UDUDUD$\nThere are $5$ valid sequences (the $3$rd Catalan number $C_3 = 5$).',
    takeaway: 'Paths that stay at or above ground follow the Catalan numbers: $1, 2, 5, 14, 42, \\dots$',
  },
  {
    id: 'amc8-2022-14',
    source: 'past',
    examLabel: '2022 AMC 8 · #14',
    year: 2022,
    problemNumber: 14,
    topic: 'counting',
    difficulty: 'medium',
    skillId: 'cp_beekeeper_gaps',
    title: 'Arranging BEEKEEPER',
    prompt:
      'In how many ways can the letters in **BEEKEEPER** be rearranged so that two or more E’s do not appear together?',
    choices: ['$1$', '$4$', '$12$', '$24$', '$120$'],
    answerIndex: 3,
    hints: [
      'Count the E’s and the non-E letters in BEEKEEPER: there are $5$ E’s and $4$ other letters (B, K, P, R).',
      'To separate $5$ E’s with only $4$ other letters, the layout MUST be E _ E _ E _ E _ E!',
    ],
    solution:
      'BEEKEEPER has $5$ E’s and $4$ distinct consonants (B, K, P, R). To prevent any two E’s from touching, all $4$ gaps between the five E’s must be filled by one consonant each: $\\text{E}\\,\\_\\,\\text{E}\\,\\_\\,\\text{E}\\,\\_\\,\\text{E}\\,\\_\\,\\text{E}$. Arranging the $4$ distinct letters B, K, P, R in those $4$ slots gives $4! = 24$ ways.',
    takeaway: 'When the number of repeated letters is $k+1$ and other letters is $k$, the alternating slots are completely forced!',
  },
  {
    id: 'amc8-2024-17',
    source: 'past',
    examLabel: '2024 AMC 8 · #17',
    year: 2024,
    problemNumber: 17,
    topic: 'counting',
    difficulty: 'medium',
    skillId: 'cp_chess_kings_grid',
    title: 'Two Peaceful Chess Kings',
    prompt:
      'A chess king attacks all squares one step away horizontally, vertically, or diagonally. Suppose a white king and a black king are placed on different squares of a $3 \\times 3$ grid so that they do **not** attack each other. In how many ways can this be done?',
    diagram: { type: 'king-grid', size: 3 },
    choices: ['$20$', '$24$', '$27$', '$28$', '$32$'],
    answerIndex: 4,
    hints: [
      'Place the white king first, splitting into $3$ cases: center ($1$ square), corner ($4$ squares), or edge-middle ($4$ squares).',
      'From a corner, $5$ squares are safe for the black king; from an edge-middle, $3$ squares are safe; from the center, $0$ are safe.',
    ],
    solution:
      'Place the white king first:\n• Center ($1$ square): attacks all $8$ other squares $\\to 0$ safe spots.\n• Corner ($4$ squares): attacks $3$ squares, leaving $9 - 1 - 3 = 5$ safe spots $\\to 4 \\times 5 = 20$ ways.\n• Edge-middle ($4$ squares): attacks $5$ squares, leaving $9 - 1 - 5 = 3$ safe spots $\\to 4 \\times 3 = 12$ ways.\nTotal: $20 + 12 = 32$ ways.',
    takeaway: 'On symmetric grids, group squares by symmetry type (center, corner, edge) to keep casework super fast.',
  },
  {
    id: 'amc8-2020-13',
    source: 'past',
    examLabel: '2020 AMC 8 · #13',
    year: 2020,
    problemNumber: 13,
    topic: 'counting',
    difficulty: 'medium',
    skillId: 'cp_add_socks_prob',
    title: 'Jamal’s Purple Socks',
    prompt:
      'Jamal has a drawer containing $6$ green socks, $18$ purple socks, and $12$ orange socks. After adding more purple socks, Jamal noticed that there is now a $60\\%$ chance that a sock randomly selected from the drawer is purple. How many purple socks did Jamal add?',
    choices: ['$6$', '$9$', '$12$', '$18$', '$24$'],
    answerIndex: 1,
    hints: [
      'Focus on the socks whose count does NOT change: the $6 + 12 = 18$ non-purple socks!',
      'If purple socks become $60\\%$ of the drawer, then those $18$ non-purple socks are $40\\%$ of the new total.',
    ],
    solution:
      'The number of non-purple socks stays fixed at $6 + 12 = 18$. After adding purple socks, purple is $60\\%$, so the $18$ non-purple socks make up $40\\% = \\frac{2}{5}$ of the new total. Thus the new total is $18 \\div \\frac{2}{5} = 45$ socks. Since the drawer originally held $6 + 18 + 12 = 36$ socks, Jamal added $45 - 36 = 9$ purple socks.',
    takeaway: 'In mixture and probability-change problems, track the quantity that stays constant!',
  },
  {
    id: 'amc8-2024-19',
    source: 'past',
    examLabel: '2024 AMC 8 · #19',
    year: 2024,
    problemNumber: 19,
    topic: 'counting',
    difficulty: 'hard',
    skillId: 'cp_min_overlap_sets',
    title: 'Red High-Top Sneakers',
    prompt:
      'Jordan owns $15$ pairs of sneakers. Three fifths of the pairs are red and the rest are white. Two thirds of the pairs are high-top and the rest are low-top. The red high-top sneakers make up a fraction of the collection. What is the least possible value of this fraction?',
    choices: [
      '$0$',
      '$\\dfrac{1}{5}$',
      '$\\dfrac{4}{15}$',
      '$\\dfrac{1}{3}$',
      '$\\dfrac{2}{5}$',
    ],
    answerIndex: 2,
    hints: [
      'Find the exact counts: $\\frac{3}{5} \\times 15 = 9$ red ($6$ white), and $\\frac{2}{3} \\times 15 = 10$ high-top.',
      'To make as few red high-tops as possible, assign as many of the $10$ high-tops as you can to the $6$ white pairs first.',
    ],
    solution:
      'Jordan has $\\frac{3}{5}(15) = 9$ red pairs and $6$ white pairs, and $\\frac{2}{3}(15) = 10$ high-top pairs. To minimize the overlap (red AND high-top), make all $6$ white pairs high-top. The remaining $10 - 6 = 4$ high-tops must be red. Thus the least possible fraction is $\\frac{4}{15}$.',
    takeaway: 'Minimum overlap of two sets $A$ and $B$ inside a total $T$ is $\\max(0, |A| + |B| - T)$.',
  },
  {
    id: 'amc8-2020-23',
    source: 'past',
    examLabel: '2020 AMC 8 · #23',
    year: 2020,
    problemNumber: 23,
    topic: 'counting',
    difficulty: 'hard',
    skillId: 'cp_awards_surjection',
    title: 'Distributing 5 Distinct Awards',
    prompt:
      'Five different awards are to be given to three students. Each student will receive at least one award. In how many different ways can the awards be distributed?',
    choices: ['$120$', '$150$', '$180$', '$210$', '$240$'],
    answerIndex: 1,
    hints: [
      'Without restrictions, each of the $5$ awards goes to any of the $3$ students in $3^5 = 243$ ways.',
      'Use Inclusion-Exclusion: subtract ways where a specific student gets $0$ awards ($3 \\cdot 2^5$), then add back ways where two students get $0$ awards ($3 \\cdot 1^5$).',
    ],
    solution:
      'There are $3^5 = 243$ unrestricted distributions. Subtract distributions where a chosen student gets none: $3 \\times 2^5 = 96$. Because distributions where one student gets all $5$ awards were subtracted twice, add back $3 \\times 1^5 = 3$. Total: $243 - 96 + 3 = 150$ ways.',
    takeaway: 'For "everyone gets at least one," Inclusion-Exclusion ($3^n - 3\\cdot 2^n + 3$) beats messy casework!',
  },
  {
    id: 'amc8-2022-25',
    source: 'past',
    examLabel: '2022 AMC 8 · #25',
    year: 2022,
    problemNumber: 25,
    topic: 'counting',
    difficulty: 'hard',
    skillId: 'cp_cricket_hops',
    title: 'Cricket Hopping Between 4 Leaves',
    prompt:
      'A cricket randomly hops between $4$ leaves, on each turn hopping to one of the other $3$ leaves with equal probability. After $4$ hops, what is the probability that the cricket has returned to the leaf where it started?',
    choices: [
      '$\\dfrac{2}{9}$',
      '$\\dfrac{19}{80}$',
      '$\\dfrac{20}{81}$',
      '$\\dfrac{1}{4}$',
      '$\\dfrac{7}{27}$',
    ],
    answerIndex: 4,
    hints: [
      'Track the probability $p_k$ of being at the START leaf after $k$ hops: $p_0 = 1$, $p_1 = 0$.',
      'If you are NOT at start (probability $1 - p_{k-1}$), you jump back to start with probability $\\frac{1}{3}$: so $p_k = \\frac{1 - p_{k-1}}{3}$!',
    ],
    solution:
      'Let $p_k$ be the probability of being at the starting leaf after $k$ hops. If the cricket is at start, it must leave; if it is away from start (probability $1 - p_{k-1}$), it hops to start with probability $\\frac{1}{3}$. Thus $p_k = \\frac{1 - p_{k-1}}{3}$:\n• $p_0 = 1$\n• $p_1 = 0$\n• $p_2 = \\frac{1}{3}$\n• $p_3 = \\frac{2}{9}$\n• $p_4 = \\frac{1 - 2/9}{3} = \\frac{7}{27}$.',
    takeaway: 'Symmetry collapses all non-starting positions into a single state ("away"), turning a $4$-step probability into a $4$-line recursion!',
  },
  {
    id: 'amc8-2024-25',
    source: 'past',
    examLabel: '2024 AMC 8 · #25',
    year: 2024,
    problemNumber: 25,
    topic: 'counting',
    difficulty: 'hard',
    skillId: 'cp_airplane_seats',
    title: 'Adjacent Seats on a Small Plane',
    prompt:
      'A small airplane has $4$ rows of seats with $3$ seats in each row. Eight passengers have boarded the plane and are distributed randomly among the seats, with every set of eight occupied seats equally likely. A married couple is next to board. What is the probability there will be $2$ adjacent seats in the same row for the couple?',
    choices: [
      '$\\dfrac{8}{15}$',
      '$\\dfrac{32}{55}$',
      '$\\dfrac{20}{33}$',
      '$\\dfrac{34}{55}$',
      '$\\dfrac{8}{11}$',
    ],
    answerIndex: 2,
    hints: [
      'It is easier to count the $4$ EMPTY seats instead of the $8$ occupied seats: $\\binom{12}{4} = 495$ total sets.',
      'Use complementary counting! Count sets of $4$ empty seats with NO two adjacent in a row: either $(1,1,1,1)$, $(2,1,1,0)$, or $(2,2,0,0)$ empty seats per row.',
    ],
    solution:
      'There are $\\binom{12}{4} = 495$ equally likely ways to choose the $4$ empty seats. Count "bad" layouts (no adjacent empty pair in any row; a row with $2$ non-adjacent empty seats must leave both ends empty, $1$ way; a row with $1$ empty seat has $3$ ways):\n• $(1,1,1,1)$ across the $4$ rows: $3^4 = 81$.\n• $(2,1,1,0)$ across the $4$ rows: $4 \\times 3 \\times 3 \\times 3 = 108$.\n• $(2,2,0,0)$ across the $4$ rows: $\\binom{4}{2} = 6$.\nTotal bad $= 81 + 108 + 6 = 195$. So the probability of adjacent seats is $\\frac{495 - 195}{495} = \\frac{300}{495} = \\frac{20}{33}$.',
    takeaway: 'Count the smaller group ($4$ empty seats instead of $8$ filled) and use complementary counting!',
  },

  // =========================================================================
  // 5. ALGEBRA & EQUATIONS (10 problems: 4 Easy, 4 Medium, 2 Hard)
  // =========================================================================
  {
    id: 'amc8-2022-02',
    source: 'past',
    examLabel: '2022 AMC 8 · #2',
    year: 2022,
    problemNumber: 2,
    topic: 'algebra',
    difficulty: 'easy',
    skillId: 'alg_custom_operation',
    title: 'Two Custom Math Operations',
    prompt:
      'Consider these two operations:\n$$a \\blacklozenge b = a^2 - b^2 \\qquad \\text{and} \\qquad a \\star b = (a - b)^2.$$\nCompute the value of $(5 \\blacklozenge 3) \\star 6$.',
    choices: ['$-20$', '$4$', '$16$', '$100$', '$220$'],
    answerIndex: 3,
    hints: [
      'Evaluate inside the parentheses first: $5 \\blacklozenge 3 = 5^2 - 3^2$.',
      'Plug your result ($16$) into $16 \\star 6 = (16 - 6)^2$.',
    ],
    solution:
      'First compute $5 \\blacklozenge 3 = 5^2 - 3^2 = 25 - 9 = 16$. Then substitute into the second rule: $16 \\star 6 = (16 - 6)^2 = 10^2 = 100$.',
    takeaway: 'Treat unfamiliar math symbols like mini recipes: substitute carefully one step at a time.',
  },
  {
    id: 'amc8-2022-05',
    source: 'past',
    examLabel: '2022 AMC 8 · #5',
    year: 2022,
    problemNumber: 5,
    topic: 'algebra',
    difficulty: 'easy',
    skillId: 'alg_age_sum',
    title: 'Anna, Bella, and the Kitten',
    prompt:
      'Anna and Bella are celebrating their birthdays together. Five years ago, when Bella turned $6$ years old, she received a newborn kitten as a birthday present. Today the sum of the ages of the two children and the kitten is $30$ years. How many years older than Bella is Anna?',
    choices: ['$1$', '$2$', '$3$', '$4$', '$5$'],
    answerIndex: 2,
    hints: [
      'Find Bella’s age today and the kitten’s age today by adding $5$ years to each.',
      'Subtract Bella’s age ($11$) and the kitten’s age ($5$) from $30$ to find Anna’s age.',
    ],
    solution:
      'Five years ago Bella was $6$ and the newborn kitten was $0$. Today Bella is $6 + 5 = 11$ and the kitten is $5$. Since all three ages sum to $30$, Anna is $30 - 11 - 5 = 14$. Therefore Anna is $14 - 11 = 3$ years older than Bella.',
    takeaway: 'Always shift everyone’s ages to the SAME point in time ("today") before adding them.',
  },
  {
    id: 'amc8-2022-06',
    source: 'past',
    examLabel: '2022 AMC 8 · #6',
    year: 2022,
    problemNumber: 6,
    topic: 'algebra',
    difficulty: 'easy',
    skillId: 'alg_equally_spaced',
    title: 'Three Equally Spaced Integers',
    prompt:
      'Three positive integers are equally spaced on a number line. The middle number is $15$ and the largest number is $4$ times the smallest number. What is the smallest of these three numbers?',
    choices: ['$4$', '$5$', '$6$', '$7$', '$8$'],
    answerIndex: 2,
    hints: [
      'The middle of three equally spaced numbers is always the average of the smallest and largest.',
      'Let the smallest be $x$ and the largest be $4x$. Solve $\\frac{x + 4x}{2} = 15$.',
    ],
    solution:
      'Let the smallest number be $x$; then the largest is $4x$. Because the three numbers are equally spaced, the middle number is their average: $\\frac{x + 4x}{2} = 15 \\Rightarrow 5x = 30 \\Rightarrow x = 6$. (The three numbers are $6, 15, 24$.)',
    takeaway: 'For any $3$-term arithmetic sequence $a, b, c$, we always have $a + c = 2b$.',
  },
  {
    id: 'amc8-2024-09',
    source: 'past',
    examLabel: '2024 AMC 8 · #9',
    year: 2024,
    problemNumber: 9,
    topic: 'algebra',
    difficulty: 'easy',
    skillId: 'alg_ratio_multiple',
    title: 'Maria’s Marble Collection',
    prompt:
      'All of the marbles in Maria’s collection are red, green, or blue. Maria has half as many red marbles as green marbles and twice as many blue marbles as green marbles. Which of the following could be the total number of marbles in Maria’s collection?',
    choices: ['$24$', '$25$', '$26$', '$27$', '$28$'],
    answerIndex: 4,
    hints: [
      'Let $r$ be the number of red marbles. Express green and blue in terms of $r$.',
      'Green is $2r$ and blue is $4r$, so the total is $r + 2r + 4r = 7r$. Which choice is a multiple of $7$?',
    ],
    solution:
      'Let $r$ be the number of red marbles. Then Maria has $2r$ green marbles and $2(2r) = 4r$ blue marbles. The total number of marbles is $r + 2r + 4r = 7r$, which must be a multiple of $7$. Among the choices, only $28$ is divisible by $7$.',
    takeaway: 'Assign the variable to the SMALLEST quantity so you avoid fractions!',
  },
  {
    id: 'amc8-2024-12',
    source: 'past',
    examLabel: '2024 AMC 8 · #12',
    year: 2024,
    problemNumber: 12,
    topic: 'algebra',
    difficulty: 'medium',
    skillId: 'alg_tank_step_sum',
    title: 'Rohan’s Four Guppy Tanks',
    prompt:
      'Rohan keeps a total of $90$ guppies in $4$ fish tanks:\n• There is $1$ more guppy in the $2$nd tank than in the $1$st tank.\n• There are $2$ more guppies in the $3$rd tank than in the $2$nd tank.\n• There are $3$ more guppies in the $4$th tank than in the $3$rd tank.\nHow many guppies are in the $4$th tank?',
    choices: ['$20$', '$21$', '$23$', '$24$', '$26$'],
    answerIndex: 4,
    hints: [
      'Let the $1$st tank have $x$ guppies. Then the four tanks hold $x$, $x+1$, $x+3$, and $x+6$.',
      'Solve $4x + 10 = 90$ for $x$, and remember the question asks for the $4$th tank ($x + 6$), not $x$!',
    ],
    solution:
      'Let $x$ be the number in the $1$st tank. Then the tanks contain $x$, $x + 1$, $x + 3$, and $x + 6$ guppies. Summing gives $4x + 10 = 90 \\Rightarrow 4x = 80 \\Rightarrow x = 20$. The $4$th tank has $x + 6 = 26$ guppies.',
    takeaway: 'Always re-read the final question ("$4$th tank", not "$1$st tank") before bubbling your answer!',
  },
  {
    id: 'amc8-2022-13',
    source: 'past',
    examLabel: '2022 AMC 8 · #13',
    year: 2022,
    problemNumber: 13,
    topic: 'algebra',
    difficulty: 'medium',
    skillId: 'alg_count_positive_blanks',
    title: 'Filling the Blank',
    prompt:
      'How many positive integers can fill the blank in the sentence below?\n\n*"One positive integer is ___ more than twice another, and the sum of the two numbers is $28$."*',
    choices: ['$6$', '$7$', '$8$', '$9$', '$10$'],
    answerIndex: 3,
    hints: [
      'Let the smaller positive integer be $x$ and the blank be $c$. Then the larger number is $2x + c$.',
      'From $x + (2x + c) = 28$, we get $c = 28 - 3x$. How many positive integers $x$ keep $c > 0$?',
    ],
    solution:
      'Let the two positive integers be $x$ and $2x + c$, where $c$ is the positive integer in the blank. Their sum is $3x + c = 28$, so $c = 28 - 3x$. Since $c > 0$, we need $3x < 28 \\Rightarrow x \\le 9$. Every integer $x \\in \\{1, 2, \\dots, 9\\}$ produces a distinct positive integer $c$, giving $9$ solutions.',
    takeaway: 'Translate word sentences into one equation and solve for the target variable to count valid integer inputs.',
  },
  {
    id: 'amc8-2022-16',
    source: 'past',
    examLabel: '2022 AMC 8 · #16',
    year: 2022,
    problemNumber: 16,
    topic: 'algebra',
    difficulty: 'medium',
    skillId: 'alg_four_pairwise_avg',
    title: 'Pairwise Averages in a Row',
    prompt:
      'Four numbers are written in a row. The average of the first two is $21$, the average of the middle two is $26$, and the average of the last two is $30$. What is the average of the first and last of the numbers?',
    choices: ['$24$', '$25$', '$26$', '$27$', '$28$'],
    answerIndex: 1,
    hints: [
      'Turn each average into a sum: $a + b = 42$, $b + c = 52$, and $c + d = 60$.',
      'Add $(a + b) + (c + d)$ and subtract $(b + c)$ to isolate $a + d$!',
    ],
    solution:
      'Let the numbers be $a, b, c, d$. Converting averages to sums gives $a + b = 42$, $b + c = 52$, and $c + d = 60$. Adding the first and third equations gives $a + b + c + d = 102$. Subtracting $b + c = 52$ leaves $a + d = 50$, so the average of $a$ and $d$ is $\\frac{50}{2} = 25$.',
    takeaway: 'You don’t need to find each variable individually—combine equations to isolate the exact combination you need!',
  },
  {
    id: 'amc8-2020-15',
    source: 'past',
    examLabel: '2020 AMC 8 · #15',
    year: 2020,
    problemNumber: 15,
    topic: 'algebra',
    difficulty: 'medium',
    skillId: 'alg_percent_relation',
    title: 'Percent of x Equals Percent of y',
    prompt:
      'Suppose $x \\ne 0$ and $15\\%$ of $x$ equals $20\\%$ of $y$. What percentage of $x$ is $y$?',
    choices: ['$5\\%$', '$35\\%$', '$75\\%$', '$133\\frac{1}{3}\\%$', '$300\\%$'],
    answerIndex: 2,
    hints: [
      'Write the equation $0.15x = 0.20y$, or test a friendly number like $x = 100$!',
      'If $x = 100$, then $15\\%$ of $x$ is $15$. What number $y$ has $20\\%$ equal to $15$?',
    ],
    solution:
      'From $0.15x = 0.20y$, solve for $y$: $y = \\frac{15}{20}x = \\frac{3}{4}x = 75\\%\\text{ of } x$.',
    takeaway: 'Plugging in $x = 100$ turns abstract percentage equations into super fast mental math!',
  },
  {
    id: 'amc8-2024-21',
    source: 'past',
    examLabel: '2024 AMC 8 · #21',
    year: 2024,
    problemNumber: 21,
    topic: 'algebra',
    difficulty: 'hard',
    skillId: 'alg_ratio_transfer',
    title: 'Green and Yellow Tree Frogs',
    prompt:
      'A group of frogs is living in a tree. A frog turns green in the shade and yellow in the sun. Initially, the ratio of green to yellow frogs was $3:1$. Then $3$ green frogs moved to the sunny side and $5$ yellow frogs moved to the shady side. Now the ratio is $4:1$. What is the difference between the number of green frogs and yellow frogs now?',
    choices: ['$10$', '$12$', '$16$', '$20$', '$24$'],
    answerIndex: 4,
    hints: [
      'Notice the total number of frogs never changes! Initially green $= 3y$ and yellow $= y$.',
      'Net change: green increases by $5 - 3 = +2$, yellow changes by $3 - 5 = -2$. Solve $\\frac{3y + 2}{y - 2} = 4$.',
    ],
    solution:
      'Let the initial counts be $3y$ green and $y$ yellow. After $3$ leave green and $5$ arrive, green becomes $3y + 2$ and yellow becomes $y - 2$. Since the new ratio is $4:1$, $3y + 2 = 4(y - 2) = 4y - 8 \\Rightarrow y = 10$. Now there are $3(10) + 2 = 32$ green and $10 - 2 = 8$ yellow frogs, for a difference of $32 - 8 = 24$.',
    takeaway: 'Find the net change ($+2$ and $-2$) first to keep ratio equations clean and error-free.',
  },
  {
    id: 'amc8-2020-08',
    source: 'past',
    examLabel: '2020 AMC 8 · #8',
    year: 2020,
    problemNumber: 8,
    topic: 'algebra',
    difficulty: 'easy',
    skillId: 'alg_coin_extremes',
    title: 'Ricardo’s 2020 Coins',
    prompt:
      'Ricardo has $2020$ coins, some of which are pennies ($1$-cent coins) and the rest of which are nickels ($5$-cent coins). He has at least one penny and at least one nickel. What is the difference in cents between the greatest possible and least possible amounts of money that Ricardo can have?',
    choices: ['$8062$', '$8068$', '$8072$', '$8076$', '$8082$'],
    answerIndex: 2,
    hints: [
      'The maximum uses $2019$ nickels and $1$ penny; the minimum uses $1$ nickel and $2019$ pennies.',
      'Instead of multiplying out both totals, count how many pennies get swapped into nickels: $2018$ swaps, each adding $4$ cents!',
    ],
    solution:
      'Greatest amount: $2019$ nickels and $1$ penny. Least amount: $1$ nickel and $2019$ pennies. Going from least to greatest replaces $2018$ pennies with nickels. Each swap increases the total by $5 - 1 = 4$ cents, so the difference is $2018 \\times 4 = 8072$ cents.',
    takeaway: 'Compute the difference between extremes by counting swaps—it avoids giant arithmetic!',
  },

  // =========================================================================
  // 6. LOGIC & PUZZLES (8 problems: 2 Easy, 3 Medium, 3 Hard)
  // =========================================================================
  {
    id: 'amc8-2020-04',
    source: 'past',
    examLabel: '2020 AMC 8 · #4',
    year: 2020,
    problemNumber: 4,
    topic: 'logic',
    difficulty: 'easy',
    skillId: 'logic_hex_dot_pattern',
    title: 'Growing Honeycomb Hexagons',
    prompt:
      'Three hexagons of increasing size are shown below, containing $1$, $7$, and $19$ dots. Suppose the dot pattern continues so that each successive hexagon contains one more ring of dots. How many dots are in the $4$th hexagon?',
    diagram: { type: 'hex-dots', rings: 3 },
    choices: ['$35$', '$37$', '$39$', '$43$', '$49$'],
    answerIndex: 1,
    hints: [
      'Look at the differences between consecutive hexagons: $1 \\xrightarrow{+6} 7 \\xrightarrow{+12} 19$.',
      'Each new hexagonal ring adds $6$ more dots than the previous ring: $+6, +12, +18, \\dots$',
    ],
    solution:
      'The first three hexagons have $1$, $1 + 6 = 7$, and $7 + 12 = 19$ dots. The $4$th hexagon adds a ring of $18$ dots ($3$ per side across $6$ sides), giving $19 + 18 = 37$ dots.',
    takeaway: 'Check the first differences of a visual pattern—growing rings around a $k$-gon add multiples of $k$!',
  },
  {
    id: 'amc8-2020-06',
    source: 'past',
    examLabel: '2020 AMC 8 · #6',
    year: 2020,
    problemNumber: 6,
    topic: 'logic',
    difficulty: 'easy',
    skillId: 'logic_train_seating',
    title: 'Five-Car Train Deduction',
    prompt:
      'Aaron, Darren, Karen, Maren, and Sharon rode on a small train with five cars seating one person each.\n• Maren sat in the last car (car $5$).\n• Aaron sat directly behind Sharon.\n• Darren sat in one of the cars in front of Aaron.\n• At least one person sat between Karen and Darren.\nWho sat in the middle car (car $3$)?',
    choices: ['Aaron', 'Darren', 'Karen', 'Maren', 'Sharon'],
    answerIndex: 0,
    hints: [
      'Draw $5$ boxes and place Maren in box $5$. Sharon and Aaron must sit side by side as $[\\text{Sharon}, \\text{Aaron}]$.',
      'Since Darren is in front of Aaron, $[\\text{Sharon}, \\text{Aaron}]$ cannot be in cars $1$–$2$. Try cars $2$–$3$ vs. $3$–$4$ and check Karen & Darren!',
    ],
    solution:
      'Maren is in car $5$. The adjacent pair (Sharon, Aaron) cannot be in cars $(1,2)$ because Darren sits ahead of Aaron. If they sit in cars $(3,4)$, then Darren and Karen must take cars $1$ and $2$, leaving nobody between them—contradiction! Thus Sharon is in car $2$, Aaron is in car $3$, Darren is in car $1$, and Karen is in car $4$. Aaron sits in the middle car.',
    takeaway: 'Anchor fixed clues first, then test the remaining 2–3 slots for any glued pair.',
  },
  {
    id: 'amc8-2022-11',
    source: 'past',
    examLabel: '2022 AMC 8 · #11',
    year: 2022,
    problemNumber: 11,
    topic: 'logic',
    difficulty: 'medium',
    skillId: 'logic_pasta_bites',
    title: 'Henry the Donkey’s Pasta',
    prompt:
      'Henry the donkey has a very long piece of pasta. He takes a number of bites of pasta, each time eating $3$ inches of pasta from the middle of one piece (splitting that piece into two). In the end, he has $10$ pieces of pasta whose total length is $17$ inches. How long, in inches, was the piece of pasta he started with?',
    choices: ['$34$', '$38$', '$41$', '$44$', '$47$'],
    answerIndex: 3,
    hints: [
      'Every time Henry takes a bite from the middle of a piece, how much does the NUMBER of pieces increase by?',
      'He starts with $1$ piece and ends with $10$ pieces, so he took $9$ bites!',
    ],
    solution:
      'Each bite from the middle splits one piece into two, increasing the total number of pieces by $1$. Going from $1$ piece to $10$ pieces takes exactly $10 - 1 = 9$ bites. At $3$ inches per bite, Henry ate $9 \\times 3 = 27$ inches. Adding the $17$ inches left over gives $27 + 17 = 44$ inches.',
    takeaway: 'Look for an invariant: each cut/bite increases the piece count by $+1$, no matter which piece you choose!',
  },
  {
    id: 'amc8-2024-07',
    source: 'past',
    examLabel: '2024 AMC 8 · #7',
    year: 2024,
    problemNumber: 7,
    topic: 'logic',
    difficulty: 'medium',
    skillId: 'logic_tiling_parity',
    title: 'Minimum 1×1 Tiles in a 3×7 Board',
    prompt:
      'A $3 \\times 7$ rectangle is covered without overlap by $3$ shapes of tiles: $2 \\times 2$, $1 \\times 4$, and $1 \\times 1$. What is the minimum possible number of $1 \\times 1$ tiles used?',
    diagram: { type: 'tiling-grid', rows: 3, cols: 7 },
    choices: ['$1$', '$2$', '$3$', '$4$', '$5$'],
    answerIndex: 4,
    hints: [
      'Both larger tiles cover $4$ squares, and the board has $21$ squares, so the number of $1 \\times 1$ tiles must leave remainder $1$ when divided by $4$ ($1, 5, 9, \\dots$).',
      'Can a $1 \\times 4$ tile stand vertically in a $3$-row board? No! So every larger tile covers an EVEN number of cells ($2$ or $4$) in each row—yet each row has $7$ (odd) cells!',
    ],
    solution:
      'Each $2 \\times 2$ and $1 \\times 4$ tile covers $4$ squares, so the number of $1 \\times 1$ tiles must be congruent to $21 \\equiv 1 \\pmod{4}$ (i.e. $1, 5, 9, \\dots$). Since the board is only $3$ rows tall, every $1 \\times 4$ tile must lie horizontally. Thus every larger tile covers $0, 2,$ or $4$ cells (always even!) in each row. Because each of the $3$ rows has $7$ (odd) cells, every row needs at least one $1 \\times 1$ tile, forcing at least $3$ unit tiles. The smallest number $\\ge 3$ that is $1 \\pmod{4}$ is $5$ (achievable with one $1\\times 4$ in row 1, and three $2\\times 2$ tiles in rows 2–3).',
    takeaway: 'Combine modular area ($\\bmod 4$) with row parity (odd vs. even) to prove sharp minimums!',
  },
  {
    id: 'amc8-2020-20',
    source: 'past',
    examLabel: '2020 AMC 8 · #20',
    year: 2020,
    problemNumber: 20,
    topic: 'logic',
    difficulty: 'hard',
    skillId: 'logic_doubling_trees',
    title: 'Rain-Smudged Forest Notebook',
    prompt:
      'A scientist recorded as integers the heights of $5$ trees standing in a row ($T_1, T_2, T_3, T_4, T_5$). Each tree was either **twice** as tall or **half** as tall as its neighbor. Rain smudged most of her notes: only $T_2 = 11\\text{ m}$ and the tenths digit of the average ($\\underline{\\phantom{00}}.2\\text{ m}$) survived. What was the average height of the $5$ trees, in meters?',
    choices: ['$22.2$', '$24.2$', '$33.2$', '$35.2$', '$37.2$'],
    answerIndex: 1,
    hints: [
      'Since $T_2 = 11$ is odd and all heights are integers, $T_1$ and $T_3$ CANNOT be half of $11$—both MUST be $22$!',
      'List the only $3$ valid pairs for $(T_4, T_5)$ starting from $T_3 = 22$, and check which sum gives an average ending in $.2$!',
    ],
    solution:
      'Since $T_2 = 11$ is odd, its neighbors $T_1$ and $T_3$ must both be $2 \\times 11 = 22$. The first three trees sum to $22 + 11 + 22 = 55$. From $T_3 = 22$, the only integer pairs for $(T_4, T_5)$ are:\n• $(11, 22) \\to \\text{sum } 88 \\to \\text{avg } 17.6$\n• $(44, 22) \\to \\text{sum } 121 \\to \\text{avg } 24.2$\n• $(44, 88) \\to \\text{sum } 187 \\to \\text{avg } 37.4$\nOnly $24.2$ ends in $.2$, so the average height is $24.2$ meters.',
    takeaway: 'Odd numbers cannot be halved into integers—use parity to lock down forced values immediately.',
  },
  {
    id: 'amc8-2020-22',
    source: 'past',
    examLabel: '2020 AMC 8 · #22',
    year: 2020,
    problemNumber: 22,
    topic: 'logic',
    difficulty: 'hard',
    skillId: 'logic_collatz_backwards',
    title: 'Working Backwards Through a Number Machine',
    prompt:
      'A number machine takes a positive integer $n$: if $n$ is even, it outputs $\\frac{n}{2}$; if $n$ is odd, it outputs $3n + 1$. When this process is applied $6$ times starting from a positive integer $N$, the final output is $1$:\n$$N \\to \\_ \\to \\_ \\to \\_ \\to \\_ \\to \\_ \\to 1.$$\nWhat is the sum of all possible starting integers $N$?',
    choices: ['$73$', '$74$', '$75$', '$82$', '$83$'],
    answerIndex: 4,
    hints: [
      'Work backwards $6$ steps from $1$! Every output $m$ can come from $2m$ (even), AND also from $\\frac{m-1}{3}$ whenever that is a positive ODD integer.',
      'Step backwards: $\\{1\\} \\leftarrow \\{2\\} \\leftarrow \\{4\\} \\leftarrow \\{1, 8\\} \\leftarrow \\dots$',
    ],
    solution:
      'Reverse each step ($m \\leftarrow 2m$, and $m \\leftarrow \\frac{m-1}{3}$ if it is a positive odd integer):\n• Step $0$: $\\{1\\}$\n• Step $1$: $\\{2\\}$\n• Step $2$: $\\{4\\}$\n• Step $3$: $\\{1, 8\\}$\n• Step $4$: $\\{2, 16\\}$\n• Step $5$: $\\{4, 5, 32\\}$\n• Step $6$: $\\{1, 8, 10, 64\\}$\nSum of all possible starting values $N$: $1 + 8 + 10 + 64 = 83$.',
    takeaway: 'When a multi-step process ends at a single known output, always run the rules in reverse!',
  },
  {
    id: 'amc8-2022-22',
    source: 'past',
    examLabel: '2022 AMC 8 · #22',
    year: 2022,
    problemNumber: 22,
    topic: 'logic',
    difficulty: 'hard',
    skillId: 'logic_bus_catchup',
    title: 'Zia Catching the Bus',
    prompt:
      'A bus takes $2$ minutes to drive from one stop to the next, and waits $1$ minute at each stop. Zia takes $5$ minutes to walk from one stop to the next. Whenever Zia reaches a stop, if the bus is at or past the previous stop, she waits for it; otherwise she keeps walking. Both leave their stops at the same time in the same direction, with the bus $3$ stops behind Zia. After how many minutes will Zia board the bus?',
    choices: ['$17$', '$19$', '$20$', '$21$', '$23$'],
    answerIndex: 0,
    hints: [
      'Number the stops $0, 1, 2, 3, \\dots$ with the bus leaving stop $0$ and Zia leaving stop $3$ at $t = 0$.',
      'The bus completes one stop every $3$ minutes (arriving at stop $k$ at $3k - 1$ min and leaving at $3k$ min). Check where the bus is at $t = 5, 10,$ and $15$ minutes!',
    ],
    solution:
      'Let the bus start at stop $0$ and Zia at stop $3$. The bus reaches stop $k$ at minute $3k - 1$ and departs at $3k$. Zia reaches a new stop every $5$ minutes:\n• At $t = 5$: Zia reaches stop $4$; bus arrived at stop $2$ (not at stop $3$ yet) $\\to$ she walks.\n• At $t = 10$: Zia reaches stop $5$; bus left stop $3$ heading to stop $4$ (not at stop $4$ yet) $\\to$ she walks.\n• At $t = 15$: Zia reaches stop $6$; bus is departing stop $5$ (the previous stop!) $\\to$ she waits!\nThe bus drives $2$ minutes from stop $5$ to stop $6$, arriving at $15 + 2 = 17$ minutes.',
    takeaway: 'Build a clean timestamp table at every decision point so you can trace a process without guessing.',
  },
  {
    id: 'amc8-2024-23',
    source: 'past',
    examLabel: '2024 AMC 8 · #23',
    year: 2024,
    problemNumber: 23,
    topic: 'geometry',
    difficulty: 'hard',
    skillId: 'geo_grid_line_cells',
    title: 'Graph Paper Diagonal Cells',
    prompt:
      'Rodrigo draws a line segment on graph paper from $(0, 4)$ to $(2, 0)$ and colors the $4$ unit cells whose interiors intersect the segment (shown below). Next, he draws a line segment from $(2000, 3000)$ to $(5000, 8000)$. How many unit cells will he color this time?',
    diagram: { type: 'grid-segment', dx: 2, dy: 4 },
    choices: ['$6000$', '$6500$', '$7000$', '$7500$', '$8000$'],
    answerIndex: 2,
    hints: [
      'The total shift is $\\Delta x = 3000$ and $\\Delta y = 5000$. Factor out $\\gcd(3000, 5000) = 1000$ to split it into $1000$ identical $3 \\times 5$ pieces!',
      'In one $3 \\times 5$ piece (since $\\gcd(3, 5) = 1$), the segment crosses $3 - 1 = 2$ vertical lines and $5 - 1 = 4$ horizontal lines, entering $1 + 2 + 4 = 7$ cells.',
    ],
    solution:
      'The segment moves $\\Delta x = 3000$ right and $\\Delta y = 5000$ up. By the classic grid-diagonal formula, a segment with integer shifts $(\\Delta x, \\Delta y)$ enters $\\Delta x + \\Delta y - \\gcd(\\Delta x, \\Delta y)$ cells! Here $\\gcd(3000, 5000) = 1000$, so Rodrigo colors $3000 + 5000 - 1000 = 7000$ cells.',
    takeaway: 'Remember the golden grid-diagonal formula: a diagonal of a $p \\times q$ grid crosses $p + q - \\gcd(p, q)$ cells!',
  },

  // =========================================================================
  // EXTRA GRADE 4 & GRADE 5 AUTHENTIC PAST AMC 8 GEMS (2019 & 2020 AMC 8)
  // =========================================================================
  {
    id: 'amc8-2020-03',
    source: 'past',
    examLabel: '2020 AMC 8 · #3',
    year: 2020,
    problemNumber: 3,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_garden_harvest',
    title: 'Carrie’s Strawberry Garden',
    prompt:
      'Carrie has a rectangular garden that measures $6$ feet by $8$ feet. She plants the entire garden with strawberry plants. Carrie is able to plant $4$ strawberry plants per square foot, and she harvests an average of $10$ strawberries per plant. How many strawberries can she expect to harvest?',
    choices: ['$560$', '$960$', '$1120$', '$1920$', '$3840$'],
    answerIndex: 3,
    hints: [
      'First find the area of the $6 \\times 8$ rectangular garden.',
      'Multiply area ($48$) by $4$ plants per square foot, then multiply by $10$ strawberries per plant.',
    ],
    solution:
      'The garden’s area is $6 \\times 8 = 48$ square feet. At $4$ plants per square foot, Carrie plants $48 \\times 4 = 192$ strawberry plants. At $10$ strawberries per plant, she harvests $192 \\times 10 = 1920$ strawberries.',
    takeaway: 'Break multi-step word problems into a clear chain: Area $\\to$ Plants $\\to$ Berries.',
  },
  {
    id: 'amc8-2019-01',
    source: 'past',
    examLabel: '2019 AMC 8 · #1',
    year: 2019,
    problemNumber: 1,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_sandwich_budget',
    title: 'Ike and Mike’s Sandwich Shop',
    prompt:
      'Ike and Mike go into a sandwich shop with a total of $\\$30.00$ to spend. Sandwiches cost $\\$4.50$ each and soft drinks cost $\\$1.00$ each. Ike and Mike plan to buy as many sandwiches as they can, and use any remaining money to buy soft drinks. Counting both soft drinks and sandwiches, how many items will they buy?',
    choices: ['$6$', '$7$', '$8$', '$9$', '$10$'],
    answerIndex: 3,
    hints: [
      'Two sandwiches cost $\\$9.00$! How many pairs of sandwiches can you buy with $\\$30.00$?',
      'They can buy $6$ sandwiches for $\\$27.00$. Spend the remaining $\\$3.00$ on $\\$1.00$ drinks, then add both counts!',
    ],
    solution:
      'Since $2$ sandwiches cost $\\$9.00$, $6$ sandwiches cost $3 \\times \\$9.00 = \\$27.00$, leaving $\\$30.00 - \\$27.00 = \\$3.00$ (not enough for a $7$th sandwich). With $\\$3.00$ they buy $3$ soft drinks, for $6 + 3 = 9$ items in total.',
    takeaway: 'Pair $\\$4.50$ into $\\$9.00$ to turn decimals into friendly whole-number mental math!',
  },
  {
    id: 'amc8-2019-02',
    source: 'past',
    examLabel: '2019 AMC 8 · #2',
    year: 2019,
    problemNumber: 2,
    topic: 'geometry',
    difficulty: 'easy',
    skillId: 'geo_three_rectangles',
    title: 'Three Identical Rectangles',
    prompt:
      'Three identical rectangles are put together to form rectangle $ABCD$, as shown in the figure below. Given that the length of the shorter side of each of the smaller rectangles is $5$ feet, what is the area in square feet of rectangle $ABCD$?',
    diagram: { type: 'three-rectangles', shortSide: 5 },
    choices: ['$45$', '$75$', '$100$', '$125$', '$150$'],
    answerIndex: 4,
    hints: [
      'Look at the left side where two horizontal rectangles stack on top of each other: two short sides equal ONE long side!',
      'So each small rectangle is $5$ ft by $10$ ft (area $50\\text{ ft}^2$). Multiply by $3$!',
    ],
    solution:
      'The vertical side of the tall rectangle on the right matches two stacked short sides on the left, so the longer side of each small rectangle is $2 \\times 5 = 10$ feet. Thus $ABCD$ is $10 + 5 = 15$ feet wide and $10$ feet tall, giving an area of $15 \\times 10 = 150$ square feet.',
    takeaway: 'Match shared edges in composite rectangles to unlock the missing side length right away!',
  },
  {
    id: 'amc8-2019-03',
    source: 'past',
    examLabel: '2019 AMC 8 · #3',
    year: 2019,
    problemNumber: 3,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_order_fractions',
    title: 'Ordering Close Fractions',
    prompt:
      'Which of the following is the correct order of the fractions $\\dfrac{15}{11}$, $\\dfrac{19}{15}$, and $\\dfrac{17}{13}$, from least to greatest?',
    choices: [
      '$\\dfrac{15}{11} < \\dfrac{17}{13} < \\dfrac{19}{15}$',
      '$\\dfrac{15}{11} < \\dfrac{19}{15} < \\dfrac{17}{13}$',
      '$\\dfrac{17}{13} < \\dfrac{19}{15} < \\dfrac{15}{11}$',
      '$\\dfrac{19}{15} < \\dfrac{15}{11} < \\dfrac{17}{13}$',
      '$\\dfrac{19}{15} < \\dfrac{17}{13} < \\dfrac{15}{11}$',
    ],
    answerIndex: 4,
    hints: [
      'Subtract $1$ from each fraction! What do all three leftover fractions have in common?',
      'You get $\\frac{4}{11}$, $\\frac{4}{13}$, and $\\frac{4}{15}$. With the same numerator $4$, a bigger denominator means smaller pieces!',
    ],
    solution:
      'Rewrite each fraction as a mixed number: $\\frac{15}{11} = 1 + \\frac{4}{11}$, $\\frac{17}{13} = 1 + \\frac{4}{13}$, and $\\frac{19}{15} = 1 + \\frac{4}{15}$. Since all three have numerator $4$, the largest denominator makes the smallest fraction: $\\frac{4}{15} < \\frac{4}{13} < \\frac{4}{11}$. Hence $\\frac{19}{15} < \\frac{17}{13} < \\frac{15}{11}$.',
    takeaway: 'Convert improper fractions to mixed numbers before comparing—it often makes the numerators match!',
  },
  {
    id: 'amc8-2019-07',
    source: 'past',
    examLabel: '2019 AMC 8 · #7',
    year: 2019,
    problemNumber: 7,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_min_test_score',
    title: 'Shauna’s Five Math Tests',
    prompt:
      'Shauna takes five tests, each worth a maximum of $100$ points. Her scores on the first three tests are $76$, $94$, and $87$. In order to average $81$ for all five tests, what is the lowest score she could earn on one of the other two tests?',
    choices: ['$48$', '$52$', '$66$', '$70$', '$74$'],
    answerIndex: 0,
    hints: [
      'To average $81$ across $5$ tests, all five scores must add up to $5 \\times 81 = 405$.',
      'To make one of the last two tests as LOW as possible, give Shauna the maximum score ($100$) on the other test!',
    ],
    solution:
      'An average of $81$ on $5$ tests requires a total of $5 \\times 81 = 405$ points. To minimize one remaining test score, maximize the fourth test at $100$. Together, the four tests sum to $76 + 94 + 87 + 100 = 357$, so the lowest possible fifth score is $405 - 357 = 48$.',
    takeaway: 'Average problems become easy addition/subtraction once you convert Average $\\to$ Total Sum.',
  },
  {
    id: 'amc8-2019-08',
    source: 'past',
    examLabel: '2019 AMC 8 · #8',
    year: 2019,
    problemNumber: 8,
    topic: 'arithmetic',
    difficulty: 'easy',
    skillId: 'arith_successive_percent',
    title: 'Gilda’s Bag of Marbles',
    prompt:
      'Gilda has a bag of marbles. She gives $20\\%$ of them to her friend Pedro. Then Gilda gives $10\\%$ of what is left to another friend, Ebony. Finally, Gilda gives $25\\%$ of what is now left in the bag to her brother Jimmy. What percentage of her original bag of marbles does Gilda have left for herself?',
    choices: ['$20\\%$', '$33\\frac{1}{3}\\%$', '$38\\%$', '$45\\%$', '$54\\%$'],
    answerIndex: 4,
    hints: [
      'Pretend Gilda starts with $100$ marbles so every percentage is a clean whole number!',
      'Track what remains: $100 \\xrightarrow{-20\\%} 80 \\xrightarrow{-10\\%} 72 \\xrightarrow{-25\\%} ?$',
    ],
    solution:
      'Suppose Gilda starts with $100$ marbles. Giving $20\\%$ to Pedro leaves $80$ marbles. Giving $10\\%$ of $80$ ($8$ marbles) to Ebony leaves $72$ marbles. Giving $25\\%$ ($\\frac{1}{4}$) of $72$ ($18$ marbles) to Jimmy leaves $72 - 18 = 54$ marbles, which is $54\\%$.',
    takeaway: 'Start with $100$ on multi-step percentage problems—never just add the percentages!',
  },
  {
    id: 'amc8-2019-11',
    source: 'past',
    examLabel: '2019 AMC 8 · #11',
    year: 2019,
    problemNumber: 11,
    topic: 'counting',
    difficulty: 'medium',
    skillId: 'cp_venn_only_one',
    title: 'Math & Language Classes Venn',
    prompt:
      'The eighth grade class at Lincoln Middle School has $93$ students. Each student takes a math class or a foreign language class or both. There are $70$ eighth graders taking a math class, and there are $54$ eighth graders taking a foreign language class. How many eighth graders take **only** a math class and not a foreign language class?',
    choices: ['$16$', '$23$', '$31$', '$39$', '$70$'],
    answerIndex: 3,
    hints: [
      'Add $70 + 54 = 124$. The extra above $93$ tells you how many students take BOTH classes!',
      'Subtract those $31$ "both" students from the $70$ math students to find "math only."',
    ],
    solution:
      'Since $70 + 54 = 124$, exactly $124 - 93 = 31$ students were counted twice—meaning $31$ take both classes. Subtracting them from the $70$ math students leaves $70 - 31 = 39$ students taking only math.',
    takeaway: 'Double-counted overlap $= |A| + |B| - |\\text{Total}|$; then subtract the overlap to find "only $A$."',
  },
  {
    id: 'amc8-2019-13',
    source: 'past',
    examLabel: '2019 AMC 8 · #13',
    year: 2019,
    problemNumber: 13,
    topic: 'number-theory',
    difficulty: 'medium',
    skillId: 'nt_two_digit_palindromes',
    title: 'Sum of Three 2-Digit Palindromes',
    prompt:
      'A *palindrome* is a number that has the same value when read from left to right or from right to left (for example, $12321$). Let $N$ be the least three-digit integer which is **not** a palindrome but which is the sum of three **distinct** two-digit palindromes. What is the sum of the digits of $N$?',
    choices: ['$2$', '$3$', '$4$', '$5$', '$6$'],
    answerIndex: 0,
    hints: [
      'Every two-digit palindrome ($11, 22, 33, \\dots, 99$) is a multiple of $11$!',
      'Therefore $N$ must also be a multiple of $11$. What is the very first three-digit multiple of $11$?',
    ],
    solution:
      'All two-digit palindromes are multiples of $11$, so any sum of them is also a multiple of $11$. The smallest three-digit multiple of $11$ is $110$, which is NOT a palindrome and can be formed as $11 + 22 + 77 = 110$. Thus $N = 110$, and its digit sum is $1 + 1 + 0 = 2$.',
    takeaway: 'Every $2$-digit palindrome is a multiple of $11$—look for hidden multiples!',
  },
  {
    id: 'amc8-2019-14',
    source: 'past',
    examLabel: '2019 AMC 8 · #14',
    year: 2019,
    problemNumber: 14,
    topic: 'logic',
    difficulty: 'medium',
    skillId: 'logic_calendar_coupons',
    title: 'Isabella’s Ice Cream Coupons',
    prompt:
      'Isabella has $6$ coupons that can be redeemed for free ice cream cones at Pete’s Sweet Treats. She decides to redeem one every $10$ days until she has used them all. Pete’s is closed on Sundays, and as she circles the $6$ dates on her calendar, she realizes that **no** circled date falls on a Sunday. On what day of the week does Isabella redeem her **first** coupon?',
    choices: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    answerIndex: 2,
    hints: [
      'Every $10$ days is $1$ week plus $3$ days, so each coupon moves forward $3$ weekdays!',
      'Trace $6$ jumps of $+3$ days modulo $7$: $0, 3, 6, 2, 5, 1$. Notice which single weekday ($4$ days after start) gets skipped!',
    ],
    solution:
      'Since $10 = 7 + 3$, each coupon lands $3$ weekdays after the previous one. Numbering her start day as $0$, her $6$ coupons fall on days $0, 3, 6, 2, 5,$ and $1$ modulo $7$. The ONLY skipped weekday is day $4$ (four days after she starts). Since Sunday is the skipped day, counting $4$ days back from Sunday lands on Wednesday.',
    takeaway: 'On calendar puzzles, reduce day intervals modulo $7$ ($10 \\equiv 3 \\pmod{7}$) to trace weekdays effortlessly!',
  },
];

export const PAST_PROBLEMS = RAW_PAST_PROBLEMS.map((p) => ({
  ...p,
  grade: getGradeForSkill(p.skillId, p.difficulty),
}));

export const PAST_PROBLEMS_BY_ID = Object.fromEntries(
  PAST_PROBLEMS.map((p) => [p.id, p])
);

