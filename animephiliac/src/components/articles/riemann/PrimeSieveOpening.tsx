"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { LabPanel, StatCard } from "./LabPanel";
import { primesUpTo, primeGaps } from "@/lib/math/primes";

const LIMIT = 100;
const SIEVE_PRIMES = [2, 3, 5, 7];

type TileState = "one" | "candidate" | "crossed" | "prime";

function getTileState(n: number, step: number, smallestPrimeFactor: Map<number, number>): TileState {
  if (n === 1) return "one";
  if (n <= 7 && SIEVE_PRIMES.includes(n)) {
    return SIEVE_PRIMES.indexOf(n) < step ? "prime" : "candidate";
  }
  const spf = smallestPrimeFactor.get(n);
  if (spf === undefined) {
    // n itself is prime (primes > 7 cannot be crossed out by 2, 3, 5 or 7 below 100)
    return step >= SIEVE_PRIMES.length ? "prime" : "candidate";
  }
  const spfIndex = SIEVE_PRIMES.indexOf(spf);
  return spfIndex < step ? "crossed" : "candidate";
}

export function PrimeSieveOpening() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const autoStartedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const primes = useMemo(() => primesUpTo(LIMIT), []);
  const gaps = useMemo(() => primeGaps(primes), [primes]);
  const maxGap = useMemo(() => Math.max(...gaps.map((g) => g.gap)), [gaps]);

  const smallestPrimeFactor = useMemo(() => {
    const map = new Map<number, number>();
    for (let n = 2; n <= LIMIT; n += 1) {
      for (const p of SIEVE_PRIMES) {
        if (n % p === 0 && n !== p) {
          map.set(n, p);
          break;
        }
      }
    }
    return map;
  }, []);

  // Start the animation once when the widget scrolls into view (unless reduced motion).
  useEffect(() => {
    const node = containerRef.current;
    if (!node || autoStartedRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      autoStartedRef.current = true;
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          autoStartedRef.current = true;
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || step >= SIEVE_PRIMES.length) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(SIEVE_PRIMES.length, step + 1);
      setStep(next);
      if (next >= SIEVE_PRIMES.length) setPlaying(false);
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const activePrime = step > 0 && step < SIEVE_PRIMES.length ? SIEVE_PRIMES[step - 1] : null;
  const complete = step >= SIEVE_PRIMES.length;

  const statusText = complete
    ? `Sieve complete. ${primes.length} primes survive below ${LIMIT}: ${primes.join(", ")}.`
    : activePrime
      ? `Crossed out multiples of ${activePrime}. ${activePrime} itself is prime. Primes found so far: ${SIEVE_PRIMES.slice(0, step).join(", ")}.`
      : "Every number from 2 to 100 starts as a candidate. Press Play to run the sieve of Eratosthenes.";

  return (
    <div ref={containerRef}>
      <LabPanel
        eyebrow="Interactive · animated sieve"
        title="Watch primes survive the sieve of Eratosthenes"
        description="Start with every whole number from 2 to 100. Cross out the multiples of each new prime — what remains, and cannot be divided any further, is prime. The animation runs once automatically; you can replay or step through it."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
          <div>
            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 sm:gap-2" aria-hidden="true">
              {Array.from({ length: LIMIT }, (_, index) => index + 1).map((n) => {
                const state = getTileState(n, step, smallestPrimeFactor);
                const isActive = activePrime !== null && n === activePrime;
                const style =
                  state === "prime"
                    ? "border-electric-blue/70 bg-electric-blue text-white shadow-[0_0_18px_rgba(59,130,246,0.35)]"
                    : state === "crossed"
                      ? "border-transparent bg-white/[0.03] text-slate-600 line-through decoration-slate-600"
                      : state === "one"
                        ? "border-transparent bg-white/[0.02] text-slate-600"
                        : "border-white/10 bg-white/[0.05] text-slate-200";
                return (
                  <div
                    key={n}
                    className={`flex aspect-square items-center justify-center rounded-lg border font-mono text-xs transition-all duration-500 sm:text-sm ${style} ${
                      isActive ? "scale-110 ring-2 ring-sky-300 ring-offset-2 ring-offset-[#070d1c]" : ""
                    } ${state === "prime" && n >= (activePrime ?? 8) ? "rh-pop" : ""}`}
                  >
                    {n}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (complete) {
                    setStep(0);
                    setPlaying(true);
                  } else {
                    setPlaying((value) => !value);
                  }
                }}
                className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-electric-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                {complete ? "Replay" : playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep((current) => Math.min(SIEVE_PRIMES.length, current + 1));
                }}
                disabled={complete}
                className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                Next prime
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(SIEVE_PRIMES.length);
                }}
                disabled={complete}
                className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                Reveal all
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
                className="inline-flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                Reset
              </button>
            </div>

            <p className="mt-3 min-h-10 text-sm leading-relaxed text-slate-300" role="status" aria-live="polite">
              {statusText}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 content-start lg:grid-cols-1">
            <StatCard label="Primes below 100" value={complete ? primes.length : "?"} hint="25 when the sieve finishes" accent="blue" />
            <StatCard label="Biggest gap below 100" value={complete ? maxGap : "?"} hint="The jump from 89 to 97" accent="emerald" />
            <StatCard label="First gaps" value="1, 2, 2, 4, 2, 4…" hint="No simple repeating rhythm" accent="violet" />
            <div className="col-span-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-400 lg:col-span-1">
              <p className="font-medium text-slate-200">Legend</p>
              <p className="mt-2 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm bg-electric-blue" /> surviving prime
              </p>
              <p className="mt-1 flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm bg-white/10 text-center text-[9px] leading-3 text-slate-400 line-through">
                  6
                </span>{" "}
                crossed out (composite)
              </p>
            </div>
          </div>
        </div>
      </LabPanel>
    </div>
  );
}
