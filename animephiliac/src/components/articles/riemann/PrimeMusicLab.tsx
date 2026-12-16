"use client";

import { useMemo, useState, type PointerEvent as ReactPointerEvent } from "react";
import { LabPanel, StatCard } from "./LabPanel";
import { ZETA_ZEROS } from "@/data/riemann";
import { primesUpTo } from "@/lib/math/primes";

const MAX_X = 60;
const MIN_X = 2;
const MAX_K = 30;
const STEP = 0.25;
const Y_MAX = 64;

const CHART = { width: 720, height: 340 };
const MARGIN = { left: 48, right: 18, top: 22, bottom: 42 };
const PLOT_W = CHART.width - MARGIN.left - MARGIN.right;
const PLOT_H = CHART.height - MARGIN.top - MARGIN.bottom;

/** Exact Chebyshev ψ(x) at integer x: sum of ln p over prime powers p^k ≤ x. */
function buildPsiTable(): number[] {
  const jumps = new Array<number>(MAX_X + 1).fill(0);
  for (const prime of primesUpTo(MAX_X)) {
    let power = prime;
    while (power <= MAX_X) {
      jumps[power] += Math.log(prime);
      power *= prime;
    }
  }
  const psi = new Array<number>(MAX_X + 1).fill(0);
  for (let n = 2; n <= MAX_X; n += 1) {
    psi[n] = psi[n - 1] + jumps[n];
  }
  return psi;
}

/**
 * Riemann's explicit formula for ψ(x), truncated after `k` conjugate pairs of
 * non-trivial zeros: ψ(x) ≈ x − Σ x^ρ/ρ − ln(2π) − ½ ln(1 − x⁻²).
 */
function psiWithZeros(x: number, k: number): number {
  let total = x - Math.log(2 * Math.PI) - 0.5 * Math.log(1 - 1 / (x * x));
  const root = Math.sqrt(x);
  const lnX = Math.log(x);
  for (let index = 0; index < k; index += 1) {
    const gamma = ZETA_ZEROS[index].gamma;
    const theta = gamma * lnX;
    const pr = root * Math.cos(theta);
    const pi = root * Math.sin(theta);
    const denominator = 0.25 + gamma * gamma;
    const realPartOfRatio = (pr * 0.5 + pi * gamma) / denominator;
    total -= 2 * realPartOfRatio;
  }
  return total;
}

const PSI = buildPsiTable();

const X_TICKS = [2, 10, 20, 30, 40, 50, 60];
const Y_TICKS = [0, 10, 20, 30, 40, 50, 60];
const K_PRESETS = [0, 5, 15, 30];

