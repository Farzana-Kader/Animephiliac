"use client";

import { useMemo, useState } from "react";
import { LabPanel, StatCard } from "./LabPanel";
import { factorize, factorString, isPrimeNumber, primeGaps, primesInRange } from "@/lib/math/primes";

const MIN_VALUE = 2;
const MAX_VALUE = 10_000;
const MAX_SPAN = 500;

const PRESETS = [
  { label: "2 – 100", start: 2, end: 100 },
  { label: "500 – 600", start: 500, end: 600 },
  { label: "1,000 – 1,300", start: 1000, end: 1300 },
  { label: "9,000 – 9,200", start: 9000, end: 9200 },
];

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function PrimeExplorer() {
  const [start, setStart] = useState(2);
  const [end, setEnd] = useState(100);
  const [selected, setSelected] = useState<number | null>(60);
  const [inspectDraft, setInspectDraft] = useState("60");

  const chooseNumber = (value: number | null) => {
    setSelected(value);
    setInspectDraft(value === null ? "" : String(value));
  };

  const primes = useMemo(() => primesInRange(start, end), [start, end]);
  const primeSet = useMemo(() => new Set(primes), [primes]);
  const gaps = useMemo(() => primeGaps(primes), [primes]);
  const span = Math.max(1, end - start + 1);

  const stats = useMemo(() => {
    if (gaps.length === 0) {
      return { average: null as number | null, largest: null as (typeof gaps)[number] | null, twins: 0 };
    }
    let total = 0;
    let largest = gaps[0];
    let twins = 0;
    for (const gap of gaps) {
      total += gap.gap;
      if (gap.gap > largest.gap) largest = gap;
      if (gap.gap === 2) twins += 1;
    }
    return { average: total / gaps.length, largest, twins };
  }, [gaps]);

  const updateStart = (raw: number) => {
    const nextStart = clampInt(raw, MIN_VALUE, MAX_VALUE - 1);
    setStart(nextStart);
    setEnd((current) => {
      const safeCurrent = clampInt(current, MIN_VALUE, MAX_VALUE);
      const desired = Math.max(nextStart + 1, safeCurrent);
      return Math.min(MAX_VALUE, desired, nextStart + MAX_SPAN - 1);
    });
    chooseNumber(null);
  };

  const updateEnd = (raw: number) => {
    const nextEnd = clampInt(raw, MIN_VALUE + 1, MAX_VALUE);
    setEnd(nextEnd);
    setStart((current) => {
      const safeCurrent = clampInt(current, MIN_VALUE, MAX_VALUE - 1);
      const desired = Math.min(nextEnd - 1, safeCurrent);
      return Math.max(MIN_VALUE, desired, nextEnd - MAX_SPAN + 1);
    });
    chooseNumber(null);
  };

  const applyPreset = (presetStart: number, presetEnd: number) => {
    setStart(presetStart);
    setEnd(presetEnd);
    chooseNumber(null);
  };

  const selectedInfo = useMemo(() => {
    if (selected === null) return null;
    const factors = factorize(selected);
    const prime = isPrimeNumber(selected);
    return {
      number: selected,
      factors,
      expression: factorString(selected),
      prime,
    };
  }, [selected]);

  // Gap chart geometry
  const chart = useMemo(() => {
    const barStep = 16;
    const left = 44;
    const right = 18;
    const top = 20;
    const bottom = 34;
    const height = 230;
    const plotHeight = height - top - bottom;
    const width = Math.max(620, left + right + Math.max(gaps.length, 1) * barStep);
    const maxGap = Math.max(2, ...gaps.map((gap) => gap.gap));
    const yMax = Math.ceil(maxGap / 2) * 2;
    const ticks: number[] = [];
    const tickStep = yMax > 20 ? 4 : 2;
    for (let value = 0; value <= yMax; value += tickStep) ticks.push(value);
    return { barStep, left, right, top, bottom, height, plotHeight, width, yMax, ticks };
  }, [gaps]);

  const xTickEvery = Math.max(1, Math.ceil(34 / chart.barStep));

  return (
    <LabPanel
      eyebrow="Interactive · prime explorer"
      title="Explore primes in any range"
      description="Choose a range of up to 500 numbers. Primes light up in blue, composites fade into the background, and the chart underneath shows the gap to the next prime. Click any number to see how it is built from primes."
      footer="Primes are found with the sieve of Eratosthenes in your browser. The chart shows gaps between consecutive primes inside your chosen range; the gap across the range boundary is not included."
    >
      <div className="grid gap-4 sm:grid-cols-[auto_auto_minmax(0,1fr)] sm:items-end">
        <div>
          <label htmlFor="prime-from" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300">
            From
          </label>
          <input
            id="prime-from"
            type="number"
            inputMode="numeric"
            min={MIN_VALUE}
            max={MAX_VALUE - 1}
            value={start}
            onChange={(event) => updateStart(Number(event.target.value))}
            className="w-28 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 font-mono text-base text-white [color-scheme:dark] focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/40"
          />
        </div>
        <div>
          <label htmlFor="prime-to" className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300">
            To
          </label>
          <input
            id="prime-to"
            type="number"
            inputMode="numeric"
            min={start + 1}
            max={MAX_VALUE}
            value={end}
            onChange={(event) => updateEnd(Number(event.target.value))}
            className="w-28 rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 font-mono text-base text-white [color-scheme:dark] focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/40"
          />
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          {PRESETS.map((preset) => {
            const active = start === preset.start && end === preset.end;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset.start, preset.end)}
                aria-pressed={active}
                className={`min-h-10 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                  active
                    ? "border-electric-blue bg-electric-blue text-white"
                    : "border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_17rem]">
        <div>
          <div className="rh-scrollbar max-h-[22rem] overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.02] p-3">
            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: "repeat(auto-fill, minmax(2.4rem, 1fr))" }}
              aria-label={`Numbers from ${start} to ${end}, with primes highlighted`}
            >
              {Array.from({ length: span }, (_, index) => start + index).map((n) => {
                const prime = primeSet.has(n);
                const isSelected = selected === n;
                return (
                  <button
                    key={n}
                    type="button"
                    tabIndex={-1}
                    onClick={() => chooseNumber(n)}
                    title={prime ? `${n} is prime` : `${n} = ${factorString(n)}`}
                    className={`relative flex aspect-square items-center justify-center rounded-lg border font-mono text-[11px] transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 sm:text-xs ${
                      prime
                        ? "border-electric-blue/70 bg-electric-blue/90 font-semibold text-white shadow-[0_0_12px_rgba(59,130,246,0.25)] hover:bg-electric-blue"
                        : "border-white/[0.06] bg-white/[0.02] text-slate-500 hover:border-white/20 hover:text-slate-300"
                    } ${isSelected ? "ring-2 ring-amber-300 ring-offset-2 ring-offset-[#070d1c]" : ""}`}
                  >
                    {n}
                    {prime && (
                      <span
                        aria-hidden="true"
                        className="absolute right-1 top-1 h-1 w-1 rounded-full bg-emerald-300"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-400">
            Showing {span.toLocaleString("en-US")} numbers.{" "}
            <span className="text-slate-300">Blue tiles with a green dot are prime.</span> Click a tile to inspect it.
          </p>
        </div>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Primes in range" value={primes.length} accent="blue" />
            <StatCard
              label="Prime density"
              value={span > 0 ? `${((primes.length / span) * 100).toFixed(1)}%` : "—"}
              accent="emerald"
            />
            <StatCard
              label="Average gap"
              value={stats.average !== null ? stats.average.toFixed(2) : "—"}
              accent="violet"
            />
            <StatCard
              label="Largest gap"
              value={stats.largest ? stats.largest.gap : "—"}
              hint={stats.largest ? `${stats.largest.from} → ${stats.largest.to}` : undefined}
              accent="amber"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <label
              htmlFor="prime-inspect"
              className="block text-[11px] font-medium uppercase tracking-wider text-slate-400"
            >
              Building block inspector
            </label>
            <input
              id="prime-inspect"
              type="number"
              inputMode="numeric"
              min={start}
              max={end}
              value={inspectDraft}
              placeholder={`${start} – ${end}`}
              onChange={(event) => {
                const text = event.target.value;
                setInspectDraft(text);
                const raw = Number(text);
                if (text === "" || !Number.isFinite(raw)) {
                  setSelected(null);
                } else if (raw >= start && raw <= end) {
                  setSelected(Math.round(raw));
                }
              }}
              onBlur={() => {
                if (inspectDraft === "") return;
                const raw = Number(inspectDraft);
                const next = Number.isFinite(raw) ? clampInt(raw, start, end) : null;
                chooseNumber(next);
              }}
              className="mt-2 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 font-mono text-base text-white [color-scheme:dark] focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/40"
            />
            <div className="mt-3" aria-live="polite">
              {selectedInfo ? (
              <>
                <p className="font-mono text-lg font-semibold text-white">
                  {selectedInfo.number}
                  {selectedInfo.prime ? " is prime" : ""}
                </p>
                {selectedInfo.prime ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Its only positive divisors are 1 and itself — it cannot be factored into smaller whole numbers.
                  </p>
                ) : selectedInfo.number === 1 ? (
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    1 is neither prime nor composite. Primes are defined as numbers with exactly two positive divisors.
                  </p>
                ) : (
                  <>
                    <p className="rh-math mt-1 text-sm text-sky-200">
                      {selectedInfo.number} = {selectedInfo.expression}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selectedInfo.factors.flatMap(({ prime, exponent }) =>
                        Array.from({ length: exponent }, (_, i) => (
                          <span
                            key={`${prime}-${i}`}
                            className="rounded-md border border-blue-400/30 bg-blue-400/10 px-2 py-1 font-mono text-xs text-blue-100"
                          >
                            {prime}
                          </span>
                        )),
                      )}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400">
                      Every composite number has exactly one prime factorisation, apart from the order of the factors.
                    </p>
                  </>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-400">
                Select any number tile — or type a number above — to see its prime factorisation.
              </p>
            )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-white">Gaps between consecutive primes</h4>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-emerald-400" /> gap 2 (twin primes)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-electric-blue" /> gap 4
            </span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-sm bg-violet-400" /> other gaps
            </span>
          </div>
        </div>

        {gaps.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-6 text-sm text-slate-400">
            There are no consecutive primes inside this range. Try a wider range or press the 2 – 100 preset.
          </div>
        ) : (
          <div className="rh-scrollbar overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] p-2">
            <svg
              viewBox={`0 0 ${chart.width} ${chart.height}`}
              style={{ minWidth: chart.width }}
              className="h-auto w-full"
              role="img"
              aria-label={`Bar chart of ${gaps.length} prime gaps in this range. Largest gap is ${stats.largest?.gap} between ${stats.largest?.from} and ${stats.largest?.to}. ${stats.twins} gaps of size 2 (twin primes).`}
            >
              {chart.ticks.map((tick) => {
                const y = chart.top + chart.plotHeight - (tick / chart.yMax) * chart.plotHeight;
                return (
                  <g key={tick}>
                    <line
                      x1={chart.left}
                      x2={chart.width - chart.right}
                      y1={y}
                      y2={y}
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth={1}
                    />
                    <text x={chart.left - 8} y={y + 4} textAnchor="end" fontSize={11} fill="#94a3b8">
                      {tick}
                    </text>
                  </g>
                );
              })}

              {gaps.map((gap, index) => {
                const barHeight = (gap.gap / chart.yMax) * chart.plotHeight;
                const x = chart.left + index * chart.barStep + (chart.barStep - 9) / 2;
                const y = chart.top + chart.plotHeight - barHeight;
                const fill = gap.gap === 2 ? "#34d399" : gap.gap === 4 ? "#3b82f6" : "#a78bfa";
                return (
                  <g key={`${gap.from}-${gap.to}`}>
                    <rect
                      x={x}
                      y={y}
                      width={9}
                      height={Math.max(barHeight, 1)}
                      rx={2}
                      fill={fill}
                      opacity={0.92}
                    >
                      <title>{`${gap.from} → ${gap.to}: gap ${gap.gap}`}</title>
                    </rect>
                    {index % xTickEvery === 0 && (
                      <text
                        x={x + 4.5}
                        y={chart.height - 12}
                        textAnchor="middle"
                        fontSize={10}
                        fill="#94a3b8"
                      >
                        {gap.from}
                      </text>
                    )}
                  </g>
                );
              })}

              <line
                x1={chart.left}
                x2={chart.width - chart.right}
                y1={chart.top + chart.plotHeight}
                y2={chart.top + chart.plotHeight}
                stroke="rgba(148,163,184,0.45)"
                strokeWidth={1}
              />
            </svg>
          </div>
        )}
        <p className="mt-2 text-xs text-slate-400">
          Each bar is the jump from one prime to the next. Twin primes (gap 2) keep appearing, but the gaps never settle into a simple periodic pattern — the deepest reason mathematicians care about the overall distribution.
        </p>
      </div>
    </LabPanel>
  );
}
