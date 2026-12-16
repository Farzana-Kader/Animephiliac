import { primesUpTo } from "./primes";

/**
 * Even Bernoulli numbers B_2 ... B_20, used by the Euler–Maclaurin approximation.
 */
const EVEN_BERNOULLI = [
  1 / 6,
  -1 / 30,
  1 / 42,
  -1 / 30,
  5 / 66,
  -691 / 2730,
  7 / 6,
  -3617 / 510,
  43867 / 798,
  -174611 / 330,
];

const FACTORIALS = EVEN_BERNOULLI.map((_, index) => {
  let value = 1;
  const k = 2 * (index + 1);
  for (let n = 2; n <= k; n += 1) value *= n;
  return value;
});

/**
 * Riemann zeta function for real s, using the Euler–Maclaurin formula.
 *
 * This agrees with the analytic continuation of ζ(s), including for s <= 1
 * (where the naive series 1 + 2^-s + 3^-s + ... diverges). The only pole is at s = 1.
 * Returns NaN at the pole.
 */
export function zetaReal(s: number): number {
  if (Math.abs(s - 1) < 1e-9) return Number.NaN;

  const n = 16;
  const m = EVEN_BERNOULLI.length;

  let total = 0;
  for (let k = 1; k < n; k += 1) {
    total += Math.pow(k, -s);
  }
  total += 0.5 * Math.pow(n, -s) + Math.pow(n, 1 - s) / (s - 1);

  for (let k = 1; k <= m; k += 1) {
    let rising = 1;
    for (let j = 0; j <= 2 * k - 2; j += 1) {
      rising *= s + j;
    }
    total +=
      (EVEN_BERNOULLI[k - 1] / FACTORIALS[k - 1]) *
      rising *
      Math.pow(n, -s - 2 * k + 1);
  }
  return total;
}

/** Partial sum S_N(s) = 1 + 2^-s + ... + N^-s of the defining Dirichlet series. */
export function partialSum(s: number, terms: number): number {
  const n = Math.max(1, Math.min(Math.floor(terms), 200_000));
  let sum = 0;
  for (let k = 1; k <= n; k += 1) {
    sum += Math.pow(k, -s);
  }
  return sum;
}

/**
 * Partial Euler product over primes p <= bound:
 * ∏ (1 − p^-s)^-1. Valid for s > 1.
 */
export function eulerProduct(s: number, bound: number): number {
  const primes = primesUpTo(bound);
  let product = 1;
  for (const p of primes) {
    product *= 1 / (1 - Math.pow(p, -s));
  }
  return product;
}

export function formatNumber(value: number, digits = 5): string {
  if (!Number.isFinite(value)) return "—";
  if (Math.abs(value) >= 1e6 || (Math.abs(value) < 1e-4 && value !== 0)) {
    return value.toExponential(3);
  }
  return value.toFixed(digits);
}
