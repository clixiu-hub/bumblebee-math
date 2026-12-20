import {
  gcd,
  randInt,
  pick,
  comb,
  factorial,
  buildNumericChoices,
  buildFractionChoices,
} from './helpers.js';

// Geometry, Counting & Probability, and Logic parameterized AMC 8 twin generators
export const GENERATORS_PART_B = {
  // ======================= GEOMETRY =======================
  geo_nested_squares(rng) {
    const s1 = randInt(rng, 2, 5);
    const s2 = s1 + randInt(rng, 2, 4);
    const s3 = s2 + randInt(rng, 2, 3);
    const s4 = s3 + randInt(rng, 1, 3);
    const ans = s4 * s4 - s3 * s3 + s2 * s2 - s1 * s1;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 4,
      ans - 2,
      ans + 3,
      ans + 6,
      s4 * s4 - s3 * s3 + s2 * s2,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'easy',
      title: 'Nested Shaded Squares Twin',
      prompt: `Four squares of side lengths $${s1}, ${s2}, ${s3},$ and $${s4}$ units are stacked with their bottom-left corners aligned, alternating shaded and unshaded as shown. What is the area of the visible shaded region in square units?`,
      diagram: { type: 'nested-squares', sides: [s1, s2, s3, s4] },
      choices,
      answerIndex,
      hints: [
        'Find the area of each shaded L-shaped strip by subtracting the square directly inside it.',
        `Compute $(${s4}^2 - ${s3}^2) + (${s2}^2 - ${s1}^2)$.`,
      ],
      solution: `Outer shaded band: $${s4}^2 - ${s3}^2 = ${s4 * s4} - ${s3 * s3} = ${s4 * s4 - s3 * s3}$. Inner shaded band: $${s2}^2 - ${s1}^2 = ${s2 * s2} - ${s1 * s1} = ${s2 * s2 - s1 * s1}$. Total shaded area $= ${s4 * s4 - s3 * s3} + ${s2 * s2 - s1 * s1} = ${ans}$.`,
      takeaway: 'Alternating nested shapes add and subtract cleanly: $s_4^2 - s_3^2 + s_2^2 - s_1^2$.',
    };
  },

  geo_tilted_grid_logo(rng) {
    const unit = pick(rng, [1, 2, 3]);
    const squaresCount = pick(rng, [5, 9]);
    // Each tilted diamond has diagonal 2*unit => area = 2 * unit^2
    const eachArea = 2 * unit * unit;
    const ans = squaresCount * eachArea;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - eachArea,
      ans + eachArea,
      ans + 2 * unit,
      squaresCount * unit * unit,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'easy',
      title: 'Tilted Grid Logo Area',
      prompt: `A math club logo is shaped like an X built from $${squaresCount}$ identical tilted squares on a grid where each small grid square measures $${unit}\\text{ cm} \\times ${unit}\\text{ cm}$ (shown below for $5$ tilted squares). What is the area of the logo in square centimeters?`,
      diagram: { type: 'tilted-logo', armCount: squaresCount, unit },
      choices,
      answerIndex,
      hints: [
        `Each tilted square sits inside a $2 \\times 2$ block of grid squares (total area $4 \\times ${unit}^2 = ${4 * unit * unit}$) and covers exactly half of it.`,
        `Multiply the area of one tilted square ($${eachArea}$) by $${squaresCount}$.`,
      ],
      solution: `Each tilted square consists of $4$ right triangles with legs $${unit}$ and $${unit}$, so each has area $4 \\times \\frac{1}{2}(${unit})(${unit}) = ${eachArea}\\text{ cm}^2$. With $${squaresCount}$ congruent tilted squares, the total area is $${squaresCount} \\times ${eachArea} = ${ans}\\text{ cm}^2$.`,
      takeaway: 'Every diamond inscribed in a $2\\times 2$ grid block has half the area of that block.',
    };
  },

  geo_iced_cake_cube(rng) {
    const n = pick(rng, [3, 4, 5, 6]);
    // Top layer: 4*(n-2) edge pieces have 2 iced sides.
    // Remaining (n-1) layers: 4 corner pieces each have 2 iced sides.
    const topTwo = 4 * (n - 2);
    const lowerTwo = 4 * (n - 1);
    const ans = topTwo + lowerTwo;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      12 * (n - 2),
      ans - 4,
      ans + 4,
      4 * n,
      ans + 8,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'easy',
      title: 'Iced Birthday Cake Cube',
      prompt: `A cubic birthday cake measuring $${n} \\times ${n} \\times ${n}$ inches has frosting on its **top and four side faces**, with **no frosting on the bottom**. It is sliced into $${n * n * n}$ unit cubes ($1 \\times 1 \\times 1$). How many unit cubes have frosting on **exactly two** faces?`,
      diagram: { type: 'iced-cube', n },
      choices,
      answerIndex,
      hints: [
        `Count the top layer separately from the $${n - 1}$ lower layers!`,
        `Top layer has $4(${n} - 2) = ${topTwo}$ two-frosted edge cubes. Each of the $${n - 1}$ lower layers has $4$ two-frosted corner cubes.`,
      ],
      solution: `In the top layer, the $4$ corners have $3$ frosted faces, while the $4(${n} - 2) = ${topTwo}$ non-corner edge cubes have $2$ frosted faces. In each of the $${n - 1}$ lower layers, only the $4$ vertical corner cubes have $2$ frosted faces, giving $4(${n - 1}) = ${lowerTwo}$. Total: $${topTwo} + ${lowerTwo} = ${ans}$.`,
      takeaway: 'Slicing an un-bottomed cube into horizontal layers prevents missing the bottom corners!',
    };
  },

  geo_lines_hit_rect(rng) {
    // Rectangle [12, 14] x [yMin, yMax] and two lines through clean lattice points
    const configs = [
      { x1: 12, x2: 14, y1: 4, y2: 6, m1n: 1, m1d: 3, c2: 10, m2n: 1, m2d: 2, ans: 1, pt: '(12, 4)' },
      { x1: 12, x2: 15, y1: 4, y2: 5, m1n: 1, m1d: 3, c2: 12, m2n: 1, m2d: 2, ans: 3, pt: '(12,4), (15,5), and segment' },
      { x1: 10, x2: 12, y1: 5, y2: 7, m1n: 1, m1d: 2, c2: 9, m2n: 1, m2d: 2, ans: 1, pt: '(10, 5)' },
      { x1: 8, x2: 10, y1: 5, y2: 7, m1n: 1, m1d: 2, c2: 8, m2n: 1, m2d: 2, ans: 0, pt: 'none' },
      { x1: 12, x2: 14, y1: 3, y2: 5, m1n: 1, m1d: 4, c2: 10, m2n: 1, m2d: 2, ans: 1, pt: '(12, 3)' },
    ];
    // Pick ones with exact finite point count (0 or 1 or 2)
    const clean = configs.filter((c) => c.ans <= 2);
    const cfg = pick(rng, clean);
    const { choices, answerIndex } = buildNumericChoices(cfg.ans, [0, 1, 2, 3, 4]);
    return {
      topic: 'geometry',
      difficulty: 'easy',
      title: 'Lines & Axis-Aligned Rectangle',
      prompt: `A rectangle with sides parallel to the axes has opposite vertices at $(${cfg.x1}, ${cfg.y1})$ and $(${cfg.x2}, ${cfg.y2})$. Line $1$ passes through $(0, 0)$ and $(${cfg.m1d}, ${cfg.m1n})$. Line $2$ passes through $(0, ${cfg.c2})$ and $(${cfg.m2d}, ${cfg.c2 - cfg.m2n})$. How many points on the rectangle (boundary or interior) lie on at least one of the two lines?`,
      choices,
      answerIndex,
      hints: [
        `Write both equations: $y = \\frac{${cfg.m1n}}{${cfg.m1d}}x$ and $y = ${cfg.c2} - \\frac{${cfg.m2n}}{${cfg.m2d}}x$.`,
        `Evaluate both lines at $x = ${cfg.x1}$ and $x = ${cfg.x2}$ and check if $y$ lands inside $[${cfg.y1}, ${cfg.y2}]$.`,
      ],
      solution: `The rectangle occupies $${cfg.x1} \\le x \\le ${cfg.x2}$ and $${cfg.y1} \\le y \\le ${cfg.y2}$. Line $1$ is $y = \\frac{${cfg.m1n}}{${cfg.m1d}}x$, and Line $2$ is $y = ${cfg.c2} - \\frac{${cfg.m2n}}{${cfg.m2d}}x$. Checking $x \\in [${cfg.x1}, ${cfg.x2}]$, Line $2$ stays strictly below $y = ${cfg.y1}$, while Line $1$ ${cfg.ans === 0 ? 'stays strictly below the rectangle as well' : `just touches the single corner ${cfg.pt}`}. Hence there ${cfg.ans === 1 ? 'is $1$ point' : `are $${cfg.ans}$ points`}.`,
      takeaway: 'Because lines are monotonic, checking the left and right $x$-edges of a box tells you everything.',
    };
  },

  geo_coord_triangle_area(rng) {
    const ax = randInt(rng, 2, 6);
    const base = pick(rng, [4, 6, 8, 10]);
    const bx = ax + base;
    const y0 = randInt(rng, 3, 8);
    const h = randInt(rng, 3, 7);
    const area = (base * h) / 2;
    const cx = randInt(rng, 1, bx + 2);
    const ans = y0 + h;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'medium',
      title: 'Coordinate Triangle Area',
      prompt: `The vertices of $\\triangle ABC$ are $A(${ax}, ${y0})$, $B(${bx}, ${y0})$, and $C(${cx}, y)$ with $y > ${y0}$. If the area of $\\triangle ABC$ is $${area}$, what is the value of $y$?`,
      diagram: { type: 'coord-triangle', ax, bx, y0, cx, cy: ans },
      choices,
      answerIndex,
      hints: [
        `Since $A$ and $B$ both have $y = ${y0}$, segment $AB$ is a horizontal base of length $${bx} - ${ax} = ${base}$.`,
        `Solve $\\frac{1}{2}(${base})(y - ${y0}) = ${area}$ for $y$.`,
      ],
      solution: `Base $AB$ has length $${bx} - ${ax} = ${base}$, and height is $y - ${y0}$. Using $\\text{Area} = \\frac{1}{2}bh$: $\\frac{1}{2}(${base})(y - ${y0}) = ${area} \\Rightarrow y - ${y0} = ${h} \\Rightarrow y = ${ans}$.`,
      takeaway: 'Any point along the horizontal line $y = y_0 + h$ gives the exact same triangle area!',
    };
  },

  geo_concentric_sector(rng) {
    // Radii r1, r2, r3; total area = r3^2, half = r3^2/2; inner ring = r2^2 - r1^2
    // Need outerFrac = (r3^2/2 - (r2^2 - r1^2)) / (r3^2 - r2^2) to give clean degree angle!
    const configs = [
      { r1: 1, r2: 2, r3: 3, deg: 108 },
      { r1: 1, r2: 2, r3: 4, deg: 150 }, // half=8, ring=3, need 5 of 12 => 5/12*360=150
      { r1: 2, r2: 3, r3: 4, deg: 154 }, // skip non-integer
      { r1: 2, r2: 4, r3: 6, deg: 108 }, // scaled 1,2,3
      { r1: 1, r2: 3, r3: 5, deg: 101 }, // skip
      { r1: 2, r2: 3, r3: 5, deg: 168.75 }, // skip
      { r1: 3, r2: 4, r3: 5, deg: 220 }, // half=12.5, ring=7, need 5.5/9 -> skip
      { r1: 1, r2: 2, r3: 6, deg: 168.75 },
      { r1: 2, r2: 4, r3: 8, deg: 150 },
      { r1: 1, r2: 3, r3: 4, deg: 0 }, // half=8, ring=8 -> skip
    ].filter((c) => c.deg === 108 || c.deg === 150);
    // Add custom clean ratio: e.g. shaded is 1/2 of total, or inner disk + outer sector = 1/2
    const extra = [
      { r1: 1, r2: 2, r3: 4, deg: 150 },
      { r1: 2, r2: 4, r3: 6, deg: 108 },
      { r1: 2, r2: 4, r3: 8, deg: 150 },
      { r1: 3, r2: 6, r3: 9, deg: 108 },
    ];
    const cfg = pick(rng, extra);
    const total = cfg.r3 * cfg.r3;
    const innerRing = cfg.r2 * cfg.r2 - cfg.r1 * cfg.r1;
    const outerRing = cfg.r3 * cfg.r3 - cfg.r2 * cfg.r2;
    const need = total / 2 - innerRing;
    const { choices, answerIndex } = buildNumericChoices(cfg.deg, [
      90,
      108,
      120,
      135,
      144,
      150,
      160,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'medium',
      title: 'Concentric Rings & Central Angle',
      prompt: `Three concentric circles centered at $O$ have radii $${cfg.r1}, ${cfg.r2},$ and $${cfg.r3}$. The ring between radii $${cfg.r1}$ and $${cfg.r2}$ is completely shaded, and a sector of angle $\\angle BOC$ in the outer ring (between radii $${cfg.r2}$ and $${cfg.r3}$) is also shaded. If the total shaded area equals the total unshaded area, what is $\\angle BOC$ in degrees?`,
      diagram: { type: 'concentric-circles', radii: [cfg.r1, cfg.r2, cfg.r3], angleDeg: cfg.deg },
      choices,
      answerIndex,
      hints: [
        `The whole disk has area $${total}\\pi$, so the shaded area must be $${total / 2}\\pi$.`,
        `Subtract the inner shaded ring ($${innerRing}\\pi$) from $${total / 2}\\pi$, then divide by the outer ring area ($${outerRing}\\pi$) and multiply by $360^\\circ$.`,
      ],
      solution: `Total disk area is $${total}\\pi$, so half is $${total / 2}\\pi$. The middle ring has area $(${cfg.r2}^2 - ${cfg.r1}^2)\\pi = ${innerRing}\\pi$, leaving $${need}\\pi$ to be shaded in the outer ring of area $(${cfg.r3}^2 - ${cfg.r2}^2)\\pi = ${outerRing}\\pi$. Thus $\\angle BOC = \\frac{${need}}{${outerRing}} \\times 360^\\circ = ${cfg.deg}^\\circ$.`,
      takeaway: 'Cancel $\\pi$ everywhere—only ratios of $R^2 - r^2$ matter for sector angles!',
    };
  },

  geo_semicircle_rect(rng) {
    // Pythagorean triples (halfDA, height, radius):
    const triples = [
      { half: 3, h: 4, r: 5 },
      { half: 6, h: 8, r: 10 },
      { half: 5, h: 12, r: 13 },
      { half: 8, h: 15, r: 17 },
      { half: 9, h: 12, r: 15 },
      { half: 7, h: 24, r: 25 },
      { half: 12, h: 16, r: 20 },
    ];
    const t = pick(rng, triples);
    const da = 2 * t.half;
    const fd = t.r - t.half;
    const area = da * t.h;
    const { choices, answerIndex } = buildNumericChoices(area, [
      area - da,
      area + da,
      area + 2 * t.h,
      Math.round(area * 0.75),
      da * t.r,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'medium',
      title: 'Rectangle in a Semicircle',
      prompt: `Rectangle $ABCD$ is inscribed in a semicircle with diameter $\\overline{FE}$ as shown. Given $DA = ${da}$ and $FD = AE = ${fd}$, what is the area of rectangle $ABCD$?`,
      diagram: { type: 'semicircle-rect', da, fd },
      choices,
      answerIndex,
      hints: [
        `Find the semicircle’s radius: diameter $FE = ${fd} + ${da} + ${fd} = ${2 * t.r}$, so radius $= ${t.r}$.`,
        `From center $O$, triangle $ODC$ is a right triangle with $OD = ${t.half}$ and hypotenuse $OC = ${t.r}$. Use the Pythagorean theorem to find height $DC$!`,
      ],
      solution: `The diameter is $FE = ${fd} + ${da} + ${fd} = ${2 * t.r}$, giving radius $OC = ${t.r}$. The center $O$ bisects $DA$, so $OD = ${t.half}$. By the Pythagorean theorem, $DC = \\sqrt{${t.r}^2 - ${t.half}^2} = ${t.h}$. Thus the area of $ABCD$ is $${da} \\times ${t.h} = ${area}$.`,
      takeaway: 'Drawing the radius to a corner on the circle reveals a classic Pythagorean triple.',
    };
  },

  geo_midpoint_quad(rng) {
    const base = randInt(rng, 4, 9);
    const height = randInt(rng, 3, 7);
    const x0 = randInt(rng, -4, 1);
    const shift = randInt(rng, 1, 4);
    const pArea = base * height;
    const ans = 2 * pArea;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      pArea,
      ans + base,
      ans - height,
      4 * pArea,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'medium',
      title: 'Rectangle from Its Side Midpoints',
      prompt: `The midpoints of the four sides of a rectangle are $(${x0}, 0)$, $(${x0 + base}, 0)$, $(${x0 + base + shift}, ${height})$, and $(${x0 + shift}, ${height})$. What is the area of the rectangle?`,
      diagram: { type: 'midpoint-rect', base, height },
      choices,
      answerIndex,
      hints: [
        `Find the area of the parallelogram formed by the four midpoints: base $= ${base}$ and height $= ${height}$.`,
        'The midpoint quadrilateral of any rectangle always has exactly HALF the area of the rectangle!',
      ],
      solution: `The four midpoints form a parallelogram of base $(${x0 + base}) - (${x0}) = ${base}$ and height $${height}$, whose area is $${base} \\times ${height} = ${pArea}$. Because the $4$ corner right triangles cut off by the midpoints cover half the rectangle, the rectangle’s area is $2 \\times ${pArea} = ${ans}$.`,
      takeaway: 'Double the area of the midpoint parallelogram to recover the full rectangle’s area immediately.',
    };
  },

  geo_cube_equilateral(rng) {
    // Related 3D cube triangle counting: all equilateral triangles (8), or right triangles from P, or isosceles from P
    const mode = pick(rng, ['all_equilateral', 'face_diags_all', 'right_at_P']);
    if (mode === 'all_equilateral') {
      const ans = 8;
      const { choices, answerIndex } = buildNumericChoices(ans, [4, 6, 8, 12, 16]);
      return {
        topic: 'geometry',
        difficulty: 'hard',
        title: 'All Equilateral Triangles in a Cube',
        prompt: 'How many **total** equilateral triangles can be formed using three of the $8$ vertices of a cube?',
        diagram: { type: 'cube-vertices' },
        choices,
        answerIndex,
        hints: [
          'Every vertex of a cube belongs to $3$ equilateral triangles (formed by its $3$ face-diagonal neighbors).',
          'Multiply $8$ vertices $\\times 3$ triangles per vertex, then divide by $3$ because each triangle has $3$ vertices!',
        ],
        solution: 'Each of the $8$ vertices of a cube belongs to $\\binom{3}{2} = 3$ equilateral triangles (whose sides are face diagonals of length $\\sqrt{2}$). Since every equilateral triangle gets counted once at each of its $3$ vertices, there are $\\frac{8 \\times 3}{3} = 8$ distinct equilateral triangles in total (one opposite each corner of the cube!).',
        takeaway: 'Each corner of a cube slices off one equilateral triangle, giving $8$ equilateral triangles total.',
      };
    }
    // How many triangles using 3 vertices of a cube contain vertex P and have a right angle at P?
    // Edges from P: 3 mutually perpendicular (3 pairs). Plus edge + face diagonal on perpendicular face!
    // Wait: simpler & super clean: how many triangles using 3 vertices of a cube have all three sides equal to face diagonals, containing edge/vertex? Let's ask: how many triangles containing P have perimeter 2 + sqrt(2) (right isosceles on a face)?
    const ans = 3;
    const { choices, answerIndex } = buildNumericChoices(ans, [1, 2, 3, 4, 6]);
    return {
      topic: 'geometry',
      difficulty: 'hard',
      title: 'Right Isosceles Triangles at Vertex P',
      prompt: 'Consider cube $PQRSTUVW$ with edge length $1$. How many triangles formed by three vertices of the cube have a **$90^\\circ$ angle at vertex $P$** and legs of length $1$?',
      diagram: { type: 'cube-vertices' },
      choices,
      answerIndex,
      hints: [
        'Which vertices of the cube are distance $1$ away from $P$?',
        'There are $3$ edges meeting at $P$, all perpendicular to one another. Choose any $2$ of them!',
      ],
      solution: 'Exactly $3$ edges of length $1$ meet at vertex $P$, and every pair of them meets at a $90^\\circ$ angle. Choosing any $2$ of those $3$ neighboring vertices forms a $1$-$1$-$\\sqrt{2}$ right triangle with its right angle at $P$, giving $\\binom{3}{2} = 3$ triangles.',
      takeaway: 'Count from a fixed vertex using the $3$ mutually perpendicular edges meeting there.',
    };
  },

  geo_tape_roll(rng) {
    // outerD = 2R, innerD = 2r, thickness t -> L = pi*(R^2 - r^2)/t
    const configs = [
      { outerD: 6, innerD: 2, t: 0.02, R: 3, r: 1 }, // 8pi / 0.02 = 400pi ~ 1256 -> 1300
      { outerD: 4, innerD: 2, t: 0.01, R: 2, r: 1 }, // 3pi / 0.01 = 300pi ~ 942 -> 900
      { outerD: 6, innerD: 4, t: 0.025, R: 3, r: 2 }, // 5pi / 0.025 = 200pi ~ 628 -> 600
      { outerD: 8, innerD: 4, t: 0.02, R: 4, r: 2 }, // 12pi / 0.02 = 600pi ~ 1885 -> 1900
    ];
    const cfg = pick(rng, configs);
    const exact = (Math.PI * (cfg.R * cfg.R - cfg.r * cfg.r)) / cfg.t;
    const ans = Math.round(exact / 100) * 100;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 300,
      ans + 300,
      ans + 600,
      Math.max(200, ans - 600),
    ]);
    return {
      topic: 'geometry',
      difficulty: 'hard',
      title: 'Unrolling Ribbon Spool',
      prompt: `A roll of ribbon has outer diameter $${cfg.outerD}$ inches and is wound around a cardboard core of diameter $${cfg.innerD}$ inches. The ribbon is $${cfg.t}$ inches thick. When completely unrolled, approximately how long is the ribbon, rounded to the nearest $100$ inches?`,
      diagram: { type: 'tape-roll', outerD: cfg.outerD, innerD: cfg.innerD },
      choices,
      answerIndex,
      hints: [
        `Don’t forget to halve the diameters to get radii $R = ${cfg.R}$ and $r = ${cfg.r}$!`,
        `Equate the ring’s cross-section area $\\pi(${cfg.R}^2 - ${cfg.r}^2)$ to $\\text{thickness} \\times L = ${cfg.t} L$.`,
      ],
      solution: `The side cross-section of the wound ribbon is an annulus of radii $R = ${cfg.R}$ and $r = ${cfg.r}$, with area $\\pi(${cfg.R}^2 - ${cfg.r}^2) = ${cfg.R * cfg.R - cfg.r * cfg.r}\\pi$. Unrolled, its area is $${cfg.t}L$, so $L = \\frac{${cfg.R * cfg.R - cfg.r * cfg.r}\\pi}{${cfg.t}} \\approx ${Math.round(exact)}$ inches, which rounds to $${ans}$.`,
      takeaway: 'Conserve cross-sectional area: $\\text{ring area} = \\text{thickness} \\times \\text{unrolled length}$.',
    };
  },

  geo_two_mountains(rng) {
    const h1 = randInt(rng, 7, 11);
    const h2 = h1 + randInt(rng, 2, 5);
    const h = randInt(rng, 3, h1 - 2);
    const area = h1 * h1 + h2 * h2 - h * h;
    const { choices, answerIndex } = buildNumericChoices(h, [
      h - 2,
      h - 1,
      h + 1,
      h + 2,
    ]);
    return {
      topic: 'geometry',
      difficulty: 'hard',
      title: 'Overlapping Twin Mountain Peaks',
      prompt: `Two overlapping stained-glass mountain peaks stand on the same horizontal base. Each peak has a $90^\\circ$ top angle and $45^\\circ$ base angles. One peak is $${h1}$ feet high and the other is $${h2}$ feet high. If the combined artwork has area $${area}$ square feet, what is the height $h$ (in feet) of the point where the two mountains meet?`,
      diagram: { type: 'two-mountains', h1, h2, hOverlap: h },
      choices,
      answerIndex,
      hints: [
        'Each $45^\\circ$-$90^\\circ$-$45^\\circ$ mountain of height $x$ has base $2x$ and area $x^2$!',
        `Set $${h1}^2 + ${h2}^2 - h^2 = ${area}$ and solve for $h$.`,
      ],
      solution: `A $45^\\circ$-$90^\\circ$-$45^\\circ$ mountain of height $x$ has area $x^2$. The two mountains have areas $${h1}^2 = ${h1 * h1}$ and $${h2}^2 = ${h2 * h2}$, and their overlap is a smaller $45^\\circ$-$90^\\circ$-$45^\\circ$ triangle of height $h$ and area $h^2$. Thus $h^2 = ${h1 * h1} + ${h2 * h2} - ${area} = ${h * h}$, giving $h = ${h}$.`,
      takeaway: 'Use Area(union) = Area(A) + Area(B) - Area(overlap) together with the $x^2$ area rule!',
    };
  },

  geo_tiled_square_border(rng) {
    // n tiles, (n+1) borders; area ratio = p^2/q^2 -> side ratio = p/q
    // n*s / (n*s + (n+1)*d) = p/q => (q - p)*n*s = p*(n+1)*d => d/s = (q-p)*n / (p*(n+1))
    const configs = [
      { n: 9, p: 3, q: 4, pct: '56.25\\%', fracText: '\\frac{9}{16}' },
      { n: 15, p: 3, q: 4, pct: '56.25\\%', fracText: '\\frac{9}{16}' },
      { n: 19, p: 4, q: 5, pct: '64\\%', fracText: '\\frac{16}{25}' },
      { n: 14, p: 4, q: 5, pct: '64\\%', fracText: '\\frac{16}{25}' },
      { n: 11, p: 3, q: 5, pct: '36\\%', fracText: '\\frac{9}{25}' },
    ];
    const cfg = pick(rng, configs);
    const num = (cfg.q - cfg.p) * cfg.n;
    const den = cfg.p * (cfg.n + 1);
    const g = gcd(num, den);
    const ansFrac = [num / g, den / g];
    const { choices, answerIndex } = buildFractionChoices(ansFrac, [
      [cfg.q - cfg.p, cfg.p],
      [cfg.n, cfg.p * (cfg.n + 1)],
      [ansFrac[0] + 1, ansFrac[1]],
      [ansFrac[0], ansFrac[1] + 2],
      [cfg.q - cfg.p, cfg.q],
    ]);
    return {
      topic: 'geometry',
      difficulty: 'hard',
      title: 'Tiled Courtyard & Border Ratio',
      prompt: `A square courtyard is paved with $${cfg.n}^2 = ${cfg.n * cfg.n}$ shaded square tiles of side length $s$, with a uniform border of width $d$ surrounding every tile (as shown below for $n = 3$). If the shaded tiles cover $${cfg.fracText}$ of the courtyard’s total area, what is the ratio $\\dfrac{d}{s}$?`,
      diagram: { type: 'tile-border', n: 3 },
      choices,
      answerIndex,
      hints: [
        `One side of the full courtyard has $${cfg.n}$ tiles and $${cfg.n + 1}$ border strips: total length $${cfg.n}s + ${cfg.n + 1}d$.`,
        `Take square roots of the area ratio $${cfg.fracText}$ to get $\\frac{${cfg.n}s}{${cfg.n}s + ${cfg.n + 1}d} = \\frac{${cfg.p}}{${cfg.q}}$.`,
      ],
      solution: `Taking square roots of the area ratio gives the side-length ratio $\\frac{${cfg.n}s}{${cfg.n}s + ${cfg.n + 1}d} = \\frac{${cfg.p}}{${cfg.q}}$. Cross-multiplying: $${cfg.q * cfg.n}s = ${cfg.p * cfg.n}s + ${cfg.p * (cfg.n + 1)}d \\Rightarrow ${(cfg.q - cfg.p) * cfg.n}s = ${cfg.p * (cfg.n + 1)}d \\Rightarrow \\frac{d}{s} = \\frac{${ansFrac[0]}}{${ansFrac[1]}}$.`,
      takeaway: 'Count fenceposts ($n$ tiles have $n+1$ borders!) and take square roots of square area ratios.',
    };
  },

  geo_grid_line_cells(rng) {
    const scale = pick(rng, [100, 200, 500, 1000]);
    const [p, q] = pick(rng, [
      [2, 3],
      [3, 4],
      [3, 5],
      [4, 5],
      [2, 5],
      [5, 7],
    ]);
    const dx = p * scale;
    const dy = q * scale;
    const x0 = randInt(rng, 1, 3) * scale;
    const y0 = randInt(rng, 1, 3) * scale;
    const ans = dx + dy - scale;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      dx + dy,
      ans - scale,
      ans + scale,
      ans - Math.round(scale / 2),
      ans + Math.round(scale / 2),
    ]);
    return {
      topic: 'geometry',
      difficulty: 'hard',
      title: 'Graph Paper Diagonal Twin',
      prompt: `On giant graph paper, a line segment is drawn from $(${x0}, ${y0})$ to $(${x0 + dx}, ${y0 + dy})$. Every $1 \\times 1$ grid cell whose interior intersects the segment is colored in (like the $2 \\times 4$ example shown below). How many cells are colored?`,
      diagram: { type: 'grid-segment', dx: 2, dy: 4 },
      choices,
      answerIndex,
      hints: [
        `Find the shifts $\\Delta x = ${dx}$ and $\\Delta y = ${dy}$ and their greatest common divisor $\\gcd(${dx}, ${dy}) = ${scale}$.`,
        `Use the grid-diagonal formula: $\\Delta x + \\Delta y - \\gcd(\\Delta x, \\Delta y)$!`,
      ],
      solution: `The segment shifts by $\\Delta x = ${dx}$ and $\\Delta y = ${dy}$, which splits into $\\gcd(${dx}, ${dy}) = ${scale}$ identical $${p} \\times ${q}$ blocks. Each coprime $${p} \\times ${q}$ block passes through $${p} + ${q} - 1 = ${p + q - 1}$ cells, so the total is $${scale} \\times ${p + q - 1} = ${ans}$ cells.`,
      takeaway: 'A segment across an integer $a \\times b$ grid always enters $a + b - \\gcd(a, b)$ unit squares.',
    };
  },

  // ======================= COUNTING & PROBABILITY =======================
  cp_increasing_digits(rng) {
    const startH = pick(rng, [1, 2, 3]);
    const maxLead = startH + 1; // e.g., between 1000 and 1300 -> 12xx
    const firstDigit = startH;
    const secondDigit = startH + 1;
    const remainingPool = 9 - secondDigit; // digits from secondDigit+1 to 9
    const ans = comb(remainingPool, 2);
    const { choices, answerIndex } = buildNumericChoices(ans, [
      comb(remainingPool - 1, 2),
      comb(remainingPool + 1, 2),
      remainingPool * 2,
      ans - 3,
      ans + 4,
    ]);
    const lowBound = firstDigit * 1000 + 20;
    const highBound = firstDigit * 1000 + (secondDigit + 1) * 100;
    return {
      topic: 'counting',
      difficulty: 'easy',
      title: 'Strictly Increasing 4-Digit Numbers',
      prompt: `How many integers between $${lowBound}$ and $${highBound}$ have four distinct digits arranged in strictly increasing order from left to right?`,
      choices,
      answerIndex,
      hints: [
        `Since the number is between $${lowBound}$ and $${highBound}$ with strictly increasing digits, its first two digits MUST be $${firstDigit}$ and $${secondDigit}$.`,
        `Choose any $2$ distinct digits from the remaining $${remainingPool}$ digits $\\{${secondDigit + 1}, \\dots, 9\\}$: $\\binom{${remainingPool}}{2}$.`,
      ],
      solution: `The thousands digit is $${firstDigit}$, and the hundreds digit must be larger than $${firstDigit}$ yet smaller than $${secondDigit + 1}$, forcing it to be $${secondDigit}$. Any $2$ distinct digits chosen from $\\{${secondDigit + 1}, \\dots, 9\\}$ (${remainingPool} digits) form exactly one increasing pair, giving $\\binom{${remainingPool}}{2} = \\frac{${remainingPool} \\times ${remainingPool - 1}}{2} = ${ans}$ numbers.`,
      takeaway: 'Whenever digits must appear in increasing order, use combinations $\\binom{m}{k}$—order is already fixed!',
    };
  },

  cp_no_adjacent_pair(rng) {
    const n = pick(rng, [4, 5]);
    const total = factorial(n);
    const glued = factorial(n - 1) * 2;
    const ans = total - glued;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      glued,
      total,
      total - factorial(n - 1),
      Math.max(4, ans - 12),
      ans + 12,
    ]);
    return {
      topic: 'counting',
      difficulty: 'easy',
      title: 'Trophy Shelf Without Neighbors',
      prompt: `Hana has $${n}$ distinct stuffed animals—including a Bee and a Bear—to line up in a row on her desk. She does **not** want the Bee and the Bear sitting right next to each other. In how many ways can she arrange all $${n}$ stuffed animals?`,
      choices,
      answerIndex,
      hints: [
        `Start with all $${n}! = ${total}$ arrangements, then subtract the ones where Bee and Bear ARE next to each other.`,
        `Glue Bee and Bear into $1$ block: $(${n - 1})! \\times 2 = ${glued}$ arrangements have them together.`,
      ],
      solution: `There are $${n}! = ${total}$ total orderings. Treating Bee and Bear as a single block leaves $${n - 1}$ objects to arrange in $${n - 1}! = ${factorial(n - 1)}$ ways, times $2$ orders inside the block, giving $${glued}$ adjacent arrangements. Subtracting yields $${total} - ${glued} = ${ans}$.`,
      takeaway: 'Total minus Together ($n! - 2(n-1)!$) is the fastest way to separate one forbidden pair.',
    };
  },

  cp_branching_amounts(rng) {
    const start = randInt(rng, 1, 4);
    const add = pick(rng, [2, 3, 4, 5]);
    const days = 3;
    let set = new Set([start]);
    const history = [[...set]];
    for (let d = 0; d < days; d++) {
      const next = new Set();
      for (const v of set) {
        next.add(v + add);
        next.add(v * 2);
      }
      set = next;
      history.push([...set].sort((a, b) => a - b));
    }
    const ans = set.size;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 2,
      ans - 1,
      ans + 1,
      ans + 2,
      8,
    ]);
    return {
      topic: 'counting',
      difficulty: 'easy',
      title: 'Daily Allowance Tree',
      prompt: `On Monday morning, Sam has $\\$${start}$. Each day, Sam either earns $\\$${add}$ more or doubles the amount from the day before. How many **different** dollar amounts could Sam have on Thursday ($3$ days later)?`,
      choices,
      answerIndex,
      hints: [
        `Track the set of distinct amounts day by day: Mon $\\{${start}\\}$, then Tue, Wed, Thu.`,
        'Merge duplicates after each day so you don’t overcount!',
      ],
      solution: `Listing the distinct possible amounts each day:\n• Monday: $\\{${history[0].join(', ')}\\}$\n• Tuesday: $\\{${history[1].join(', ')}\\}$\n• Wednesday: $\\{${history[2].join(', ')}\\}$\n• Thursday: $\\{${history[3].join(', ')}\\}$\nThere are $${ans}$ distinct amounts.`,
      takeaway: 'Always deduplicate intermediate sets at each step of a branching tree.',
    };
  },

  cp_stair_hops_catalan(rng) {
    const steps = pick(rng, [4, 6, 8]);
    const catalan = { 4: 2, 6: 5, 8: 14 };
    const ans = catalan[steps];
    const half = steps / 2;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      comb(steps, half),
      ans - 1,
      ans + 1,
      ans + 2,
      ans * 2,
    ]);
    return {
      topic: 'counting',
      difficulty: 'medium',
      title: 'Staircase Hops Returning to Ground',
      prompt: `A honeybee hops up and down a staircase one step at a time, starting on the ground (step $0$) and never going below ground. In how many ways can the bee make exactly $${steps}$ hops and land back on the ground?`,
      choices,
      answerIndex,
      hints: [
        `The bee must make $${half}$ Up ($U$) hops and $${half}$ Down ($D$) hops, with at least as many $U$s as $D$s after every hop.`,
        `This is the $${half}$th Catalan number $C_{${half}} = \\frac{1}{${half + 1}}\\binom{${steps}}{${half}}$!`,
      ],
      solution: `Any valid sequence has $${half}$ $U$s and $${half}$ $D$s and never dips below $0$. The count is the $${half}$th Catalan number: $C_{${half}} = \\frac{1}{${half + 1}}\\binom{${steps}}{${half}} = \\frac{${comb(steps, half)}}{${half + 1}} = ${ans}$.`,
      takeaway: 'Catalan numbers $C_n = \\frac{1}{n+1}\\binom{2n}{n}$ count balanced walks ($1, 2, 5, 14, 42, \\dots$).',
    };
  },

  cp_beekeeper_gaps(rng) {
    const words = [
      { word: 'BEEKEEPER', rep: 'E', k: 5, others: 4, dupFactor: 1, ans: 24 },
      { word: 'BANANA', rep: 'A', k: 3, others: 3, dupFactor: 2, ans: 12 }, // wait: 3 A's, B,N,N: slots around B,N,N -> 4 slots choose 3 = 4, times 3!/2! = 3 -> 12!
      { word: 'MAMMAL', rep: 'M', k: 3, others: 3, dupFactor: 2, ans: 12 },
      { word: 'TARTAR', rep: 'T', k: 2, others: 4, dupFactor: 4, ans: 60 }, // skip too complex
      { word: 'PEPPER', rep: 'P', k: 3, others: 3, dupFactor: 2, ans: 12 },
      { word: 'REDEEMED', rep: 'E', k: 4, others: 4, dupFactor: 2, ans: 60 },
      { word: 'TEETHE', rep: 'E', k: 3, others: 3, dupFactor: 2, ans: 12 },
      { word: 'SEESAW', rep: 'S', k: 2, others: 4, dupFactor: 2, ans: 120 },
    ];
    // Clean exact forced-gap words (k repeated letters, k-1 distinct other letters)
    const forced = [
      { word: 'A B A C A D A', raw: 'ABACADA', rep: 'A', k: 4, others: 'B, C, D', m: 3, ans: 6 },
      { word: 'E B E K E P E R E', raw: 'BEEKEEPER', rep: 'E', k: 5, others: 'B, K, P, R', m: 4, ans: 24 },
      { word: 'O M O N O P O R O S O', raw: 'MONOPOROSO', rep: 'O', k: 5, others: 'M, N, P, R, S', m: 5, ans: 720 }, // 6 slots choose 5 = 6 * 5! = 720
      { word: 'A R A M A D A', raw: 'ARAMADA', rep: 'A', k: 4, others: 'R, M, D', m: 3, ans: 6 },
      { word: 'I N I T I A L I Z I', raw: 'M I S I P I T I K I', rep: 'I', k: 5, others: 'M, S, P, T', m: 4, ans: 24 },
    ];
    const cfg = pick(rng, [
      { word: 'ALABAMA', rep: 'A', k: 4, others: ['L', 'B', 'M'], ans: 6 },
      { word: 'CARAVAN', rep: 'A', k: 3, others: ['C', 'R', 'V', 'N'], ans: 240 }, // 5 slots choose 3 = 10 * 24 = 240
      { word: 'ABACADA', rep: 'A', k: 4, others: ['B', 'C', 'D'], ans: 6 },
      { word: 'BANANA', rep: 'A', k: 3, others: ['B', 'N', 'N'], ans: 12, dupNote: true },
      { word: 'BEEKEEPER', rep: 'E', k: 5, others: ['B', 'K', 'P', 'R'], ans: 24 },
    ]);
    const { choices, answerIndex } = buildNumericChoices(cfg.ans, [
      Math.max(1, Math.round(cfg.ans / 2)),
      cfg.ans * 2,
      cfg.ans + 6,
      Math.max(2, cfg.ans - 4),
    ]);
    const m = cfg.others.length;
    return {
      topic: 'counting',
      difficulty: 'medium',
      title: 'Separating Repeated Letters',
      prompt: `In how many distinct ways can the letters of **${cfg.word}** be rearranged so that no two **${cfg.rep}**’s appear next to each other?`,
      choices,
      answerIndex,
      hints: [
        `First place the $${m}$ non-${cfg.rep} letters (${cfg.others.join(', ')}), creating $${m + 1}$ possible gaps (including both ends) for the $${cfg.k}$ ${cfg.rep}’s.`,
        `Count ways to arrange the non-${cfg.rep} letters, then multiply by $\\binom{${m + 1}}{${cfg.k}}$ ways to choose gaps for the ${cfg.rep}’s!`,
      ],
      solution: `First arrange the $${m}$ non-${cfg.rep} letters (${cfg.others.join(', ')}): there are ${cfg.dupNote ? '$\\frac{3!}{2!} = 3$' : `$${m}! = ${factorial(m)}$`} distinct orderings. These $${m}$ letters create $${m + 1}$ gaps where the $${cfg.k}$ identical ${cfg.rep}’s can sit without touching, giving $\\binom{${m + 1}}{${cfg.k}} = ${comb(m + 1, cfg.k)}$ gap choices. Multiplying gives $${cfg.ans}$ arrangements.`,
      takeaway: 'Gap method: arrange the other items first, then choose slots from the $(m+1)$ gaps around them!',
    };
  },

  cp_chess_kings_grid(rng) {
    const size = pick(rng, [3, 4]);
    const totalSq = size * size;
    let ways = 0;
    for (let r1 = 0; r1 < size; r1++) {
      for (let c1 = 0; c1 < size; c1++) {
        for (let r2 = 0; r2 < size; r2++) {
          for (let c2 = 0; c2 < size; c2++) {
            if (Math.max(Math.abs(r1 - r2), Math.abs(c1 - c2)) > 1) ways++;
          }
        }
      }
    }
    const { choices, answerIndex } = buildNumericChoices(ways, [
      ways / 2,
      ways - 8,
      ways + 8,
      ways - 4,
      ways + 4,
    ]);
    return {
      topic: 'counting',
      difficulty: 'medium',
      title: 'Non-Attacking Kings on a Grid',
      prompt: `A chess king attacks all squares adjacent horizontally, vertically, or diagonally. In how many ways can a **white king** and a **black king** be placed on a $${size} \\times ${size}$ chessboard so that they do **not** attack each other?`,
      diagram: { type: 'king-grid', size },
      choices,
      answerIndex,
      hints: [
        `Split the white king’s $${totalSq}$ possible squares by symmetry: corners ($4$), edge squares ($${4 * (size - 2)}$), and interior squares ($${(size - 2) * (size - 2)}$).`,
        'For each type, subtract $1$ (occupied) and the number of attacked neighbors ($3$ for corner, $5$ for edge, $8$ for interior) from ' + `$${totalSq}$.`,
      ],
      solution: `By symmetry on a $${size} \\times ${size}$ board ($${totalSq}$ squares):\n• $4$ corners: each leaves $${totalSq} - 4 = ${totalSq - 4}$ safe squares $\\to ${4 * (totalSq - 4)}$.\n• $${4 * (size - 2)}$ edge squares: each leaves $${totalSq} - 6 = ${totalSq - 6}$ safe squares $\\to ${4 * (size - 2) * (totalSq - 6)}$.\n• $${(size - 2) * (size - 2)}$ interior squares: each leaves $${totalSq} - 9 = ${totalSq - 9}$ safe squares $\\to ${(size - 2) * (size - 2) * (totalSq - 9)}$.\nTotal: $${ways}$ placements.`,
      takeaway: 'Group grid squares into corners, edges, and interior—never check squares one by one!',
    };
  },

  cp_add_socks_prob(rng) {
    // Non-target socks = U; target initially = T0; target becomes pct% (e.g. 60% or 75% or 50%)
    const configs = [
      { g: 6, o: 12, p0: 18, pct: 60, add: 9 },
      { g: 8, o: 12, p0: 10, pct: 60, add: 20 },
      { g: 5, o: 7, p0: 12, pct: 75, add: 24 },
      { g: 4, o: 8, p0: 12, pct: 60, add: 6 },
      { g: 9, o: 6, p0: 10, pct: 50, add: 5 },
      { g: 6, o: 9, p0: 15, pct: 75, add: 30 },
    ];
    const cfg = pick(rng, configs);
    const unchanged = cfg.g + cfg.o;
    const newTotal = Math.round((unchanged * 100) / (100 - cfg.pct));
    const { choices, answerIndex } = buildNumericChoices(cfg.add, [
      cfg.add - 3,
      cfg.add + 3,
      cfg.add + 6,
      cfg.add * 2,
    ]);
    return {
      topic: 'counting',
      difficulty: 'medium',
      title: 'Adding Marbles to Hit a Target Chance',
      prompt: `A bag contains $${cfg.g}$ green marbles, $${cfg.p0}$ purple marbles, and $${cfg.o}$ orange marbles. After adding more purple marbles, the probability of randomly drawing a purple marble becomes $${cfg.pct}\\%$. How many purple marbles were added?`,
      choices,
      answerIndex,
      hints: [
        `The number of non-purple marbles stays constant at $${cfg.g} + ${cfg.o} = ${unchanged}$.`,
        `If purple is $${cfg.pct}\\%$, then those $${unchanged}$ non-purple marbles must be $${100 - cfg.pct}\\%$ of the new total!`,
      ],
      solution: `There are $${cfg.g} + ${cfg.o} = ${unchanged}$ non-purple marbles, which remain $${100 - cfg.pct}\\%$ of the new total. Thus the new total is $\\frac{${unchanged}}{${(100 - cfg.pct) / 100}} = ${newTotal}$ marbles. Since the bag started with $${unchanged + cfg.p0}$ marbles, $${newTotal} - ${unchanged + cfg.p0} = ${cfg.add}$ purple marbles were added.`,
      takeaway: 'Track the unchanged part! Its percentage tells you the new total instantly.',
    };
  },

  cp_min_overlap_sets(rng) {
    const configs = [
      { total: 15, n1: 3, d1: 5, n2: 2, d2: 3 }, // 9 and 10 -> min 4 -> 4/15
      { total: 20, n1: 3, d1: 4, n2: 3, d2: 5 }, // 15 and 12 -> min 7 -> 7/20
      { total: 24, n1: 5, d1: 8, n2: 2, d2: 3 }, // 15 and 16 -> min 7 -> 7/24
      { total: 18, n1: 2, d1: 3, n2: 5, d2: 9 }, // 12 and 10 -> min 4 -> 4/18 = 2/9
      { total: 12, n1: 3, d1: 4, n2: 2, d2: 3 }, // 9 and 8 -> min 5 -> 5/12
    ];
    const cfg = pick(rng, configs);
    const a = (cfg.total * cfg.n1) / cfg.d1;
    const b = (cfg.total * cfg.n2) / cfg.d2;
    const overlap = a + b - cfg.total;
    const ansFrac = [overlap, cfg.total];
    const { choices, answerIndex } = buildFractionChoices(ansFrac, [
      [0, 1],
      [overlap - 1, cfg.total],
      [overlap + 1, cfg.total],
      [Math.min(a, b), cfg.total],
    ]);
    return {
      topic: 'counting',
      difficulty: 'hard',
      title: 'Minimum Overlap of Two Traits',
      prompt: `A library shelf holds $${cfg.total}$ books. Of these, $\\dfrac{${cfg.n1}}{${cfg.d1}}$ are hardcover and $\\dfrac{${cfg.n2}}{${cfg.d2}}$ are mysteries. What is the **least** possible fraction of the books on the shelf that are hardcover mysteries?`,
      choices,
      answerIndex,
      hints: [
        `Compute exact counts: $${a}$ hardcover books and $${b}$ mystery books out of $${cfg.total}$.`,
        `By Inclusion-Exclusion, the overlap is at least $${a} + ${b} - ${cfg.total} = ${overlap}$.`,
      ],
      solution: `There are $\\frac{${cfg.n1}}{${cfg.d1}} \\cdot ${cfg.total} = ${a}$ hardcover books (leaving $${cfg.total - a}$ paperbacks) and $\\frac{${cfg.n2}}{${cfg.d2}} \\cdot ${cfg.total} = ${b}$ mysteries. Even if all $${cfg.total - a}$ paperbacks are mysteries, at least $${b} - ${cfg.total - a} = ${overlap}$ mysteries must be hardcover. The minimum fraction is $\\frac{${overlap}}{${cfg.total}}$.`,
      takeaway: 'Minimum overlap $= |A| + |B| - |\\text{Total}|$ (when positive).',
    };
  },

  cp_awards_surjection(rng) {
    // n distinct awards to 3 students, each >= 1: 3^n - 3*2^n + 3
    const n = pick(rng, [4, 5, 6]);
    const ans = Math.pow(3, n) - 3 * Math.pow(2, n) + 3;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      Math.pow(3, n),
      ans - 30,
      ans + 30,
      Math.pow(3, n) - 3 * Math.pow(2, n),
      ans + 60,
    ]);
    return {
      topic: 'counting',
      difficulty: 'hard',
      title: 'Distributing Distinct Prizes',
      prompt: `$${n}$ different math ribbons are to be awarded to $3$ finalists so that **every finalist receives at least one ribbon**. In how many different ways can the ribbons be distributed?`,
      choices,
      answerIndex,
      hints: [
        `Without restrictions, each of the $${n}$ ribbons goes to any of $3$ finalists in $3^{${n}} = ${Math.pow(3, n)}$ ways.`,
        `Use Inclusion-Exclusion: $3^{${n}} - 3 \\cdot 2^{${n}} + 3$.`,
      ],
      solution: `Unrestricted distributions: $3^{${n}} = ${Math.pow(3, n)}$. Subtract ways where a chosen finalist gets none: $3 \\cdot 2^{${n}} = ${3 * Math.pow(2, n)}$. Add back the $3$ distributions where one finalist gets all $${n}$ ribbons (subtracted twice). Total: $${Math.pow(3, n)} - ${3 * Math.pow(2, n)} + 3 = ${ans}$.`,
      takeaway: 'Surjections onto $3$ recipients always follow $3^n - 3\\cdot 2^n + 3$.',
    };
  },

  cp_cricket_hops(rng) {
    // m leaves, k hops, return to start
    const configs = [
      { m: 3, k: 4 }, // 1->0->1/2->1/4->3/8
      { m: 4, k: 3 }, // 1->0->1/3->2/9
      { m: 4, k: 4 }, // 7/27
      { m: 5, k: 3 }, // 1->0->1/4->3/16
    ];
    const cfg = pick(rng, configs);
    // Exact rational recursion: p_t = (1 - p_{t-1}) / (m - 1)
    let num = 1;
    let den = 1;
    const stepsText = ['p_0 = 1'];
    for (let t = 1; t <= cfg.k; t++) {
      num = den - num;
      den = den * (cfg.m - 1);
      const g = gcd(num, den);
      num /= g;
      den /= g;
      stepsText.push(`p_${t} = \\frac{${num}}{${den}}`);
    }
    const ansFrac = [num, den];
    const { choices, answerIndex } = buildFractionChoices(ansFrac, [
      [1, cfg.m],
      [num + 1, den],
      [Math.max(1, num - 1), den],
      [1, cfg.m - 1],
    ]);
    return {
      topic: 'counting',
      difficulty: 'hard',
      title: 'Hopping Frog Return Probability',
      prompt: `A frog sits on one of $${cfg.m}$ lily pads. On each hop, it jumps randomly to one of the other $${cfg.m - 1}$ pads with equal probability. After $${cfg.k}$ hops, what is the probability that the frog is back on its starting lily pad?`,
      choices,
      answerIndex,
      hints: [
        `Let $p_t$ be the probability of being at the starting pad after $t$ hops ($p_0 = 1, p_1 = 0$).`,
        `From any other pad (chance $1 - p_{t-1}$), the frog lands back on start with chance $\\frac{1}{${cfg.m - 1}}$, so $p_t = \\frac{1 - p_{t-1}}{${cfg.m - 1}}$!`,
      ],
      solution: `Using the symmetry recursion $p_t = \\frac{1 - p_{t-1}}{${cfg.m - 1}}$: $${stepsText.join(',\\; ')}$. So after $${cfg.k}$ hops, the probability is $\\frac{${num}}{${den}}$.`,
      takeaway: 'Symmetry collapses all non-starting states into one, giving a super fast $1$-line recursion!',
    };
  },

  cp_airplane_seats(rng) {
    // R rows of 3 seats, E empty seats (E = 3 or 4), prob 2 adjacent empty seats exist
    const configs = [
      { rows: 3, empty: 3 }, // total C(9,3)=84; bad: (1,1,1)->27, (2,1,0)->3*2*3=18 => 45 bad => good=39/84 = 13/28
      { rows: 4, empty: 3 }, // total C(12,3)=220; bad: (1,1,1,0)->4*27=108, (2,1,0,0)->4*3*3=36 => 144 bad => good=76/220 = 19/55
      { rows: 3, empty: 2 }, // total C(9,2)=36; good=3*2=6 => 6/36 = 1/6
      { rows: 4, empty: 4 }, // 20/33
    ];
    const cfg = pick(rng, configs);
    const totalSeats = cfg.rows * 3;
    const boarded = totalSeats - cfg.empty;
    const totalWays = comb(totalSeats, cfg.empty);
    // Compute bad ways (each row gets 0 (1 way), 1 (3 ways), or 2 non-adj ends (1 way))
    let bad = 0;
    function dfs(rowIdx, left) {
      if (rowIdx === cfg.rows) {
        if (left === 0) bad += 1;
        return;
      }
      // 0 empty in this row
      dfs(rowIdx + 1, left);
      // 1 empty in this row (3 choices)
      if (left >= 1) {
        const before = bad;
        dfs(rowIdx + 1, left - 1);
        bad = before + 3 * (bad - before);
      }
      // 2 non-adjacent empty in this row (1 choice: both ends)
      if (left >= 2) {
        dfs(rowIdx + 1, left - 2);
      }
    }
    dfs(0, cfg.empty);
    const good = totalWays - bad;
    const g = gcd(good, totalWays);
    const ansFrac = [good / g, totalWays / g];
    const { choices, answerIndex } = buildFractionChoices(ansFrac, [
      [bad, totalWays],
      [good + 3, totalWays],
      [Math.max(1, good - 3), totalWays],
      [1, 2],
    ]);
    return {
      topic: 'counting',
      difficulty: 'hard',
      title: 'Adjacent Empty Seats on a Train',
      prompt: `A mini-train car has $${cfg.rows}$ rows with $3$ seats in each row ($${totalSeats}$ seats total). $${boarded}$ passengers have already taken random seats (every set of occupied seats equally likely). Two best friends board next. What is the probability that there are $2$ adjacent empty seats in the same row for them?`,
      choices,
      answerIndex,
      hints: [
        `Count the $${cfg.empty}$ empty seats instead of the $${boarded}$ occupied seats: $\\binom{${totalSeats}}{${cfg.empty}} = ${totalWays}$ total sets.`,
        `Use complementary counting! Count layouts with NO two adjacent empty seats (each row can have $0$ empty [$1$ way], $1$ empty [$3$ ways], or $2$ end seats empty [$1$ way]).`,
      ],
      solution: `There are $\\binom{${totalSeats}}{${cfg.empty}} = ${totalWays}$ equally likely sets of $${cfg.empty}$ empty seats. Counting sets with no adjacent empty pair in any row gives $${bad}$ bad layouts. Therefore $${totalWays} - ${bad} = ${good}$ layouts have an adjacent pair, for a probability of $\\frac{${good}}{${totalWays}} = \\frac{${ansFrac[0]}}{${ansFrac[1]}}$.`,
      takeaway: 'Switch to counting the smaller group (empty seats) and subtract the "no adjacent pair" complement!',
    };
  },

  // ======================= LOGIC & PUZZLES =======================
  logic_hex_dot_pattern(rng) {
    const target = pick(rng, [4, 5, 6]);
    // Centered hexagonal number H(n) = 1 + 3*n*(n-1)
    const ans = 1 + 3 * target * (target - 1);
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 6,
      ans + 6,
      ans - 2,
      ans + 4,
      target * target * 2,
    ]);
    return {
      topic: 'logic',
      difficulty: 'easy',
      title: 'Honeycomb Dot Sequence',
      prompt: `Hexagons of dots grow outward ring by ring: the first three hexagons contain $1$, $7$, and $19$ dots (as shown below). Continuing this pattern, how many dots are in the **$${target}$th** hexagon?`,
      diagram: { type: 'hex-dots', rings: 3 },
      choices,
      answerIndex,
      hints: [
        'Each new ring adds $6$ more dots than the ring before it: $+6, +12, +18, +24, \\dots$',
        `Add up $1 + 6 + 12 + \\cdots + ${6 * (target - 1)}$.`,
      ],
      solution: `Ring $1$ has $1$ dot, and each new ring $k$ adds $6(k-1)$ dots. Summing up to hexagon $${target}$: $1 + 6(1 + 2 + \\cdots + ${target - 1}) = 1 + 6 \\cdot \\frac{${target - 1} \\cdot ${target}}{2} = 1 + ${3 * target * (target - 1)} = ${ans}$ dots.`,
      takeaway: 'Centered hexagonal numbers follow $H_n = 1 + 3n(n-1)$ ($1, 7, 19, 37, 61, 91, \\dots$).',
    };
  },

  logic_train_seating(rng) {
    const scenarios = [
      {
        names: ['Amy', 'Ben', 'Cara', 'Dan', 'Eli'],
        clues: [
          'Eli sat in the first car (car $1$).',
          'Cara sat directly behind Ben.',
          'Amy sat in one of the cars behind Cara.',
          'At least one person sat between Dan and Amy.',
        ],
        // Car 1: Eli. Remaining 2,3,4,5. [Ben, Cara] needs Amy behind -> (2,3) or (3,4).
        // If (2,3), Amy & Dan in 4,5 -> adjacent (contradiction!).
        // Wait: if (3,4), Amy must be in 5, Dan in 2 -> cars 2 and 5 have 2 people between! Valid!
        // Order: 1:Eli, 2:Dan, 3:Ben, 4:Cara, 5:Amy. Middle (car 3) = Ben!
        ansIdx: 1,
        explanation:
          'Eli is in car $1$. If (Ben, Cara) sat in cars $(2, 3)$, then Amy and Dan would sit in cars $4$ and $5$ right next to each other—contradiction! Thus Ben is in car $3$, Cara in car $4$, Amy in car $5$, and Dan in car $2$. Ben sits in the middle car.',
      },
      {
        names: ['Fiona', 'Gabe', 'Hana', 'Ivan', 'Jude'],
        clues: [
          'Jude sat in the last car (car $5$).',
          'Gabe sat directly behind Fiona.',
          'Hana sat in one of the cars in front of Gabe.',
          'At least one person sat between Ivan and Hana.',
        ],
        // Car 5: Jude. [Fiona, Gabe] in (2,3) -> Hana=1, Ivan=4 (2 people between!). Middle=Gabe!
        ansIdx: 1,
        explanation:
          'Jude is in car $5$. (Fiona, Gabe) cannot be in $(1, 2)$ since Hana is ahead of Gabe, and cannot be in $(3, 4)$ since then Hana and Ivan would sit adjacent in $(1, 2)$. Thus Fiona is in car $2$, Gabe in car $3$, Hana in car $1$, and Ivan in car $4$. Gabe sits in car $3$.',
      },
    ];
    const sc = pick(rng, scenarios);
    return {
      topic: 'logic',
      difficulty: 'easy',
      title: 'Five-Car Train Logic Twin',
      prompt: `${sc.names.slice(0, 4).join(', ')}, and ${sc.names[4]} rode a $5$-car train (one person per car, numbered $1$ to $5$ from front to back):\n${sc.clues.map((c) => `• ${c}`).join('\n')}\nWho sat in the middle car (car $3$)?`,
      choices: sc.names,
      answerIndex: sc.ansIdx,
      hints: [
        'Draw $5$ boxes and place the fixed person first.',
        'Test the two possible adjacent spots for the glued pair and rule out the one that forces the separated pair to sit next to each other!',
      ],
      solution: sc.explanation,
      takeaway: 'Place fixed anchors first, then test the glued pair against the "not adjacent" clue.',
    };
  },

  logic_pasta_bites(rng) {
    const biteLen = randInt(rng, 2, 5);
    const pieces = randInt(rng, 7, 14);
    const remLen = randInt(rng, 11, 25);
    const bites = pieces - 1;
    const ans = bites * biteLen + remLen;
    const { choices, answerIndex } = buildNumericChoices(ans, [
      pieces * biteLen + remLen,
      (pieces - 2) * biteLen + remLen,
      ans - 3,
      ans + 3,
    ]);
    return {
      topic: 'logic',
      difficulty: 'medium',
      title: 'Ribbon Snips Invariant',
      prompt: `A crafter starts with one long ribbon. Each snip removes a $${biteLen}$-inch section from the **middle** of one piece (splitting that piece into two). After several snips, there are $${pieces}$ pieces left with a combined length of $${remLen}$ inches. How long was the original ribbon, in inches?`,
      choices,
      answerIndex,
      hints: [
        'Each snip from the middle increases the number of ribbon pieces by exactly $1$.',
        `Going from $1$ piece to $${pieces}$ pieces requires $${bites}$ snips!`,
      ],
      solution: `Each middle snip turns $1$ piece into $2$, adding $+1$ piece. Reaching $${pieces}$ pieces from $1$ piece took $${pieces} - 1 = ${bites}$ snips, removing $${bites} \\times ${biteLen} = ${bites * biteLen}$ inches. Adding the $${remLen}$ inches remaining gives $${bites * biteLen} + ${remLen} = ${ans}$ inches.`,
      takeaway: 'Count operations via the piece-count invariant: $k$ cuts always create $k + 1$ pieces.',
    };
  },

  logic_tiling_parity(rng) {
    // 3 x cols (odd cols >= 5): 2x2, 1x4, 1x1 tiles.
    // Total cells = 3*cols. Each large tile covers 4 cells, and covers EVEN cells per row.
    // So min unit tiles >= 3 and congruent to (3*cols) mod 4.
    const cols = pick(rng, [5, 7, 9, 11]);
    const total = 3 * cols;
    const rem = total % 4;
    // Smallest integer >= 3 congruent to rem (mod 4)
    let minUnits = rem;
    while (minUnits < 3) minUnits += 4;
    const { choices, answerIndex } = buildNumericChoices(minUnits, [1, 2, 3, 4, 5, 6, 7]);
    return {
      topic: 'logic',
      difficulty: 'medium',
      title: 'Minimum 1×1 Tiles on a 3-Row Board',
      prompt: `A $3 \\times ${cols}$ rectangle is tiled without overlap using $2 \\times 2$, $1 \\times 4$, and $1 \\times 1$ tiles. What is the **minimum** possible number of $1 \\times 1$ tiles needed?`,
      diagram: { type: 'tiling-grid', rows: 3, cols },
      choices,
      answerIndex,
      hints: [
        `Each larger tile covers $4$ squares, so the number of $1 \\times 1$ tiles must have the same remainder mod $4$ as $3 \\times ${cols} = ${total}$ (remainder $${rem}$).`,
        `Because the board is only $3$ rows tall, every $1 \\times 4$ tile lies horizontally. So every larger tile covers an EVEN number of cells in each row—yet each row has $${cols}$ (odd) cells!`,
      ],
      solution: `Total area is $3 \\times ${cols} = ${total} \\equiv ${rem} \\pmod{4}$, so the number of $1 \\times 1$ tiles must be $\\equiv ${rem} \\pmod{4}$. Since no $1 \\times 4$ tile fits vertically in $3$ rows, every $2 \\times 2$ and $1 \\times 4$ tile covers an even number of cells ($0, 2,$ or $4$) in each row. Because each of the $3$ rows has odd length $${cols}$, each row requires at least one $1 \\times 1$ tile ($\\ge 3$ total). The smallest integer $\\ge 3$ congruent to $${rem} \\pmod{4}$ is $${minUnits}$.`,
      takeaway: 'Pair area modulo $4$ with row parity to lock down tiling minimums!',
    };
  },

  logic_doubling_trees(rng) {
    const oddSeed = pick(rng, [7, 9, 11, 13, 15]);
    // T2 = oddSeed => T1 = 2*s, T3 = 2*s. Sum of first 3 = 5s.
    // Possible (T4, T5) from 2s:
    //   (s, 2s)  -> total 8s  -> avg 1.6s
    //   (4s, 2s) -> total 11s -> avg 2.2s
    //   (4s, 8s) -> total 17s -> avg 3.4s
    const cases = [
      { pair: [oddSeed, 2 * oddSeed], total: 8 * oddSeed },
      { pair: [4 * oddSeed, 2 * oddSeed], total: 11 * oddSeed },
      { pair: [4 * oddSeed, 8 * oddSeed], total: 17 * oddSeed },
    ];
    // Pick one case whose tenths digit is unique among the 3 (always unique since 8, 11, 17 mod 5 are 3, 1, 2 -> distinct tenths digits!)
    const chosen = pick(rng, cases);
    const avg = chosen.total / 5;
    const tenths = Math.round((avg * 10) % 10);
    const { choices, answerIndex } = buildNumericChoices(
      avg,
      [
        Number((avg - 2).toFixed(1)),
        Number((avg + 2).toFixed(1)),
        Number((avg + 5).toFixed(1)),
        Number((avg - 4).toFixed(1)),
      ],
      (v) => `$${v.toFixed(1)}$`
    );
    return {
      topic: 'logic',
      difficulty: 'hard',
      title: 'Doubling-or-Halving Tree Row',
      prompt: `Five trees stand in a row with integer heights $T_1, T_2, T_3, T_4, T_5$ (in meters). Every tree is either **twice** as tall or **half** as tall as each neighboring tree. We know $T_2 = ${oddSeed}\\text{ m}$ and the average height of the five trees ends in **$.${tenths}\\text{ m}$**. What is the average height of the five trees?`,
      choices,
      answerIndex,
      hints: [
        `Because $${oddSeed}$ is odd and heights are integers, $T_1$ and $T_3$ must both be $2 \\times ${oddSeed} = ${2 * oddSeed}$!`,
        `List the only $3$ integer options for $(T_4, T_5)$ starting from $T_3 = ${2 * oddSeed}$, divide each total by $5$, and match the tenths digit $.${tenths}$!`,
      ],
      solution: `Since $T_2 = ${oddSeed}$ is odd, $T_1 = T_3 = ${2 * oddSeed}$ (sum of first three $= ${5 * oddSeed}$). From $T_3 = ${2 * oddSeed}$, the $3$ possible pairs $(T_4, T_5)$ give totals $${cases[0].total}, ${cases[1].total},$ and $${cases[2].total}$, with averages $${(cases[0].total / 5).toFixed(1)}, ${(cases[1].total / 5).toFixed(1)},$ and $${(cases[2].total / 5).toFixed(1)}$. Only $${avg.toFixed(1)}$ ends in $.${tenths}$.`,
      takeaway: 'An odd integer forces both neighbors in a $\\times 2 / \\div 2$ chain to double!',
    };
  },

  logic_collatz_backwards(rng) {
    const steps = pick(rng, [5, 6, 7]);
    let set = new Set([1]);
    for (let i = 0; i < steps; i++) {
      const next = new Set();
      for (const m of set) {
        next.add(2 * m);
        if ((m - 1) % 3 === 0) {
          const cand = (m - 1) / 3;
          if (cand > 0 && cand % 2 === 1) {
            next.add(cand);
          }
        }
      }
      set = next;
    }
    const vals = [...set].sort((a, b) => a - b);
    const ans = vals.reduce((a, b) => a + b, 0);
    const { choices, answerIndex } = buildNumericChoices(ans, [
      ans - 1,
      ans + 1,
      ans - 8,
      ans + 6,
      ans - 4,
    ]);
    return {
      topic: 'logic',
      difficulty: 'hard',
      title: 'Reverse Number Machine',
      prompt: `A machine transforms a positive integer $n$ to $\\frac{n}{2}$ if $n$ is even, or to $3n + 1$ if $n$ is odd. After applying the machine **$${steps}$ times** starting from a positive integer $N$, the final output is $1$. What is the **sum** of all possible starting values $N$?`,
      choices,
      answerIndex,
      hints: [
        `Work backwards $${steps}$ times starting from $\\{1\\}$!`,
        'Going backwards from $m$, you can always reach $2m$, and you can also reach $\\frac{m-1}{3}$ ONLY when it is a positive ODD integer!',
      ],
      solution: `Reversing the rule step by step from $\\{1\\}$ for $${steps}$ steps produces the possible starting set $\\{${vals.join(', ')}\\}$. Their sum is $${vals.join(' + ')} = ${ans}$.`,
      takeaway: 'Check both parity AND positivity whenever reversing a piecewise rule!',
    };
  },

  logic_bus_catchup(rng) {
    // Bus drives d mins, waits w mins (cycle = d+w). Walker takes walk mins per stop.
    // Bus starts gap stops behind walker.
    const configs = [
      { d: 2, w: 1, walk: 5, gap: 3 }, // 2022 AMC 8 #22 -> 17
      { d: 2, w: 1, walk: 4, gap: 2 }, // t=4: walker@3, bus@1 (not 2) -> walk; t=8: walker@4, bus@2.67 (left 2, arr 3 at 8!) -> wait! arr 4 at 11? Let's simulate cleanly!
      { d: 3, w: 1, walk: 6, gap: 2 },
      { d: 2, w: 1, walk: 6, gap: 3 },
      { d: 3, w: 1, walk: 7, gap: 2 },
    ];
    const cfg = pick(rng, configs);
    const cycle = cfg.d + cfg.w;
    // Bus departs stop k at time k * cycle, arrives at stop k (k>=1) at time k * cycle - cfg.w.
    // Walker arrives at stop (gap + j) at time j * walk (for j = 1, 2, ...).
    // Rule: when walker reaches stop S at time t, if bus has ALREADY ARRIVED at stop S-1 (i.e., t >= (S-1)*cycle - cfg.w), walker waits until bus arrives at stop S (time S*cycle - cfg.w)!
    let boardTime = 0;
    let waitStop = 0;
    let waitAtT = 0;
    for (let j = 1; j <= 20; j++) {
      const t = j * cfg.walk;
      const walkerStop = cfg.gap + j;
      const busArrivePrev = (walkerStop - 1) * cycle - cfg.w;
      if (t >= busArrivePrev) {
        waitStop = walkerStop;
        waitAtT = t;
        boardTime = walkerStop * cycle - cfg.w;
        break;
      }
    }
    const { choices, answerIndex } = buildNumericChoices(boardTime, [
      boardTime - 2,
      boardTime + 2,
      boardTime + 3,
      boardTime + 5,
    ]);
    return {
      topic: 'logic',
      difficulty: 'hard',
      title: 'Catching the Neighborhood Shuttle',
      prompt: `A shuttle takes $${cfg.d}$ minutes to drive from one stop to the next and waits $${cfg.w}$ minute at each stop. Maya takes $${cfg.walk}$ minutes to walk from one stop to the next. Whenever Maya reaches a stop, if the shuttle is already at or past the previous stop, she waits for it; otherwise she keeps walking. Both leave their stops at the same time in the same direction, with the shuttle $${cfg.gap}$ stops behind Maya. After how many minutes will Maya board the shuttle?`,
      choices,
      answerIndex,
      hints: [
        `The shuttle completes one stop every $${cycle}$ minutes, arriving at stop $k$ at minute $${cycle}k - ${cfg.w}$.`,
        `Check where the shuttle is each time Maya reaches a new stop ($t = ${cfg.walk}, ${2 * cfg.walk}, \\dots$).`,
      ],
      solution: `Number the shuttle’s starting stop $0$ and Maya’s starting stop $${cfg.gap}$. The shuttle arrives at stop $k$ at minute $${cycle}k - ${cfg.w}$ and departs at $${cycle}k$. Tracking Maya every $${cfg.walk}$ minutes, at $t = ${waitAtT}$ she reaches stop $${waitStop}$, while the shuttle reached stop $${waitStop - 1}$ at minute $${(waitStop - 1) * cycle - cfg.w} \\le ${waitAtT}$. So Maya waits at stop $${waitStop}$ and boards when the shuttle arrives at minute $${cycle}(${waitStop}) - ${cfg.w} = ${boardTime}$.`,
      takeaway: 'Write an explicit formula for arrival times ($\\text{cycle}\\cdot k - w$) to trace step-by-step catches cleanly.',
    };
  },
};
