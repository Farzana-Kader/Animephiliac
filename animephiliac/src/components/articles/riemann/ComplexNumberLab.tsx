"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { LabPanel } from "./LabPanel";

const DOMAIN = 4;
const VIEW = 400;
const PADDING = 40;
const PLOT = VIEW - PADDING * 2;
const UNIT = PLOT / (DOMAIN * 2);

function toX(sigma: number): number {
  return PADDING + (sigma + DOMAIN) * UNIT;
}

function toY(t: number): number {
  return PADDING + (DOMAIN - t) * UNIT;
}

function clamp(value: number): number {
  return Math.max(-DOMAIN, Math.min(DOMAIN, value));
}

function roundTenth(value: number): number {
  return Math.round(value * 10) / 10;
}

function signed(value: number, digits = 1): string {
  const formatted = Math.abs(value).toFixed(digits);
  if (value < 0) return `− ${formatted}`;
  return `+ ${formatted}`;
}

const PRESETS = [
  { label: "3 + 2i", sigma: 3, t: 2 },
  { label: "½ + 2i", sigma: 0.5, t: 2 },
  { label: "−1 − 1i", sigma: -1, t: -1 },
];

export function ComplexNumberLab() {
  const [sigma, setSigma] = useState(1.5);
  const [t, setT] = useState(2);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  const updateFromPointer = (event: ReactPointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * VIEW;
    const y = ((event.clientY - rect.top) / rect.height) * VIEW;
    const nextSigma = clamp(Math.round(((x - PADDING) / UNIT - DOMAIN) * 10) / 10);
    const nextT = clamp(Math.round((DOMAIN - (y - PADDING) / UNIT) * 10) / 10);
    setSigma(nextSigma);
    setT(nextT);
  };

  const pointX = toX(sigma);
  const pointY = toY(t);
  const ticks = [-4, -3, -2, -1, 1, 2, 3, 4];

  return (
    <LabPanel
      eyebrow="Interactive · complex plane"
      title="Build a complex number s = σ + it"
      description="Drag the glowing point, or use the sliders. Moving left or right changes the real part σ; moving up or down changes the imaginary part t. The same picture will later hold the zeros of the zeta function."
      footer="A complex number has two coordinates, just like a point on a map. The horizontal coordinate is the real part and the vertical coordinate is the coefficient of i, where i² = −1."
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-center">
        <div className="rounded-2xl border border-white/10 bg-[#040914] p-3">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${VIEW} ${VIEW}`}
            className="h-auto w-full touch-none select-none"
            role="img"
            aria-label={`Complex plane with point s = ${sigma.toFixed(1)} ${signed(t)}i at real part ${sigma.toFixed(1)} and imaginary part ${t.toFixed(1)}.`}
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
              updateFromPointer(event);
            }}
            onPointerMove={(event) => {
              if (dragging) updateFromPointer(event);
            }}
            onPointerUp={(event) => {
              setDragging(false);
              event.currentTarget.releasePointerCapture(event.pointerId);
            }}
            onPointerCancel={() => setDragging(false)}
          >
            <defs>
              <radialGradient id="complex-point-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* grid */}
            {ticks.map((tick) => (
              <g key={tick}>
                <line
                  x1={toX(tick)}
                  x2={toX(tick)}
                  y1={PADDING}
                  y2={VIEW - PADDING}
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth={1}
                />
                <line
                  x1={PADDING}
                  x2={VIEW - PADDING}
                  y1={toY(tick)}
                  y2={toY(tick)}
                  stroke="rgba(148,163,184,0.14)"
                  strokeWidth={1}
                />
                <text x={toX(tick)} y={VIEW - PADDING + 20} textAnchor="middle" fontSize={11} fill="#94a3b8">
                  {tick < 0 ? `−${Math.abs(tick)}` : tick}
                </text>
                <text x={PADDING - 12} y={toY(tick) + 4} textAnchor="end" fontSize={11} fill="#94a3b8">
                  {tick < 0 ? `−${Math.abs(tick)}i` : `${tick}i`}
                </text>
              </g>
            ))}

            {/* axes */}
            <line x1={PADDING} x2={VIEW - PADDING} y1={toY(0)} y2={toY(0)} stroke="rgba(203,213,225,0.65)" strokeWidth={1.5} />
            <line x1={toX(0)} x2={toX(0)} y1={PADDING} y2={VIEW - PADDING} stroke="rgba(203,213,225,0.65)" strokeWidth={1.5} />
            <text x={VIEW - PADDING} y={toY(0) - 10} textAnchor="end" fontSize={12} fill="#cbd5e1">
              Re (σ)
            </text>
            <text x={toX(0) + 10} y={PADDING + 4} fontSize={12} fill="#cbd5e1">
              Im (t)
            </text>
            <text x={toX(0) + 6} y={toY(0) + 16} fontSize={11} fill="#94a3b8">
              0
            </text>

            {/* projections */}
            <line
              x1={pointX}
              x2={pointX}
              y1={pointY}
              y2={toY(0)}
              stroke="#60a5fa"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              opacity={0.75}
            />
            <line
              x1={pointX}
              x2={toX(0)}
              y1={pointY}
              y2={pointY}
              stroke="#34d399"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              opacity={0.75}
            />

            {/* point */}
            <circle cx={pointX} cy={pointY} r={26} fill="url(#complex-point-glow)" />
            <circle cx={pointX} cy={pointY} r={7} fill="#bfdbfe" stroke="#ffffff" strokeWidth={2} />
            <text
              x={Math.min(pointX + 12, VIEW - PADDING - 70)}
              y={Math.max(pointY - 12, PADDING + 12)}
              fontSize={12}
              fontWeight={600}
              fill="#e0f2fe"
            >
              s = {sigma.toFixed(1)} {signed(t)}i
            </text>
          </svg>
          <p className="px-2 pb-1 text-center text-[11px] text-slate-500">
            Drag anywhere on the plane to move the point
          </p>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Your complex number</p>
            <p className="rh-math mt-1 text-2xl font-semibold text-sky-200 sm:text-3xl">
              s = {sigma.toFixed(1)} {signed(t)}i
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border border-blue-400/25 bg-blue-400/10 p-3">
                <dt className="text-[11px] uppercase tracking-wider text-blue-200">Real part σ</dt>
                <dd className="mt-0.5 font-mono text-lg text-white">{sigma.toFixed(1)}</dd>
                <dd className="mt-1 text-xs text-slate-400">horizontal position</dd>
              </div>
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3">
                <dt className="text-[11px] uppercase tracking-wider text-emerald-200">Imaginary part t</dt>
                <dd className="mt-0.5 font-mono text-lg text-white">{t.toFixed(1)}</dd>
                <dd className="mt-1 text-xs text-slate-400">vertical position</dd>
              </div>
            </dl>
          </div>

          <div className="space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="complex-sigma" className="font-medium text-slate-200">
                  Real part σ
                </label>
                <span className="font-mono text-xs text-blue-300">{sigma.toFixed(1)}</span>
              </div>
              <input
                id="complex-sigma"
                type="range"
                min={-DOMAIN}
                max={DOMAIN}
                step={0.1}
                value={sigma}
                onChange={(event) => setSigma(Number(event.target.value))}
                className="rh-range w-full"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <label htmlFor="complex-t" className="font-medium text-slate-200">
                  Imaginary part t
                </label>
                <span className="font-mono text-xs text-emerald-300">{t.toFixed(1)}</span>
              </div>
              <input
                id="complex-t"
                type="range"
                min={-DOMAIN}
                max={DOMAIN}
                step={0.1}
                value={t}
                onChange={(event) => setT(Number(event.target.value))}
                className="rh-range w-full"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const active = roundTenth(sigma) === preset.sigma && roundTenth(t) === preset.t;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSigma(preset.sigma);
                    setT(preset.t);
                  }}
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
      </div>
    </LabPanel>
  );
}
