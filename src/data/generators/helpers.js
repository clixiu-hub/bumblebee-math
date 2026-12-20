// Math & choice-building utilities for AMC 8 similar-problem generators

export function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}

export function simplifyFrac(num, den) {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return [num / g, den / g];
}

export function formatFracLatex(num, den) {
  const [n, d] = simplifyFrac(num, den);
  if (d === 1) return `$${n}$`;
  return `$\\dfrac{${n}}{${d}}$`;
}

export function createRng(seed) {
  let s = (seed >>> 0) || ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

export function shuffle(rng, arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function comb(n, k) {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) {
    r = (r * (n - i + 1)) / i;
  }
  return Math.round(r);
}

export function factorial(n) {
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

export function countDivisors(n) {
  let count = 0;
  for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
      count += i * i === n ? 1 : 2;
    }
  }
  return count;
}

/**
 * Builds 5 strictly sorted, distinct numeric AMC-style choices.
 * @param {number} correctVal
 * @param {number[]} candidates - plausible distractor numbers
 * @param {(v: number) => string} formatter - defaults to `$v$`
 * @param {boolean} allowNegative
 */
export function buildNumericChoices(
  correctVal,
  candidates = [],
  formatter = (v) => `$${v}$`,
  allowNegative = false
) {
  const seen = new Set([Number(correctVal.toFixed(6))]);
  const vals = [correctVal];

  for (const c of candidates) {
    if (!Number.isFinite(c)) continue;
    if (!allowNegative && c < 0) continue;
    const key = Number(c.toFixed(6));
    if (!seen.has(key)) {
      seen.add(key);
      vals.push(c);
    }
    if (vals.length === 5) break;
  }

  // Fallback offsets if fewer than 5 unique candidates
  const isInt = Number.isInteger(correctVal);
  const step = isInt ? Math.max(1, Math.round(Math.abs(correctVal) * 0.08)) : 0.5;
  let k = 1;
  while (vals.length < 5) {
    for (const sign of [1, -1]) {
      const cand = isInt ? correctVal + sign * k * step : Number((correctVal + sign * k * step).toFixed(2));
      if (!allowNegative && cand < 0) continue;
      const key = Number(cand.toFixed(6));
      if (!seen.has(key)) {
        seen.add(key);
        vals.push(cand);
        if (vals.length === 5) break;
      }
    }
    k++;
  }

  vals.sort((a, b) => a - b);
  const answerIndex = vals.findIndex((v) => Math.abs(v - correctVal) < 1e-9);
  return {
    choices: vals.map(formatter),
    answerIndex,
  };
}

/**
 * Builds 5 strictly sorted, distinct fraction AMC-style choices.
 * @param {[number, number]} correctFrac
 * @param {Array<[number, number]>} candidates
 */
export function buildFractionChoices(correctFrac, candidates = []) {
  const norm = ([n, d]) => simplifyFrac(n, d);
  const cNorm = norm(correctFrac);
  const keyOf = ([n, d]) => `${n}/${d}`;
  const seen = new Set([keyOf(cNorm)]);
  const fracs = [cNorm];

  for (const raw of candidates) {
    if (!raw || raw[1] === 0) continue;
    const f = norm(raw);
    if (f[0] < 0) continue;
    const k = keyOf(f);
    if (!seen.has(k)) {
      seen.add(k);
      fracs.push(f);
    }
    if (fracs.length === 5) break;
  }

  let offset = 1;
  while (fracs.length < 5) {
    for (const dn of [offset, -offset]) {
      const f = norm([cNorm[0] + dn, cNorm[1]]);
      if (f[0] >= 0 && f[0] <= f[1] * 2) {
        const k = keyOf(f);
        if (!seen.has(k)) {
          seen.add(k);
          fracs.push(f);
          if (fracs.length === 5) break;
        }
      }
    }
    offset++;
  }

  fracs.sort((a, b) => a[0] / a[1] - b[0] / b[1]);
  const cKey = keyOf(cNorm);
  const answerIndex = fracs.findIndex((f) => keyOf(f) === cKey);
  return {
    choices: fracs.map(([n, d]) => formatFracLatex(n, d)),
    answerIndex,
  };
}

export const NAMES = [
  'Maya', 'Chloe', 'Leo', 'Noah', 'Aria', 'Ethan', 'Zoe', 'Liam', 'Hana', 'Owen', 'Nora', 'Sam',
];
