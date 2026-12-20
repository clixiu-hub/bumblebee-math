# Bumble Bee Math · AMC 8 Studio

An interactive AMC 8 math competition preparation web app (sister studio to **Bumble Bee Chinese Studio / `yuwen-studio`**).

## Features

- **Daily Buzz (`#daily`)** — Personalized daily 6-question AMC 8 mission (2 Warm-Up, 2 Core, 1 Challenge, plus 1 targeted Similar Twin from recent mistakes), with streak and Honey Stars tracking.
- **Topics & Difficulty Explorer (`#practice`)** — 62 authentic past AMC 8 exam questions (2020–2024) categorized across all 6 official AMC 8 topics (*Arithmetic & Word Problems, Number Theory, Geometry, Counting & Probability, Algebra & Equations, Logic & Puzzles*) and 3 difficulty tiers (*Warm-Up #1–10, Core #11–18, Challenge #19–25*).
- **Unlimited Similar Twin Generator** — Every single past AMC 8 problem links 1-to-1 to a mathematically verified parameterized generator (62 generators total) that creates fresh twin problems with randomized numbers, dynamic SVG geometry diagrams, 5 distinct AMC choices `(A)–(E)`, 2 progressive hints, and custom worked solutions whenever a student misses a question or finishes a category.
- **Mistake Coach (`#mistakes`)** — Automatically logs missed questions, tracks topic accuracy, and offers a **2-in-a-row Similar Twin Mastery Drill** to turn mistakes into mastered patterns.
- **Timed Mock Exam (`#mock`)** — Realistic 10-question Sprint (16 min) and full 25-question AMC 8 Mock (40 min) with question navigator, flag-for-review, optional hidden timer, scratchpad canvas, and full solution review.

## Local Development

```bash
npm install
npm run test:math   # Verify all 62 past problems + 1,860 generated twin instances
npm run dev         # Start local dev server
npm run build       # Production build
```
