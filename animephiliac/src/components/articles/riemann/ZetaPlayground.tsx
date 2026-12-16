"use client";

import { useMemo, useState } from "react";
import { LabPanel, StatCard } from "./LabPanel";
import { primesUpTo } from "@/lib/math/primes";
import { eulerProduct, formatNumber, partialSum, zetaReal } from "@/lib/math/zeta";

type Mode = "series" | "product";

function valueOrDash(value: number): string {
  return Number.isFinite(value) ? formatNumber(value) : "undefined (pole)";
}

export function ZetaPlayground() {
  const [mode, setMode] = useState<Mode>("series");

  // Series tab state
  const [s, setS] = useState(2);
  const [terms, setTerms] = useState(400);

  // Product tab state
  const [sProd, setSProd] = useState(2);
  const [bound, setBound] = useState(500);

  const seriesData = useMemo(() => {
    const target = zetaReal(s);
    const converges = s > 1;
    const isPole = Math.abs(s - 1) < 1e-9;

    // Running partial sums S_n for n = 1 ... terms
    const sums = new Array<number>(terms);
    let running = 0;
    for (let n = 1; n <= terms; n += 1) {
      running += Math.pow(n, -s);
      sums[n - 1] = running;
    }
    const finalPartial = sums[sums.length - 1];

    let seriesMin = sums[0];
    let seriesMax = sums[0];
    for (const value of sums) {
      if (value < seriesMin) seriesMin = value;
      if (value > seriesMax) seriesMax = value;
    }
    const yMin = converges ? Math.min(seriesMin, target) - 0.08 * Math.abs(seriesMin) : 0;
    const yMax = converges
      ? Math.max(seriesMax, target) + 0.12 * Math.abs(Math.max(seriesMax, target))
      : seriesMax * 1.1;

    // Sample indices for the line (keep the first 25 points, then evenly spaced)
    const indexSet = new Set<number>();
    for (let i = 0; i < Math.min(25, terms); i += 1) indexSet.add(i);
    const rest = 70;
    for (let i = 0; i <= rest; i += 1) {
      indexSet.add(Math.round((i / rest) * (terms - 1)));
    }
    const indices = Array.from(indexSet).sort((a, b) => a - b);
    const points = indices.map((index) => ({ n: index + 1, value: sums[index] }));

    return { target, converges, isPole, sums, finalPartial, points, yMin, yMax };
  }, [s, terms]);

  const productData = useMemo(() => {
    const target = zetaReal(sProd);
    const primes = primesUpTo(bound);
    const product = eulerProduct(sProd, bound);
    const sumValue = partialSum(sProd, bound);
    return {
      target,
      primes,
      product,
      sumValue,
      productError: Math.abs(product - target),
      sumError: Math.abs(sumValue - target),
    };
  }, [sProd, bound]);

  const chartW = 720;
  const chartH = 260;
  const m = { left: 54, right: 22, top: 20, bottom: 36 };
  const plotW = chartW - m.left - m.right;
  const plotH = chartH - m.top - m.bottom;
  const yTicks = 5;

  const xForIndex = (index: number) => m.left + (index / Math.max(terms - 1, 1)) * plotW;
  const yForValue = (value: number) =>
    m.top + plotH - ((value - seriesData.yMin) / Math.max(seriesData.yMax - seriesData.yMin, 1e-9)) * plotH;

  const linePath = seriesData.points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${xForIndex(point.n - 1).toFixed(1)} ${yForValue(point.value).toFixed(1)}`)
    .join(" ");

  const tickValues = Array.from({ length: yTicks }, (_, index) => {
    const fraction = index / (yTicks - 1);
    return seriesData.yMin + fraction * (seriesData.yMax - seriesData.yMin);
  });

  const sTicks = [0.5, 1, 2, 3, 4, 5];

  return (
    <LabPanel
      eyebrow="Interactive · zeta playground"
      title="Watch an infinite sum — and Euler's prime product — in action"
      description="For real s > 1, the zeta series converges to a finite number. Euler discovered that the same number can be built by multiplying one factor for each prime. Switch between the two views and move the sliders."
      footer="Values are computed in your browser with the Euler–Maclaurin formula (accurate for real s ≠ 1). At s = 1 the zeta function has a pole: it is undefined there and grows without bound nearby. For s ≤ 1 the displayed analytic-continuation value is not the value of the original series."
    >
      <div className="mb-6 inline-flex rounded-xl border border-white/10 bg-white/[0.04] p-1" role="group" aria-label="Choose a representation of zeta">
        <button
          type="button"
          onClick={() => setMode("series")}
          aria-pressed={mode === "series"}
          className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
            mode === "series" ? "bg-electric-blue text-white" : "text-slate-300 hover:text-white"
          }`}
        >
          Infinite sum
        </button>
        <button
          type="button"
          onClick={() => setMode("product")}
          aria-pressed={mode === "product"}
          className={`min-h-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
            mode === "product" ? "bg-electric-blue text-white" : "text-slate-300 hover:text-white"
          }`}
        >
          Euler&apos;s prime product
        </button>
      </div>

      {mode === "series" ? (
        <div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <div className="rounded-2xl border border-white/10 bg-[#040914] p-3">
              <svg
                viewBox={`0 0 ${chartW} ${chartH}`}
                className="h-auto w-full"
                role="img"
                aria-label={`Line chart of partial sums of the zeta series for s = ${s.toFixed(1)} up to ${terms} terms. Partial sum is ${formatNumber(seriesData.finalPartial)}. ${
                  seriesData.converges
                    ? `The series converges to zeta(s) = ${formatNumber(seriesData.target)}.`
                    : seriesData.isPole
                      ? "At s = 1 the harmonic series diverges and the zeta function has a pole."
                      : `The series diverges; the analytic continuation value is ${formatNumber(seriesData.target)}.`
                }`}
              >
                {/* y grid + labels */}
                {tickValues.map((tick, index) => {
                  const y = yForValue(tick);
                  return (
                    <g key={index}>
                      <line
                        x1={m.left}
                        x2={chartW - m.right}
                        y1={y}
                        y2={y}
                        stroke="rgba(148,163,184,0.15)"
                        strokeWidth={1}
                      />
                      <text x={m.left - 8} y={y + 4} textAnchor="end" fontSize={11} fill="#94a3b8">
                        {Math.abs(tick) >= 100 ? tick.toFixed(0) : tick.toFixed(2)}
                      </text>
                    </g>
                  );
                })}

                {/* x labels */}
                {[1, Math.round(terms * 0.25), Math.round(terms * 0.5), Math.round(terms * 0.75), terms]
                  .filter((value, index, array) => array.indexOf(value) === index)
                  .map((nValue) => (
                    <text
                      key={nValue}
                      x={xForIndex(nValue - 1)}
                      y={chartH - 12}
                      textAnchor="middle"
                      fontSize={11}
                      fill="#94a3b8"
                    >
                      {nValue.toLocaleString("en-US")}
                    </text>
                  ))}
                <text x={m.left} y={chartH - 1} fontSize={10} fill="#64748b">
                  terms included (N)
                </text>

                {/* convergence target */}
                {seriesData.converges && Number.isFinite(seriesData.target) && (
                  <>
                    <line
                      x1={m.left}
                      x2={chartW - m.right}
                      y1={yForValue(seriesData.target)}
                      y2={yForValue(seriesData.target)}
                      stroke="#34d399"
                      strokeWidth={1.5}
                      strokeDasharray="6 6"
                    />
                    <text
                      x={chartW - m.right - 4}
                      y={yForValue(seriesData.target) - 8}
                      textAnchor="end"
                      fontSize={11}
                      fill="#6ee7b7"
                    >
                      limit ζ({s.toFixed(1)}) = {formatNumber(seriesData.target)}
                    </text>
                  </>
                )}

                {/* curve */}
                <path d={linePath} fill="none" stroke="#60a5fa" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />

                {/* last point */}
                <circle
                  cx={xForIndex(terms - 1)}
                  cy={yForValue(seriesData.finalPartial)}
                  r={4.5}
                  fill="#bfdbfe"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
              </svg>
              <p className="px-2 pb-1 text-xs text-slate-400">
                Blue curve: running total S<sub>N</sub> = 1 + 1/2<sup>s</sup> + ⋯ + 1/N<sup>s</sup>.{" "}
                {seriesData.converges
                  ? "A green dashed line marks the limit ζ(s)."
                  : "There is no finite limit here — the sum keeps growing."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                <StatCard
                  label="Series status"
                  value={seriesData.isPole ? "Pole at s = 1" : seriesData.converges ? "Converges" : "Diverges"}
                  hint={
                    seriesData.isPole
                      ? "ζ(s) is undefined at s = 1"
                      : seriesData.converges
                        ? "Because Re(s) > 1"
                        : "Because Re(s) ≤ 1"
                  }
                  accent={seriesData.converges ? "emerald" : "amber"}
                />
                <StatCard
                  label={`Partial sum · ${terms} terms`}
                  value={formatNumber(seriesData.finalPartial)}
                  accent="blue"
                />
                <StatCard
                  label="ζ(s) (analytic continuation)"
                  value={valueOrDash(seriesData.target)}
                  hint={seriesData.converges ? "Same number the series approaches" : "Not the value of this divergent sum"}
                  accent="violet"
                />
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-300">
                {s === 2 ? (
                  <>
                    At s = 2, Euler solved the famous Basel problem: the infinite sum equals{" "}
                    <span className="font-mono text-sky-200">π² / 6 ≈ 1.64493</span>.
                  </>
                ) : seriesData.converges ? (
                  <>
                    Raise s and the fractions shrink faster, so the sum settles down more quickly. Lower s toward 1 and the
                    curve climbs more and more slowly.
                  </>
                ) : seriesData.isPole ? (
                  <>
                    s = 1 gives the harmonic series 1 + 1/2 + 1/3 + ⋯. It diverges (grows without limit), and ζ(s) has a
                    pole at s = 1.
                  </>
                ) : (
                  <>
                    The defining sum only converges for Re(s) &gt; 1. To the left of that boundary, ζ(s) is defined by
                    analytic continuation — a unique smooth extension — not by adding this series term by term.
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="zeta-s" className="font-medium text-slate-200">
                  Choose s
                </label>
                <output htmlFor="zeta-s" className="font-mono text-xs text-sky-300">
                  s = {s.toFixed(1)}
                </output>
              </div>
              <input
                id="zeta-s"
                type="range"
                min={0.5}
                max={5}
                step={0.1}
                value={s}
                onChange={(event) => setS(Number(event.target.value))}
                className="rh-range w-full"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {sTicks.map((tick) => (
                  <button
                    key={tick}
                    type="button"
                    onClick={() => setS(tick)}
                    aria-pressed={Math.abs(s - tick) < 1e-9}
                    className={`min-h-8 rounded-md border px-2.5 py-1 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                      Math.abs(s - tick) < 1e-9
                        ? "border-electric-blue bg-electric-blue text-white"
                        : "border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                    }`}
                  >
                    {tick === 1 ? "1 (pole)" : tick}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="zeta-terms" className="font-medium text-slate-200">
                  Number of terms
                </label>
                <output htmlFor="zeta-terms" className="font-mono text-xs text-sky-300">
                  N = {terms.toLocaleString("en-US")}
                </output>
              </div>
              <input
                id="zeta-terms"
                type="range"
                min={10}
                max={2000}
                step={10}
                value={terms}
                onChange={(event) => setTerms(Number(event.target.value))}
                className="rh-range w-full"
              />
              <p className="mt-2 text-xs text-slate-400">
                Add more terms and watch whether the running total settles toward a limit.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="space-y-4">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <label htmlFor="zeta-prod-s" className="font-medium text-slate-200">
                    Choose s (must be greater than 1)
                  </label>
                  <output htmlFor="zeta-prod-s" className="font-mono text-xs text-sky-300">
                    s = {sProd.toFixed(1)}
                  </output>
                </div>
                <input
                  id="zeta-prod-s"
                  type="range"
                  min={1.1}
                  max={5}
                  step={0.1}
                  value={sProd}
                  onChange={(event) => setSProd(Number(event.target.value))}
                  className="rh-range w-full"
                />
              </div>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm">
                  <label htmlFor="zeta-bound" className="font-medium text-slate-200">
                    Cutoff N (for both formulas)
                  </label>
                  <output htmlFor="zeta-bound" className="font-mono text-xs text-sky-300">
                    N = {bound.toLocaleString("en-US")}
                  </output>
                </div>
                <input
                  id="zeta-bound"
                  type="range"
                  min={10}
                  max={2000}
                  step={10}
                  value={bound}
                  onChange={(event) => setBound(Number(event.target.value))}
                  className="rh-range w-full"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <StatCard label="True value ζ(s)" value={formatNumber(productData.target)} accent="emerald" />
                <StatCard label="Primes up to N" value={productData.primes.length} accent="violet" />
                <StatCard
                  label="Sum over integers n ≤ N"
                  value={formatNumber(productData.sumValue)}
                  hint={`error ≈ ${productData.sumError.toExponential(2)}`}
                  accent="blue"
                />
                <StatCard
                  label="Product over primes p ≤ N"
                  value={formatNumber(productData.product)}
                  hint={`error ≈ ${productData.productError.toExponential(2)}`}
                  accent="blue"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#040914] p-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  One factor for each prime
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {productData.primes.slice(0, 10).map((prime) => (
                    <div
                      key={prime}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] leading-tight text-slate-200"
                    >
                      <span className="block text-blue-300">p = {prime}</span>1 / (1 − {prime}
                      <sup>−{sProd.toFixed(1)}</sup>)
                    </div>
                  ))}
                  {productData.primes.length > 10 && (
                    <div className="flex items-center rounded-xl border border-dashed border-white/15 px-3 py-2 text-[11px] text-slate-400">
                      + {productData.primes.length - 10} more primes up to {bound.toLocaleString("en-US")}
                    </div>
                  )}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-400">
                  Multiply every factor together to approximate ζ(s). The product has one factor per prime — and no
                  factor for composite numbers at all. That is the magic of unique prime factorisation.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-slate-300">
                <p className="font-medium text-white">Euler&apos;s identity</p>
                <p className="rh-math mt-2 text-base text-sky-200">
                  ∑<sub>n=1</sub>
                  <sup>∞</sup> 1/n<sup>s</sup> = ∏<sub>p prime</sub> 1/(1 − p<sup>−s</sup>)
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  For Re(s) &gt; 1, both sides equal ζ(s). The sum uses every whole number; the product uses only primes.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            At s = {sProd.toFixed(1)} with cutoff N = {bound.toLocaleString("en-US")}, the integer sum is within{" "}
            {productData.sumError < 1e-9 ? "machine precision" : productData.sumError.toExponential(2)} of ζ(s), and
            the prime product is within{" "}
            {productData.productError < 1e-9 ? "machine precision" : productData.productError.toExponential(2)}. Raise N
            to watch both errors shrink.
          </p>
        </div>
      )}
    </LabPanel>
  );
}
