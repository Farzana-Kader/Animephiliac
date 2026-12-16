"use client";

import { useMemo, useState } from "react";
import { LabPanel, StatCard } from "./LabPanel";
import { zeroCountApprox } from "@/lib/math/primes";

/** 3 × 10¹², the height up to which Platt & Trudgian rigorously verified RH. */
const RECORD_HEIGHT = 3e12;
const LOG_MIN = 1;
const LOG_MAX = Math.log10(RECORD_HEIGHT);

const TRACK = { width: 720, height: 150, left: 32, right: 688, y: 78 };
const TRACK_TICKS = [
  { log: 1, label: "10" },
  { log: 4, label: "10⁴" },
  { log: 8, label: "10⁸" },
  { log: LOG_MAX, label: "3 × 10¹²" },
];

const ATTEMPT_MESSAGES = [
  "The slider checks every zero up to a finite height T. Above T, the critical line keeps going — forever.",
  "Add a trillion. Add another trillion. Each check is still finite, and infinity is not.",
  "Even 12.36 trillion verified zeros tell us nothing certain about zero number 12,362,403,019,662.",
  "A universal statement needs a proof. That is exactly what Riemann could not supply in 1859 — and what a formal proof in 2026 finally claimed to deliver.",
];

const FRONTIER_FACTS = [
  {
    year: "1914",
    who: "G. H. Hardy",
    text: "Proved that infinitely many non-trivial zeros lie on the critical line — a genuine infinite result, but only about an unknown fraction of all zeros.",
  },
  {
    year: "2020",
    who: "Pratt, Robles, Zaharescu & Zeindler",
    text: "Proved that more than 5/12 of all non-trivial zeros lie on the critical line: the best proven proportion so far.",
  },
  {
    year: "2021",
    who: "Platt & Trudgian",
    text: "Rigorously verified that every non-trivial zero up to height 3 × 10¹² — about 12.36 trillion of them — has real part 1/2.",
  },
];

function formatHeight(height: number): string {
  if (height >= 1e12) return `${(height / 1e12).toFixed(2)} trillion`;
  if (height >= 1e9) return `${(height / 1e9).toFixed(2)} billion`;
  if (height >= 1e6) return `${(height / 1e6).toFixed(2)} million`;
  if (height >= 1e3) return `${(height / 1e3).toFixed(1)} thousand`;
  return Math.round(height).toLocaleString("en-US");
}

function formatHeightHint(logHeight: number): string {
  return `T ≈ 10^${logHeight.toFixed(2)}`;
}

function formatZeroCount(count: number): string {
  if (count < 1) return "fewer than 1";
  if (count >= 1e12) return `${(count / 1e12).toFixed(2)} trillion`;
  if (count >= 1e9) return `${(count / 1e9).toFixed(2)} billion`;
  if (count >= 1e6) return `${(count / 1e6).toFixed(2)} million`;
  if (count >= 1e3) return `${(count / 1e3).toFixed(1)} thousand`;
  return Math.round(count).toLocaleString("en-US");
}

