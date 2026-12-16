export interface PrimeGap {
  from: number;
  to: number;
  gap: number;
}

/**
 * Sieve of Eratosthenes. Returns a boolean array where index n is true iff n is prime.
 * `limit` is clamped to a safe maximum so accidental huge inputs cannot freeze the UI.
 */
export function sievePrimes(limit: number): boolean[] {
  const max = Math.max(2, Math.min(Math.floor(limit), 100_000));
  const isPrime = new Array<boolean>(max + 1).fill(true);
  isPrime[0] = false;
  isPrime[1] = false;

  for (let p = 2; p * p <= max; p += 1) {
    if (!isPrime[p]) continue;
    for (let multiple = p * p; multiple <= max; multiple += p) {
      isPrime[multiple] = false;
    }
  }
  return isPrime;
}

export function primesUpTo(limit: number): number[] {
  const isPrime = sievePrimes(limit);
  const primes: number[] = [];
  for (let n = 2; n < isPrime.length; n += 1) {
    if (isPrime[n]) primes.push(n);
  }
  return primes;
}

export function primesInRange(start: number, end: number): number[] {
  const low = Math.max(2, Math.floor(start));
  const high = Math.max(low, Math.floor(end));
  return primesUpTo(high).filter((prime) => prime >= low);
}

export function isPrimeNumber(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n < 2) return false;
  for (let p = 2; p * p <= n; p += 1) {
    if (n % p === 0) return false;
  }
  return true;
}

/** Returns the prime factorisation of n as prime powers, e.g. 60 -> [2^2, 3, 5]. */
export function factorize(n: number): { prime: number; exponent: number }[] {
  const value = Math.abs(Math.floor(n));
  const factors: { prime: number; exponent: number }[] = [];
  if (value < 2) return factors;

  let remaining = value;
  for (let p = 2; p * p <= remaining; p += 1) {
    if (remaining % p !== 0) continue;
    let exponent = 0;
    while (remaining % p === 0) {
      remaining /= p;
      exponent += 1;
    }
    factors.push({ prime: p, exponent });
  }
  if (remaining > 1) factors.push({ prime: remaining, exponent: 1 });
  return factors;
}

export function factorString(n: number): string {
  const factors = factorize(n);
  if (factors.length === 0) return String(n);
  return factors
    .flatMap(({ prime, exponent }) =>
      Array.from({ length: exponent }, () => String(prime)),
    )
    .join(" × ");
}

export function primeGaps(primes: number[]): PrimeGap[] {
  const gaps: PrimeGap[] = [];
  for (let index = 1; index < primes.length; index += 1) {
    gaps.push({
      from: primes[index - 1],
      to: primes[index],
      gap: primes[index] - primes[index - 1],
    });
  }
  return gaps;
}

/** Number of primes <= x, computed with a sieve. Used for small/medium x. */
export function primeCount(x: number): number {
  return primesUpTo(x).length;
}

/**
 * Smooth approximation to the number of non-trivial zeros with 0 < Im(s) <= T,
 * from the Riemann–von Mangoldt main term:
 *   N(T) ≈ (T / 2π) ln(T / 2πe) + 7/8.
 * Accurate enough for an order-of-magnitude display, not for rigorous counting.
 */
export function zeroCountApprox(heightT: number): number {
  if (heightT <= 1) return 0;
  const twoPi = 2 * Math.PI;
  const main = (heightT / twoPi) * Math.log(heightT / (twoPi * Math.E)) + 7 / 8;
  return Math.max(0, main);
}