export function PrimeMusicLab() {
  const [k, setK] = useState(0);
  const [hoverX, setHoverX] = useState<number | null>(null);

  const xTo = (value: number) => MARGIN.left + ((value - MIN_X) / (MAX_X - MIN_X)) * PLOT_W;
  const yTo = (value: number) => MARGIN.top + ((Y_MAX - value) / Y_MAX) * PLOT_H;

  const data = useMemo(() => {
    const points: { x: number; approx: number }[] = [];
    let totalError = 0;
    let count = 0;
    for (let x = MIN_X; x <= MAX_X + 1e-9; x += STEP) {
      const approx = psiWithZeros(x, k);
      const exact = PSI[Math.min(MAX_X, Math.max(2, Math.floor(x + 1e-9)))];
      points.push({ x, approx });
      totalError += Math.abs(approx - exact);
      count += 1;
    }
    const approxAtMax = psiWithZeros(MAX_X, k);
    return {
      points,
      approxAtMax,
      meanError: count > 0 ? totalError / count : 0,
    };
  }, [k]);

  const approxPath = data.points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${xTo(point.x).toFixed(2)} ${yTo(point.approx).toFixed(2)}`)
    .join(" ");

  const exactPath = (() => {
    const chunks: string[] = [`M ${xTo(2).toFixed(2)} ${yTo(PSI[2]).toFixed(2)}`];
    for (let n = 3; n <= MAX_X; n += 1) {
      chunks.push(`H ${xTo(n).toFixed(2)}`);
      chunks.push(`V ${yTo(PSI[n]).toFixed(2)}`);
    }
    chunks.push(`H ${xTo(MAX_X).toFixed(2)}`);
    return chunks.join(" ");
  })();

  const hover = useMemo(() => {
    if (hoverX === null) return null;
    const n = Math.min(MAX_X, Math.max(2, Math.floor(hoverX + 1e-9)));
    const exact = PSI[n];
    const approx = psiWithZeros(hoverX, k);
    const px = xTo(hoverX);
    const pyExact = yTo(exact);
    const pyApprox = yTo(approx);
    const boxW = 174;
    const boxH = 56;
    let boxX = px + 12;
    if (boxX + boxW > CHART.width - 4) boxX = px - boxW - 12;
    boxX = Math.max(4, boxX);
    const boxY = Math.max(4, Math.min(CHART.height - boxH - 6, Math.min(pyExact, pyApprox) - boxH - 12));
    return { n, exact, approx, px, pyExact, pyApprox, boxX, boxY, boxW, boxH };
  }, [hoverX, k]);

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const svgX = ((event.clientX - rect.left) / rect.width) * CHART.width;
    const svgY = ((event.clientY - rect.top) / rect.height) * CHART.height;
    if (svgX < MARGIN.left || svgX > CHART.width - MARGIN.right || svgY < MARGIN.top || svgY > CHART.height - MARGIN.bottom) {
      setHoverX(null);
      return;
    }
    const rawX = MIN_X + ((svgX - MARGIN.left) / PLOT_W) * (MAX_X - MIN_X);
    setHoverX(Math.round(rawX * 2) / 2);
  };

  const kLabel = k === 0 ? "Smooth trend only (no zeros yet)" : `${k} zero pair${k === 1 ? "" : "s"}`;

  return (
    <LabPanel
      eyebrow="Interactive · the music of the primes"
      title="Watch zeros shape the staircase of prime powers"
      description="Riemann's explicit formula rewrites the count of prime powers as a smooth trend plus one oscillating wave for every non-trivial zero. Start with no zeros: you get a nearly straight line. Add the zeros one by one and watch the staircase emerge."
      footer="Computed live in your browser for 2 ≤ x ≤ 60 with the first 30 zero pairs. The exact staircase is Chebyshev's ψ(x) = Σ ln p over prime powers pᵏ ≤ x. Truncating the zero sum causes ringing near jumps; with all infinitely many zeros the approximation becomes exact (in the appropriate limit)."
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <div className="rounded-2xl border border-white/10 bg-[#040914] p-3">
            <svg
              viewBox={`0 0 ${CHART.width} ${CHART.height}`}
              className="h-auto w-full touch-none select-none"
              role="img"
              aria-label={`Line chart comparing the exact Chebyshev staircase ψ(x) with the explicit-formula approximation using ${k} non-trivial zero pairs for x from 2 to 60. With ${k} zero pairs the approximation at x = 60 is ${data.approxAtMax.toFixed(
                2,
              )}, while the exact value is ${PSI[MAX_X].toFixed(2)}. Mean absolute error is ${data.meanError.toFixed(2)}.`}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setHoverX(null)}
            >
              <defs>
                <clipPath id="prime-music-clip">
                  <rect x={MARGIN.left} y={MARGIN.top} width={PLOT_W} height={PLOT_H} />
                </clipPath>
              </defs>

              {/* grid & ticks */}
              {Y_TICKS.map((tick) => (
                <g key={`y-${tick}`}>
                  <line
                    x1={MARGIN.left}
                    x2={CHART.width - MARGIN.right}
                    y1={yTo(tick)}
                    y2={yTo(tick)}
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth={1}
                  />
                  <text x={MARGIN.left - 8} y={yTo(tick) + 4} textAnchor="end" fontSize={11} fill="#94a3b8">
                    {tick}
                  </text>
                </g>
              ))}
              {X_TICKS.map((tick) => (
                <g key={`x-${tick}`}>
                  <line
                    x1={xTo(tick)}
                    x2={xTo(tick)}
                    y1={MARGIN.top}
                    y2={CHART.height - MARGIN.bottom}
                    stroke="rgba(148,163,184,0.08)"
                    strokeWidth={1}
                  />
                  <text
                    x={xTo(tick)}
                    y={CHART.height - MARGIN.bottom + 18}
                    textAnchor="middle"
                    fontSize={11}
                    fill="#94a3b8"
                  >
                    {tick}
                  </text>
                </g>
              ))}
              <line
                x1={MARGIN.left}
                x2={CHART.width - MARGIN.right}
                y1={CHART.height - MARGIN.bottom}
                y2={CHART.height - MARGIN.bottom}
                stroke="rgba(148,163,184,0.45)"
                strokeWidth={1}
              />
              <line
                x1={MARGIN.left}
                x2={MARGIN.left}
                y1={MARGIN.top}
                y2={CHART.height - MARGIN.bottom}
                stroke="rgba(148,163,184,0.45)"
                strokeWidth={1}
              />
              <text x={CHART.width - MARGIN.right} y={CHART.height - 8} textAnchor="end" fontSize={11} fill="#94a3b8">
                x
              </text>
              <text x={MARGIN.left} y={14} fontSize={11} fill="#94a3b8">
                ψ(x)
              </text>

              <g clipPath="url(#prime-music-clip)">
                {/* smooth trend y = x */}
                <line
                  x1={xTo(MIN_X)}
                  y1={yTo(MIN_X)}
                  x2={xTo(MAX_X)}
                  y2={yTo(MAX_X)}
                  stroke="rgba(148,163,184,0.55)"
                  strokeWidth={1.5}
                  strokeDasharray="6 6"
                />
                {/* explicit formula approximation */}
                <path d={approxPath} fill="none" stroke="#60a5fa" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                {/* exact staircase */}
                <path d={exactPath} fill="none" stroke="#f8fafc" strokeWidth={2.1} strokeLinejoin="round" />

                {hover && (
                  <g pointerEvents="none">
                    <line
                      x1={hover.px}
                      x2={hover.px}
                      y1={MARGIN.top}
                      y2={CHART.height - MARGIN.bottom}
                      stroke="rgba(226,232,240,0.35)"
                      strokeWidth={1}
                      strokeDasharray="3 3"
                    />
                    <circle cx={hover.px} cy={hover.pyExact} r={4.5} fill="#f8fafc" stroke="#0f172a" strokeWidth={1.5} />
                    <circle cx={hover.px} cy={hover.pyApprox} r={4.5} fill="#60a5fa" stroke="#0b1224" strokeWidth={1.5} />
                  </g>
                )}
              </g>

              {hover && (
                <g pointerEvents="none">
                  <rect
                    x={hover.boxX}
                    y={hover.boxY}
                    width={hover.boxW}
                    height={hover.boxH}
                    rx={8}
                    fill="#0b1224"
                    stroke="rgba(148,163,184,0.45)"
                    strokeWidth={1}
                  />
                  <text x={hover.boxX + 10} y={hover.boxY + 16} fontSize={10.5} fontWeight={600} fill="#ffffff">
                    x ≈ {hoverX?.toFixed(1)}
                  </text>
                  <text x={hover.boxX + 10} y={hover.boxY + 32} fontSize={10} fill="#e2e8f0">
                    exact ψ = {hover.exact.toFixed(2)}
                  </text>
                  <text x={hover.boxX + 10} y={hover.boxY + 47} fontSize={10} fill="#93c5fd">
                    approx = {hover.approx.toFixed(2)}
                  </text>
                </g>
              )}
            </svg>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-2 pb-1 pt-2 text-[11px] text-slate-300">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-5 rounded bg-slate-100" /> exact staircase ψ(x)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-5 rounded bg-blue-400" /> zeros included
              </span>
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-5 border-t border-dashed border-slate-400" /> smooth trend x
              </span>
              <span className="text-slate-500">Hover the chart to inspect a value</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Zero pairs included" value={k} hint="Conjugate pairs, +γ and −γ" accent="blue" />
            <StatCard
              label="Mean error"
              value={data.meanError.toFixed(2)}
              hint="Avg |approx − exact|, x ∈ [2, 60]"
              accent="emerald"
            />
            <StatCard label="Exact ψ(60)" value={PSI[MAX_X].toFixed(2)} accent="violet" />
            <StatCard label="Approx ψ(60)" value={data.approxAtMax.toFixed(2)} accent="amber" />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-sm">
              <label htmlFor="music-k" className="font-medium text-slate-200">
                Zero pairs included
              </label>
              <span className="font-mono text-xs text-blue-300">K = {k}</span>
            </div>
            <input
              id="music-k"
              type="range"
              min={0}
              max={MAX_K}
              step={1}
              value={k}
              onChange={(event) => setK(Number(event.target.value))}
              className="rh-range w-full"
            />
            <div className="mt-3 flex flex-wrap gap-1.5">
              {K_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setK(preset)}
                  aria-pressed={k === preset}
                  className={`min-h-9 rounded-lg border px-3 py-1 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                    k === preset
                      ? "border-electric-blue bg-electric-blue text-white"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {preset === 0 ? "0 (trend)" : preset === MAX_K ? "30 (all)" : preset}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">{kLabel}. Each zero pair adds a wave whose frequency is its height γ.</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-300">
            <p className="font-medium text-white">The formula being plotted</p>
            <p className="rh-math mt-2 text-[13px] leading-relaxed text-sky-200">
              ψ(x) = x − ∑<sub>ρ</sub> x<sup>ρ</sup>/ρ − ln 2π − ½ ln(1 − x<sup>−2</sup>)
            </p>
            <p className="mt-2 text-slate-400">
              The sum runs over all non-trivial zeros ρ. The smooth term <span className="rh-math text-slate-200">x</span> gives the
              straight average; each zero adds a pure oscillation. Primes are not random noise — they are what remains when every
              one of these tones sounds together.
            </p>
          </div>
        </div>
      </div>
    </LabPanel>
  );
}
