"use client";

import { useState } from "react";
import { LabPanel } from "./LabPanel";
import { ZETA_ZEROS } from "@/data/riemann";

type Tab = "toy" | "trivial" | "nontrivial";

const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: "toy", label: "Warm-up: f(x) = x − 3", hint: "A zero is an input where the output is 0" },
  { id: "trivial", label: "Trivial zeros", hint: "Easy to find, not part of the hypothesis" },
  { id: "nontrivial", label: "Non-trivial zeros", hint: "Complex numbers that carry prime information" },
];

const TRIVIAL_ZEROS = [-2, -4, -6, -8, -10, -12, -14, -16];

function signed(value: number): string {
  if (Math.abs(value) < 1e-9) return "0";
  return value < 0 ? `−${Math.abs(value).toFixed(1)}` : value.toFixed(1);
}

function ToyExample() {
  const [x, setX] = useState(1);
  const y = x - 3;

  // Chart geometry: x from -1 to 7, y from -5 to 5
  const width = 460;
  const height = 280;
  const pad = 36;
  const toX = (value: number) => pad + ((value + 1) / 8) * (width - pad * 2);
  const toY = (value: number) => pad + ((5 - value) / 10) * (height - pad * 2);

  const atZero = Math.abs(y) < 1e-9;

  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-center">
      <div className="rounded-2xl border border-white/10 bg-[#040914] p-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label={`Graph of f(x) = x − 3. The line crosses the horizontal axis at x = 3. Currently x = ${x.toFixed(1)} and f(x) = ${signed(y)}.`}
        >
          {/* grid */}
          {[-4, -2, 2, 4].map((tick) => (
            <g key={tick}>
              <line
                x1={toX(-1)}
                x2={toX(7)}
                y1={toY(tick)}
                y2={toY(tick)}
                stroke="rgba(148,163,184,0.1)"
                strokeWidth={1}
              />
              <line
                x1={toX(tick)}
                x2={toX(tick)}
                y1={toY(-5)}
                y2={toY(5)}
                stroke="rgba(148,163,184,0.1)"
                strokeWidth={1}
              />
            </g>
          ))}

          {/* axes */}
          <line x1={toX(-1)} x2={toX(7)} y1={toY(0)} y2={toY(0)} stroke="rgba(203,213,225,0.6)" strokeWidth={1.5} />
          <line x1={toX(0)} x2={toX(0)} y1={toY(-5)} y2={toY(5)} stroke="rgba(203,213,225,0.6)" strokeWidth={1.5} />
          {[-1, 0, 1, 2, 3, 4, 5, 6, 7].map((tick) => (
            <text
              key={tick}
              x={toX(tick)}
              y={toY(0) + 16}
              textAnchor="middle"
              fontSize={10}
              fill="#94a3b8"
            >
              {tick < 0 ? `−${Math.abs(tick)}` : tick}
            </text>
          ))}
          <text x={toX(7)} y={toY(0) - 8} textAnchor="end" fontSize={11} fill="#cbd5e1">
            x
          </text>
          <text x={toX(0) + 8} y={toY(5) + 4} fontSize={11} fill="#cbd5e1">
            f(x)
          </text>

          {/* line y = x - 3 */}
          <line
            x1={toX(-1)}
            y1={toY(-4)}
            x2={toX(7)}
            y2={toY(4)}
            stroke="#60a5fa"
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          {/* zero marker */}
          <circle cx={toX(3)} cy={toY(0)} r={13} fill="rgba(52,211,153,0.16)" />
          <circle cx={toX(3)} cy={toY(0)} r={5.5} fill="#34d399" stroke="#ecfdf5" strokeWidth={1.5} />
          <text x={toX(3) + 12} y={toY(0) + 26} fontSize={11} fontWeight={600} fill="#6ee7b7">
            zero at x = 3
          </text>

          {/* movable point */}
          <line
            x1={toX(x)}
            x2={toX(x)}
            y1={toY(y)}
            y2={toY(0)}
            stroke="#93c5fd"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            opacity={0.7}
          />
          <line
            x1={toX(x)}
            x2={toX(0)}
            y1={toY(y)}
            y2={toY(y)}
            stroke="#93c5fd"
            strokeDasharray="4 4"
            strokeWidth={1.5}
            opacity={0.5}
          />
          <circle
            cx={toX(x)}
            cy={toY(y)}
            r={atZero ? 7 : 6}
            fill={atZero ? "#34d399" : "#bfdbfe"}
            stroke="#ffffff"
            strokeWidth={2}
          />
        </svg>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Move the input</p>
          <p className="rh-math mt-2 text-2xl text-sky-200">
            f({signed(x)}) = {signed(x)} − 3 = <span className="text-white">{signed(y)}</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300" aria-live="polite">
            {atZero
              ? "The output is 0. So x = 3 is a zero of this function."
              : y > 0
                ? "The output is positive. Slide left toward 3 to bring the line down to the axis."
                : "The output is negative. Slide right toward 3 to bring the line up to the axis."}
          </p>
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <label htmlFor="toy-x" className="font-medium text-slate-200">
              Choose an input x
            </label>
            <span className="font-mono text-xs text-blue-300">x = {signed(x)}</span>
          </div>
          <input
            id="toy-x"
            type="range"
            min={-1}
            max={7}
            step={0.5}
            value={x}
            onChange={(event) => setX(Number(event.target.value))}
            className="rh-range w-full"
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setX(3)}
              aria-pressed={atZero}
              className={`min-h-10 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                atZero
                  ? "border-emerald-400/60 bg-emerald-400/15 text-emerald-100"
                  : "border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/10"
              }`}
            >
              Jump to the zero
            </button>
            <button
              type="button"
              onClick={() => setX(-1)}
              className="min-h-10 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrivialZeros() {
  const width = 700;
  const height = 150;
  const min = -17.5;
  const max = 3.5;
  const pad = 30;
  const toX = (value: number) => pad + ((value - min) / (max - min)) * (width - pad * 2);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-white/10 bg-[#040914] p-3 sm:p-4">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label="Real number line showing trivial zeros at negative even integers −2, −4, −6, −8, −10, −12, −14 and −16, and a pole at s = 1."
        >
          <line
            x1={toX(min)}
            x2={toX(max)}
            y1={height / 2}
            y2={height / 2}
            stroke="rgba(203,213,225,0.55)"
            strokeWidth={1.5}
          />
          <text x={toX(max)} y={height / 2 - 10} textAnchor="end" fontSize={11} fill="#cbd5e1">
            Re(s)
          </text>

          {TRIVIAL_ZEROS.map((value) => (
            <g key={value}>
              <line
                x1={toX(value)}
                x2={toX(value)}
                y1={height / 2 - 6}
                y2={height / 2 + 6}
                stroke="#fbbf24"
                strokeWidth={2}
              />
              <circle cx={toX(value)} cy={height / 2} r={5.5} fill="#fbbf24" stroke="#fffbeb" strokeWidth={1.5} />
              <text x={toX(value)} y={height / 2 + 28} textAnchor="middle" fontSize={11} fill="#fde68a">
                {value}
              </text>
            </g>
          ))}

          {/* pole at 1 */}
          <g>
            <circle cx={toX(1)} cy={height / 2} r={8} fill="rgba(248,113,113,0.15)" stroke="#f87171" strokeWidth={2} />
            <line
              x1={toX(1) - 4}
              y1={height / 2 - 4}
              x2={toX(1) + 4}
              y2={height / 2 + 4}
              stroke="#fca5a5"
              strokeWidth={2}
            />
            <line
              x1={toX(1) + 4}
              y1={height / 2 - 4}
              x2={toX(1) - 4}
              y2={height / 2 + 4}
              stroke="#fca5a5"
              strokeWidth={2}
            />
            <text x={toX(1)} y={height / 2 - 20} textAnchor="middle" fontSize={11} fill="#fca5a5">
              pole at s = 1
            </text>
          </g>

          <text x={toX(0)} y={height / 2 + 28} textAnchor="middle" fontSize={11} fill="#94a3b8">
            0
          </text>
          <text x={toX(-8)} y={height / 2 - 24} textAnchor="middle" fontSize={11} fill="#94a3b8">
            trivial zeros: negative even integers
          </text>
        </svg>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4">
          <p className="text-sm font-semibold text-amber-100">Why &ldquo;trivial&rdquo;?</p>
          <p className="mt-1.5 text-sm leading-relaxed text-amber-50/80">
            When the zeta function is extended to the whole complex plane, its formula contains a factor{" "}
            <span className="rh-math whitespace-nowrap">sin(πs/2)</span>. That factor is zero at every negative even
            integer — so ζ(−2) = ζ(−4) = ζ(−6) = ⋯ = 0 almost by inspection. They are real, easy to locate, and not the
            zeros that carry the deep information about primes.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-sm font-semibold text-white">The zeros that matter</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
            The other zeros are complex numbers. They do not sit on the real number line at all — they live inside the
            vertical strip <span className="rh-math text-sky-200">0 &lt; Re(s) &lt; 1</span>. These are the{" "}
            <strong className="font-semibold text-white">non-trivial zeros</strong>, and the Riemann Hypothesis is
            entirely about them.
          </p>
        </div>
      </div>
    </div>
  );
}