export function EvidenceLab() {
  const [logHeight, setLogHeight] = useState(LOG_MAX);
  const [attempts, setAttempts] = useState(0);

  const height = Math.pow(10, logHeight);
  const zeros = useMemo(() => zeroCountApprox(height), [height]);
  const fraction = Math.max(0, Math.min(1, (logHeight - LOG_MIN) / (LOG_MAX - LOG_MIN)));
  const x = TRACK.left + fraction * (TRACK.right - TRACK.left);

  const ticks = TRACK_TICKS.map((tick) => ({
    ...tick,
    x: TRACK.left + ((tick.log - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (TRACK.right - TRACK.left),
  }));

  const atRecord = LOG_MAX - logHeight < 0.005;

  return (
    <LabPanel
      eyebrow="Interactive · evidence vs proof"
      title="How far have we checked? Never far enough to finish."
      description="Move the slider to set a height T on the imaginary axis. Everything below T has been checked: every non-trivial zero found there sits on the critical line. Then notice what no finite T can ever reach."
      footer="Zero counts are the smooth Riemann–von Mangoldt estimate N(T) ≈ (T/2π) ln(T/2πe) + 7/8, rounded for display. The rigorous verification up to height 3 × 10¹² is due to Platt & Trudgian (2021)."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <div className="rounded-2xl border border-white/10 bg-[#040914] p-3 sm:p-4">
            <svg viewBox={`0 0 ${TRACK.width} ${TRACK.height}`} className="h-auto w-full" aria-hidden="true">
              <defs>
                <linearGradient id="evidence-fill" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1d4ed8" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
                <pattern id="evidence-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(148,163,184,0.32)" strokeWidth="2" />
                </pattern>
              </defs>

              {/* track background */}
              <rect
                x={TRACK.left}
                y={TRACK.y - 9}
                width={TRACK.right - TRACK.left}
                height={18}
                rx={9}
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(148,163,184,0.25)"
                strokeWidth={1}
              />
              {/* unchecked remainder */}
              <rect
                x={x}
                y={TRACK.y - 9}
                width={Math.max(0, TRACK.right - x)}
                height={18}
                rx={Math.min(9, Math.max(0, (TRACK.right - x) / 2))}
                fill="url(#evidence-hatch)"
              />
              {/* checked region */}
              <rect
                x={TRACK.left}
                y={TRACK.y - 9}
                width={Math.max(0, x - TRACK.left)}
                height={18}
                rx={Math.min(9, Math.max(0, (x - TRACK.left) / 2))}
                fill="url(#evidence-fill)"
              />
              {/* knob */}
              <line x1={x} x2={x} y1={TRACK.y - 26} y2={TRACK.y + 26} stroke="#e0f2fe" strokeWidth={2} />
              <circle cx={x} cy={TRACK.y} r={10} fill="#f8fafc" stroke="#34d399" strokeWidth={3} />

              {/* ticks */}
              {ticks.map((tick) => (
                <g key={tick.label}>
                  <line x1={tick.x} x2={tick.x} y1={TRACK.y + 20} y2={TRACK.y + 28} stroke="rgba(148,163,184,0.5)" strokeWidth={1} />
                  <text
                    x={tick.x}
                    y={TRACK.y + 44}
                    textAnchor={tick.log === LOG_MAX ? "end" : "middle"}
                    fontSize={11}
                    fill="#94a3b8"
                  >
                    {tick.label === "10" ? "10¹" : tick.label}
                  </text>
                </g>
              ))}

              <text x={TRACK.left} y={26} fontSize={11} fill="#6ee7b7">
                ✓ checked — all zeros on the line
              </text>
              <text x={TRACK.right} y={26} textAnchor="end" fontSize={11} fill="#94a3b8">
                unchecked
              </text>
              <text x={TRACK.width - 6} y={TRACK.y + 7} textAnchor="end" fontSize={22} fill="#94a3b8">
                ∞
              </text>
              <text x={TRACK.left + 4} y={TRACK.y - 20} fontSize={10} fill="#cbd5e1">
                height t = 0
              </text>
            </svg>
            <p className="px-1 pb-1 text-xs leading-relaxed text-slate-400">
              The strip from t = 0 upward. Green is the finite stretch verified so far; hatched is the endless rest.
              Beyond the right edge there are still infinitely many zeros — and the height axis never ends.
            </p>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-sm">
              <label htmlFor="evidence-height" className="font-medium text-slate-200">
                Verification height T
              </label>
              <output htmlFor="evidence-height" className="font-mono text-xs text-emerald-300">
                {formatHeight(height)} {atRecord && <span className="text-amber-300">(record)</span>}
              </output>
            </div>
            <input
              id="evidence-height"
              type="range"
              min={LOG_MIN}
              max={LOG_MAX}
              step={0.01}
              value={logHeight}
              aria-valuetext={`Height T around ${formatHeight(height)}`}
              onChange={(event) => setLogHeight(Number(event.target.value))}
              className="rh-range w-full"
            />
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
              <span>10</span>
              <span>logarithmic scale</span>
              <span>3 × 10¹²</span>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4" aria-live="polite">
            <p className="text-sm leading-relaxed text-slate-200">{ATTEMPT_MESSAGES[attempts]}</p>
            <button
              type="button"
              onClick={() => setAttempts((current) => (current >= ATTEMPT_MESSAGES.length - 1 ? 0 : current + 1))}
              className="mt-3 inline-flex min-h-10 items-center rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-medium text-slate-100 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
            >
              {attempts >= ATTEMPT_MESSAGES.length - 1
                ? "Start over"
                : attempts === 0
                  ? "Try to verify every zero →"
                  : "Verify even more →"}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <StatCard
            label="Height checked"
            value={formatHeight(height)}
            hint={formatHeightHint(logHeight)}
            accent="emerald"
          />
          <StatCard
            label="Zeros below this height"
            value={formatZeroCount(zeros)}
            hint="Smooth estimate N(T); every one found is on the line"
            accent="blue"
          />
          <StatCard
            label="Zeros above this height"
            value="∞"
            hint="No finite height reaches the end of the critical line"
            accent="amber"
          />
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-400">
            <p className="font-medium text-slate-200">Why finite checks fall short</p>
            <p className="mt-1.5">
              The hypothesis says <em>all</em> non-trivial zeros — infinitely many — satisfy Re(s) = ½. Checking the first
              trillion confirms the pattern; it cannot rule out a first exception hiding above the highest height ever
              checked.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 grid gap-3 md:grid-cols-3">
        {FRONTIER_FACTS.map((fact) => (
          <div key={fact.year} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-blue-300">{fact.year}</p>
            <p className="mt-1 text-sm font-semibold text-white">{fact.who}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{fact.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-400">
        Each of these is a genuine theorem about infinitely many zeros, yet none by itself establishes the Riemann
        Hypothesis. This is the gap between strong evidence and a complete proof.
      </p>
    </LabPanel>
  );
}
