"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LabPanel } from "./LabPanel";

function Fraction({ numerator, denominator }: { numerator: ReactNode; denominator: ReactNode }) {
  return (
    <span className="mx-1 inline-flex flex-col items-center align-middle leading-none">
      <span className="px-1.5 pb-1">{numerator}</span>
      <span aria-hidden="true" className="h-[2px] w-full rounded bg-current opacity-70" />
      <span className="px-1.5 pt-1">{denominator}</span>
    </span>
  );
}

interface Part {
  id: string;
  label: string;
  hint: string;
  title: string;
  body: string;
  content: ReactNode;
}

const PARTS: Part[] = [
  {
    id: "zeta",
    label: "ζ(s)",
    hint: "The name and input",
    title: "ζ(s): the function and its input",
    body: "ζ is the Greek letter zeta and also the name of the function. The letter s is the input — think of it as the dial you turn. For now s is an ordinary real number; later, Riemann lets s be a complex number.",
    content: (
      <>
        <span className="rh-math">ζ</span>
        <span className="rh-math">(s)</span>
      </>
    ),
  },
  {
    id: "one",
    label: "= 1",
    hint: "The first term",
    title: "1: the first term",
    body: "The first term is 1 divided by 1^s, which is simply 1. Every term has the shape 1/n^s, where n runs through the counting numbers 1, 2, 3, 4, and so on.",
    content: (
      <>
        <span className="rh-rm">=</span> <span>1</span>
      </>
    ),
  },
  {
    id: "fractions",
    label: "1/2^s + 1/3^s + 1/4^s",
    hint: "The pattern of terms",
    title: "1/2ˢ + 1/3ˢ + 1/4ˢ + …: powers in the denominators",
    body: "Each denominator is a whole number raised to the power s. Raise s and the terms shrink quickly (s = 2 gives 1/4, 1/9, 1/16, …). Lower s toward 1 and they shrink more and more slowly — that is why convergence is delicate near s = 1.",
    content: (
      <>
        <span className="rh-rm">+</span>
        <Fraction numerator={<span>1</span>} denominator={<span>2<sup>s</sup></span>} />
        <span className="rh-rm">+</span>
        <Fraction numerator={<span>1</span>} denominator={<span>3<sup>s</sup></span>} />
        <span className="rh-rm">+</span>
        <Fraction numerator={<span>1</span>} denominator={<span>4<sup>s</sup></span>} />
      </>
    ),
  },
  {
    id: "dots",
    label: "⋯",
    hint: "Going on forever",
    title: "The dots: an infinite sum",
    body: "The three dots mean the pattern never stops. The value of the infinite series is the limit the running totals approach as more and more terms are added. When the real part of s is greater than 1, that limit exists and is finite.",
    content: (
      <>
        <span className="rh-rm">+</span> <span>⋯</span>
      </>
    ),
  },
];

export function ZetaEquation() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const autoStartedRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (active === PARTS.length - 1) {
      const stop = window.setTimeout(() => setPlaying(false), 3200);
      return () => window.clearTimeout(stop);
    }
    const timer = window.setTimeout(() => {
      setActive((current) => Math.min(PARTS.length - 1, current + 1));
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [playing, active]);

  const part = PARTS[active];

  const move = (direction: 1 | -1) => {
    setPlaying(false);
    setActive((current) => (current + direction + PARTS.length) % PARTS.length);
  };

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
    } else {
      if (active === PARTS.length - 1) setActive(0);
      setPlaying(true);
    }
  };

  return (
    <div ref={containerRef}>
      <LabPanel
        eyebrow="Interactive · equation explainer"
        title="Read the zeta function piece by piece"
        description="Select any coloured part of the equation — or press Play to walk through it — to see what each symbol is doing."
      >
        <div className="rounded-2xl border border-white/10 bg-[#040914] px-3 py-6 sm:px-6 sm:py-8">
          <div className="flex flex-wrap items-center justify-center gap-x-1 gap-y-3 text-[1.75rem] leading-none text-white sm:text-4xl lg:text-5xl">
            {PARTS.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActive(index);
                    setPlaying(false);
                  }}
                  aria-pressed={isActive}
                  aria-label={`${item.label}: ${item.hint}`}
                  className={`rh-math inline-flex min-h-12 items-center rounded-xl border px-2 py-2 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 sm:px-3 ${
                    isActive
                      ? "border-electric-blue/60 bg-electric-blue/15 text-sky-200 shadow-[0_0_28px_rgba(59,130,246,0.22)]"
                      : "border-transparent text-slate-200 hover:border-white/15 hover:bg-white/[0.04]"
                  } ${item.id === "dots" ? "rh-rm" : ""}`}
                >
                  {item.content}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
          <div
            className="min-h-[7.5rem] rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5"
            aria-live="polite"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">
              Step {active + 1} of {PARTS.length}
            </p>
            <h4 className="mt-1 text-base font-semibold text-white sm:text-lg">{part.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{part.body}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-stretch">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-electric-blue px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
            >
              {playing ? "Pause" : active === PARTS.length - 1 ? "Replay explainer" : "Play explainer"}
            </button>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg border border-white/15 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-1.5" aria-hidden="true">
          {PARTS.map((item, index) => (
            <span
              key={item.id}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                index <= active ? "bg-electric-blue" : "bg-white/10"
              }`}
            />
          ))}
        </div>
      </LabPanel>
    </div>
  );
}