function NontrivialZeros() {
  const [index, setIndex] = useState(0);
  const zero = ZETA_ZEROS[index];

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="rounded-2xl border border-white/10 bg-[#040914] p-4 sm:p-5">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Non-trivial zero #{zero.n} (and its mirror image)
          </p>
          <p className="rh-math mt-3 text-xl font-semibold text-white sm:text-2xl">
            ρ<sub>{zero.n}</sub> = <span className="text-emerald-300">0.5</span> ±{" "}
            <span className="text-sky-300">{Math.abs(zero.gamma).toFixed(9)}</span>
            <span className="rh-rm"> i</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            The first non-trivial zero is{" "}
            <span className="rh-math whitespace-nowrap text-sky-200">½ + 14.1347251417… i</span>. Its conjugate{" "}
            <span className="rh-math whitespace-nowrap text-sky-200">½ − 14.1347251417… i</span> is a zero too, because
            ζ(s) has real coefficients: complex zeros always come in mirror pairs across the real axis.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {ZETA_ZEROS.slice(0, 8).map((item, itemIndex) => {
              const active = itemIndex === index;
              return (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  aria-pressed={active}
                  className={`min-h-10 rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                    active
                      ? "border-electric-blue bg-electric-blue text-white"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:bg-white/10"
                  }`}
                >
                  #{item.n}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-emerald-200">Real part</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-white">0.500000000…</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              Every non-trivial zero ever found has real part exactly ½.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Imaginary part</p>
            <p className="mt-1 font-mono text-2xl font-semibold text-sky-200">
              ± {zero.gamma.toFixed(6)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Zero #{zero.n} sits at height {zero.gamma.toFixed(2)} above the real axis. The heights never fall into a
              simple pattern.
            </p>
          </div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-slate-300">
        A gentle heads-up: the hypothesis is not that <em>these few</em> zeros lie on the line. It is the claim that{" "}
        <strong className="font-semibold text-white">every single non-trivial zero — infinitely many of them — has real part exactly ½</strong>.
        That universal word &ldquo;every&rdquo; is what makes the problem so hard, and it is what the interactive diagram
        in the next section lets you explore.
      </p>
    </div>
  );
}

export function ZeroLab() {
  const [tab, setTab] = useState<Tab>("toy");

  return (
    <LabPanel
      eyebrow="Interactive · what is a zero?"
      title="Zeros: the inputs that make a function vanish"
      description="A zero is simply an input where a function outputs 0. Start with an ordinary straight line, then meet the two families of zeros of the zeta function."
      footer="The first 30 non-trivial zeros used in this article were computed to 13 decimal places. The imaginary parts are rounded for display; the real parts are exactly 1/2 as far as every computation has determined."
    >
      <div
        role="group"
        aria-label="Choose a zero example"
        className="mb-6 flex flex-wrap gap-1 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5"
      >
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={active}
              className={`min-h-11 flex-1 rounded-xl px-3 py-2 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 ${
                active ? "bg-electric-blue text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="block text-sm font-medium">{item.label}</span>
              <span className={`mt-0.5 block text-[11px] leading-snug ${active ? "text-blue-100" : "text-slate-400"}`}>
                {item.hint}
              </span>
            </button>
          );
        })}
      </div>

      <div>
        {tab === "toy" && <ToyExample />}
        {tab === "trivial" && <TrivialZeros />}
        {tab === "nontrivial" && <NontrivialZeros />}
      </div>
    </LabPanel>
  );
}
