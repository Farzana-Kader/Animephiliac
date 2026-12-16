"use client";

import { useCallback, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { LabPanel } from "./LabPanel";
import { ZETA_ZEROS } from "@/data/riemann";

const W = 720;
const H = 500;
const MARGIN = { left: 56, right: 18, top: 30, bottom: 44 };
const PLOT_W = W - MARGIN.left - MARGIN.right;
const PLOT_H = H - MARGIN.top - MARGIN.bottom;
const PLOT_RIGHT = W - MARGIN.right;
const PLOT_BOTTOM = H - MARGIN.bottom;

interface View {
  /** Real part at the centre of the plot. */
  sc: number;
  /** Imaginary part at the centre of the plot. */
  tc: number;
  /** Width of the visible real-part range. */
  ss: number;
  /** Height of the visible imaginary-part range. */
  ts: number;
}

const DEFAULT_VIEW: View = { sc: 0.2, tc: 26, ss: 5.2, ts: 64 };

const PRESETS: { label: string; view: View }[] = [
  { label: "Overview", view: DEFAULT_VIEW },
  { label: "Critical strip", view: { sc: 0.5, tc: 26, ss: 1.8, ts: 64 } },
  { label: "First zero", view: { sc: 0.5, tc: 14.13, ss: 1.1, ts: 8 } },
  { label: "Trivial zeros", view: { sc: -2.2, tc: 0, ss: 5.6, ts: 12 } },
];

const TRIVIAL_ZEROS = [-2, -4, -6, -8, -10, -12, -14, -16, -18, -20];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function clampView(view: View): View {
  const ss = clamp(view.ss, 0.45, 9);
  const ts = clamp(view.ts, 3.5, 170);
  const sc = clamp(view.sc, -4, 4.5);
  const tc = clamp(view.tc, -60, 90);
  return { sc, tc, ss, ts };
}

function niceStep(range: number, target: number): number {
  const rough = range / target;
  const power = Math.pow(10, Math.floor(Math.log10(rough)));
  const normalised = rough / power;
  const factor = normalised < 1.5 ? 1 : normalised < 3 ? 2 : normalised < 7 ? 5 : 10;
  return factor * power;
}

function ticksFor(min: number, max: number, target: number): { values: number[]; step: number } {
  const step = niceStep(max - min, target);
  const first = Math.ceil(min / step - 1e-9) * step;
  const values: number[] = [];
  for (let value = first; value <= max + step * 1e-6; value += step) {
    const rounded = Number(value.toFixed(10));
    values.push(Object.is(rounded, -0) ? 0 : rounded);
    if (values.length > 60) break;
  }
  return { values, step };
}

function formatTick(value: number, step: number): string {
  const decimals = Math.max(0, Math.min(4, -Math.floor(Math.log10(step) + 1e-9)));
  const text = value.toFixed(decimals);
  return text.replace("-", "−");
}

type HoveredZero = { n: number; sign: 1 | -1 };

export function CriticalStripLab() {
  const [view, setView] = useState<View>(DEFAULT_VIEW);
  const [selected, setSelected] = useState<number | null>(1);
  const [hovered, setHovered] = useState<HoveredZero | null>(null);
  const [dragging, setDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragRef = useRef<{ pointerId: number; lastX: number; lastY: number } | null>(null);

  const xMin = view.sc - view.ss / 2;
  const xMax = view.sc + view.ss / 2;
  const yMin = view.tc - view.ts / 2;
  const yMax = view.tc + view.ts / 2;

  const sx = useCallback(
    (sigma: number) => MARGIN.left + ((sigma - xMin) / view.ss) * PLOT_W,
    [xMin, view.ss],
  );
  const sy = useCallback(
    (t: number) => MARGIN.top + ((yMax - t) / view.ts) * PLOT_H,
    [yMax, view.ts],
  );

  const sigmaTicks = useMemo(() => ticksFor(xMin, xMax, 6), [xMin, xMax]);
  const tTicks = useMemo(() => ticksFor(yMin, yMax, 6), [yMin, yMax]);

  const selectedZero = selected !== null ? ZETA_ZEROS.find((zero) => zero.n === selected) ?? null : null;
  const hoveredZero = hovered ? ZETA_ZEROS.find((zero) => zero.n === hovered.n) ?? null : null;

  const stripWidthPx = sx(1) - sx(0);
  const stripVisible = sx(1) > MARGIN.left && sx(0) < PLOT_RIGHT;
  const lineX = sx(0.5);
  const lineVisible = lineX >= MARGIN.left && lineX <= PLOT_RIGHT;
  const showStripLabel = stripVisible && stripWidthPx > 104;
  const showZeroLabels = view.ts <= 82;
  const showRealAxis = yMin <= 0 && yMax >= 0;
  const showImagAxis = xMin <= 0 && xMax >= 0;

  const updateView = (next: View) => setView(clampView(next));

  const zoomBy = (factor: number) => {
    setView((current) =>
      clampView({
        ...current,
        ss: current.ss * factor,
        ts: current.ts * factor,
      }),
    );
  };

  const focusZero = (n: number) => {
    const zero = ZETA_ZEROS.find((item) => item.n === n);
    if (!zero) return;
    setSelected(n);
    setHovered(null);
    setView((current) =>
      clampView({
        sc: 0.5,
        tc: zero.gamma,
        ss: Math.min(current.ss, 2.2),
        ts: Math.min(current.ts, 20),
      }),
    );
  };

  const handlePointerDown = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, lastX: event.clientX, lastY: event.clientY };
    setDragging(true);
    setHovered(null);
  };

  const handlePointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
    const drag = dragRef.current;
    const svg = svgRef.current;
    if (!drag || !svg) return;
    if (drag.pointerId !== event.pointerId) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dx = ((event.clientX - drag.lastX) / rect.width) * W;
    const dy = ((event.clientY - drag.lastY) / rect.height) * H;
    drag.lastX = event.clientX;
    drag.lastY = event.clientY;
    setView((current) =>
      clampView({
        ...current,
        sc: current.sc - (dx / PLOT_W) * current.ss,
        tc: current.tc + (dy / PLOT_H) * current.ts,
      }),
    );
  };

  const endDrag = (event: ReactPointerEvent<SVGSVGElement>) => {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
      setDragging(false);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const visibleZeros = useMemo(() => {
    const list: { n: number; gamma: number; sign: 1 | -1; x: number; y: number }[] = [];
    for (const zero of ZETA_ZEROS) {
      for (const sign of [1, -1] as const) {
        const t = sign * zero.gamma;
        if (t < yMin - view.ts * 0.05 || t > yMax + view.ts * 0.05) continue;
        list.push({
          n: zero.n,
          gamma: zero.gamma,
          sign,
          x: sx(0.5),
          y: sy(t),
        });
      }
    }
    return list;
  }, [sx, sy, yMin, yMax, view.ts]);

  const tooltip = useMemo(() => {
    if (!hovered || !hoveredZero) return null;
    const t = hovered.sign * hoveredZero.gamma;
    const px = sx(0.5);
    const py = sy(t);
    if (px < MARGIN.left || px > PLOT_RIGHT || py < MARGIN.top - 2 || py > PLOT_BOTTOM + 2) return null;
    const boxW = 202;
    const boxH = 58;
    let x = px + 14;
    if (x + boxW > W - 6) x = px - boxW - 14;
    x = clamp(x, 6, W - boxW - 6);
    let y = py - boxH - 12;
    if (y < 6) y = py + 14;
    y = clamp(y, 6, H - boxH - 6);
    return { x, y, boxW, boxH, sign: hovered.sign, gamma: hoveredZero.gamma, n: hoveredZero.n };
  }, [hovered, hoveredZero, sx, sy]);

  const ariaLabel = `Interactive zoomable complex plane. Visible real parts run from ${xMin.toFixed(1)} to ${xMax.toFixed(
    1,
  )}; visible imaginary parts run from ${yMin.toFixed(1)} to ${yMax.toFixed(
    1,
  )}. The critical strip between real part 0 and 1 is shaded, and the critical line at real part one half is highlighted. Glowing gold points are non-trivial zeros of the zeta function located on that line.`;

  return (
    <LabPanel
      eyebrow="Interactive · the critical strip"
      title="Explore the strip, the line, and the zeros"
      description="Shade of blue: the critical strip 0 < Re(s) < 1. Glowing green: the critical line Re(s) = ½. Every gold point is a non-trivial zero of ζ(s). Drag to pan, zoom in, hover over a zero for a tooltip, or jump straight to one."
      footer="Schematic view: the vertical imaginary axis is compressed relative to the real axis so both the narrow strip and the tall zero heights fit on screen. Zero heights are shown to six decimal places; their real parts are exactly 1/2 to the precision of every computation to date."
    >
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <div>
          <div className="rounded-2xl border border-white/10 bg-[#040914] p-2 sm:p-3">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${W} ${H}`}
              className={`h-auto w-full touch-none select-none rounded-xl ${
                dragging ? "cursor-grabbing" : "cursor-grab"
              }`}
              role="img"
              aria-label={ariaLabel}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onPointerLeave={() => {
                if (!dragRef.current) setHovered(null);
              }}
            >
              <defs>
                <clipPath id="critical-strip-plot-clip">
                  <rect x={MARGIN.left} y={MARGIN.top} width={PLOT_W} height={PLOT_H} rx={8} />
                </clipPath>
                <radialGradient id="critical-zero-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* background and plot frame */}
              <rect x={0} y={0} width={W} height={H} fill="#040914" rx={12} />
              <rect
                x={MARGIN.left}
                y={MARGIN.top}
                width={PLOT_W}
                height={PLOT_H}
                rx={8}
                fill="#050c1b"
                stroke="rgba(148,163,184,0.28)"
                strokeWidth={1}
              />

              {/* axis labels in the margins */}
              <text x={PLOT_RIGHT} y={H - 8} textAnchor="end" fontSize={12} fill="#94a3b8">
                Re(s) →
              </text>
              <text x={MARGIN.left} y={MARGIN.top - 10} fontSize={12} fill="#94a3b8">
                ↑ Im(s)
              </text>

              {sigmaTicks.values.map((tick) => (
                <text
                  key={`sigma-label-${tick}`}
                  x={sx(tick)}
                  y={PLOT_BOTTOM + 18}
                  textAnchor="middle"
                  fontSize={11}
                  fill="#94a3b8"
                >
                  {formatTick(tick, sigmaTicks.step)}
                </text>
              ))}
              {tTicks.values.map((tick) => (
                <text
                  key={`t-label-${tick}`}
                  x={MARGIN.left - 8}
                  y={sy(tick) + 4}
                  textAnchor="end"
                  fontSize={11}
                  fill="#94a3b8"
                >
                  {formatTick(tick, tTicks.step)}
                </text>
              ))}

              <g clipPath="url(#critical-strip-plot-clip)">
                {/* grid */}
                {sigmaTicks.values.map((tick) => (
                  <line
                    key={`sigma-grid-${tick}`}
                    x1={sx(tick)}
                    x2={sx(tick)}
                    y1={MARGIN.top}
                    y2={PLOT_BOTTOM}
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth={1}
                  />
                ))}
                {tTicks.values.map((tick) => (
                  <line
                    key={`t-grid-${tick}`}
                    x1={MARGIN.left}
                    x2={PLOT_RIGHT}
                    y1={sy(tick)}
                    y2={sy(tick)}
                    stroke="rgba(148,163,184,0.12)"
                    strokeWidth={1}
                  />
                ))}

                {/* critical strip */}
                {stripVisible && (
                  <g>
                    <rect
                      x={sx(0)}
                      y={MARGIN.top}
                      width={Math.max(0, stripWidthPx)}
                      height={PLOT_H}
                      fill="rgba(59,130,246,0.16)"
                    />
                    <line
                      x1={sx(0)}
                      x2={sx(0)}
                      y1={MARGIN.top}
                      y2={PLOT_BOTTOM}
                      stroke="rgba(96,165,250,0.65)"
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                    />
                    <line
                      x1={sx(1)}
                      x2={sx(1)}
                      y1={MARGIN.top}
                      y2={PLOT_BOTTOM}
                      stroke="rgba(96,165,250,0.65)"
                      strokeWidth={1.5}
                      strokeDasharray="5 4"
                    />
                  </g>
                )}

                {/* axes */}
                {showRealAxis && (
                  <line
                    x1={MARGIN.left}
                    x2={PLOT_RIGHT}
                    y1={sy(0)}
                    y2={sy(0)}
                    stroke="rgba(203,213,225,0.55)"
                    strokeWidth={1.25}
                  />
                )}
                {showImagAxis && (
                  <line
                    x1={sx(0)}
                    x2={sx(0)}
                    y1={MARGIN.top}
                    y2={PLOT_BOTTOM}
                    stroke="rgba(203,213,225,0.55)"
                    strokeWidth={1.25}
                  />
                )}

                {/* critical line */}
                {lineVisible && (
                  <g>
                    <line
                      x1={lineX}
                      x2={lineX}
                      y1={MARGIN.top}
                      y2={PLOT_BOTTOM}
                      stroke="rgba(52,211,153,0.22)"
                      strokeWidth={10}
                    />
                    <line
                      x1={lineX}
                      x2={lineX}
                      y1={MARGIN.top}
                      y2={PLOT_BOTTOM}
                      stroke="#34d399"
                      strokeWidth={2}
                    />
                    <text
                      x={lineX}
                      y={MARGIN.top + (showStripLabel ? 36 : 18)}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={600}
                      fill="#6ee7b7"
                    >
                      Re(s) = ½
                    </text>
                  </g>
                )}
                {stripVisible && showStripLabel && (
                  <text
                    x={(sx(0) + sx(1)) / 2}
                    y={MARGIN.top + 18}
                    textAnchor="middle"
                    fontSize={11}
                    fill="#93c5fd"
                  >
                    critical strip
                  </text>
                )}

                {/* trivial zeros on the real axis */}
                {showRealAxis &&
                  TRIVIAL_ZEROS.filter((value) => value >= xMin && value <= xMax).map((value) => {
                    const cx = sx(value);
                    const cy = sy(0);
                    return (
                      <g key={`trivial-${value}`}>
                        <circle cx={cx} cy={cy} r={7.5} fill="rgba(251,191,36,0.14)" />
                        <rect
                          x={cx - 4}
                          y={cy - 4}
                          width={8}
                          height={8}
                          transform={`rotate(45 ${cx} ${cy})`}
                          fill="#fbbf24"
                          stroke="#fffbeb"
                          strokeWidth={1.2}
                        />
                        <text x={cx} y={cy + 21} textAnchor="middle" fontSize={10} fill="#fde68a">
                          {value.toString().replace("-", "−")}
                        </text>
                      </g>
                    );
                  })}

                {/* pole at s = 1 */}
                {showRealAxis && xMin <= 1 && xMax >= 1 && (
                  <g>
                    <circle
                      cx={sx(1)}
                      cy={sy(0)}
                      r={9}
                      fill="rgba(248,113,113,0.14)"
                      stroke="#f87171"
                      strokeWidth={1.8}
                    />
                    <line
                      x1={sx(1) - 4}
                      x2={sx(1) + 4}
                      y1={sy(0) - 4}
                      y2={sy(0) + 4}
                      stroke="#fca5a5"
                      strokeWidth={1.8}
                    />
                    <line
                      x1={sx(1) + 4}
                      x2={sx(1) - 4}
                      y1={sy(0) - 4}
                      y2={sy(0) + 4}
                      stroke="#fca5a5"
                      strokeWidth={1.8}
                    />
                    <text
                      x={sx(1) + 14}
                      y={sy(0) - 10}
                      textAnchor={sx(1) > W - 180 ? "end" : "start"}
                      dx={sx(1) > W - 180 ? -28 : 0}
                      fontSize={10.5}
                      fill="#fca5a5"
                    >
                      pole at s = 1 (not a zero)
                    </text>
                  </g>
                )}

                {/* non-trivial zeros */}
                {visibleZeros.map((zero) => {
                  const isSelected = selected === zero.n;
                  const isHovered = hovered?.n === zero.n && hovered.sign === zero.sign;
                  return (
                    <g
                      key={`${zero.n}-${zero.sign}`}
                      onPointerDown={(event) => {
                        event.stopPropagation();
                        setSelected(zero.n);
                      }}
                      onPointerEnter={() => {
                        if (!dragRef.current) setHovered({ n: zero.n, sign: zero.sign });
                      }}
                      onPointerLeave={() => {
                        setHovered((current) =>
                          current && current.n === zero.n && current.sign === zero.sign ? null : current,
                        );
                      }}
                      style={{ cursor: "pointer" }}
                    >
                      <circle cx={zero.x} cy={zero.y} r={15} fill="transparent" />
                      <circle cx={zero.x} cy={zero.y} r={15} fill="url(#critical-zero-glow)" opacity={0.9} />
                      {(isSelected || isHovered) && (
                        <circle
                          cx={zero.x}
                          cy={zero.y}
                          r={10}
                          fill="none"
                          stroke={isSelected ? "#ffffff" : "#fde68a"}
                          strokeWidth={2}
                          opacity={0.95}
                        />
                      )}
                      <circle
                        cx={zero.x}
                        cy={zero.y}
                        r={isSelected || isHovered ? 5.5 : 4.6}
                        fill="#fbbf24"
                        stroke="#fffbeb"
                        strokeWidth={1.4}
                      />
                      {showZeroLabels && (
                        <text x={zero.x + 11} y={zero.y + 3.5} fontSize={10} fill="#fde68a" opacity={0.9}>
                          {zero.sign === 1 ? zero.n : `${zero.n}′`}
                        </text>
                      )}
                    </g>
                  );
                })}
              </g>

              {/* hover tooltip */}
              {tooltip && tooltip.gamma && (
                <g pointerEvents="none">
                  <rect
                    x={tooltip.x}
                    y={tooltip.y}
                    width={tooltip.boxW}
                    height={tooltip.boxH}
                    rx={9}
                    fill="#0b1224"
                    stroke="rgba(148,163,184,0.45)"
                    strokeWidth={1}
                  />
                  <text x={tooltip.x + 11} y={tooltip.y + 17} fontSize={11} fontWeight={600} fill="#ffffff">
                    Non-trivial zero #{tooltip.n}
                  </text>
                  <text
                    x={tooltip.x + 11}
                    y={tooltip.y + 33}
                    fontSize={10.5}
                    fill="#bae6fd"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    s = ½ {tooltip.sign === 1 ? "+" : "−"} {tooltip.gamma.toFixed(6)} i
                  </text>
                  <text x={tooltip.x + 11} y={tooltip.y + 48} fontSize={10} fill="#6ee7b7">
                    Re(s) = 0.500000000… (on the critical line)
                  </text>
                </g>
              )}
            </svg>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-2 text-[11px] text-slate-400">
              <span>Drag to pan · use the zoom buttons · hover or tap a zero</span>
              <span className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-400" /> zero
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rotate-45 bg-amber-400" /> trivial zero
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full border border-red-400" /> pole
                </span>
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => zoomBy(0.72)}
                aria-label="Zoom in"
                className="min-h-10 min-w-10 rounded-lg px-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => zoomBy(1 / 0.72)}
                aria-label="Zoom out"
                className="min-h-10 min-w-10 rounded-lg px-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                −
              </button>
            </div>
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setHovered(null);
                  updateView(preset.view);
                }}
                className="min-h-10 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4" aria-live="polite">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">Selected zero</p>
              {selectedZero && (
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 font-mono text-[10px] text-amber-200">
                  #{selectedZero.n}
                </span>
              )}
            </div>
            {selectedZero ? (
              <>
                <p className="rh-math mt-2 text-lg font-semibold leading-snug text-white">
                  ρ<sub>{selectedZero.n}</sub> = ½ ± {selectedZero.gamma.toFixed(6)} i
                </p>
                <dl className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">Real part</dt>
                    <dd className="font-mono text-emerald-300">0.500000000…</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">Imaginary part</dt>
                    <dd className="font-mono text-sky-300">± {selectedZero.gamma.toFixed(9)}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-slate-400">Distance from line</dt>
                    <dd className="font-mono text-white">0</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-slate-400">
                  Click another glowing point or choose a zero below to inspect it.
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-400">Click a glowing point on the critical line to inspect a zero.</p>
            )}
          </div>

          <div>
            <label
              htmlFor="zero-jump"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Jump to a zero
            </label>
            <select
              id="zero-jump"
              value={selected ?? ""}
              onChange={(event) => {
                const value = Number(event.target.value);
                if (Number.isFinite(value) && value > 0) focusZero(value);
              }}
              className="w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2 font-mono text-sm text-white [color-scheme:dark] focus:border-electric-blue focus:outline-none focus:ring-2 focus:ring-electric-blue/40"
            >
              {selected === null && <option value="">Choose a zero…</option>}
              {ZETA_ZEROS.map((zero) => (
                <option key={zero.n} value={zero.n}>
                  #{zero.n} — ½ + {zero.gamma.toFixed(4)} i
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Jumping zooms in on that height and centres the view on the critical line.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-400/20 bg-blue-400/[0.07] p-4 text-xs leading-relaxed text-slate-300">
            <p className="font-semibold text-white">What are you looking at?</p>
            <ul className="mt-2 space-y-1.5">
              <li>
                <strong className="font-medium text-sky-200">Critical strip:</strong> the open region 0 &lt; Re(s) &lt; 1.
                Every non-trivial zero is known to lie inside it.
              </li>
              <li>
                <strong className="font-medium text-emerald-200">Critical line:</strong> the vertical line Re(s) = ½ that
                slices the strip exactly in half.
              </li>
              <li>
                <strong className="font-medium text-amber-200">Zeros:</strong> gold points at ½ ± iγ. The primed labels
                (1′, 2′, …) mark the mirror zeros below the real axis.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-400">
            <p className="font-medium text-slate-200">Try this</p>
            <p className="mt-1.5">
              Press <span className="text-slate-200">Critical strip</span>, then zoom in on zero #1. Notice that the
              gold point sits precisely on the green line. Now zoom out and drag downward to find its mirror twin below
              the real axis.
            </p>
          </div>
        </aside>
      </div>
    </LabPanel>
  );
}
