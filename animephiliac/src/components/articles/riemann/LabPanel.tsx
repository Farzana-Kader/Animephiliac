import type { ReactNode } from "react";

interface LabPanelProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  /** Hide the standard heading block when the lab provides its own. */
  hideHeader?: boolean;
}

/**
 * Shared dark "lab" surface for the interactive widgets in the Riemann article.
 * It intentionally uses a fixed dark palette so charts and diagrams stay legible
 * in both light and dark site themes.
 */
export function LabPanel({
  id,
  eyebrow = "Interactive lab",
  title,
  description,
  children,
  footer,
  className = "",
  hideHeader = false,
}: LabPanelProps) {
  return (
    <section
      id={id}
      aria-label={hideHeader ? title : undefined}
      aria-labelledby={hideHeader ? undefined : `${slugify(title)}-title`}
      className={`relative overflow-hidden rounded-3xl border border-slate-700/70 bg-[#070d1c] text-white shadow-2xl shadow-slate-950/25 ${className}`}
    >
      <div aria-hidden="true" className="rh-grid pointer-events-none absolute inset-0 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-electric-blue/20 blur-3xl"
      />
      <div className="relative p-5 sm:p-7 lg:p-8">
        {!hideHeader && (
          <header className="mb-6 max-w-3xl">
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-blue-200">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {eyebrow}
            </p>
            <h3
              id={`${slugify(title)}-title`}
              className="text-xl font-semibold tracking-tight text-white sm:text-2xl"
            >
              {title}
            </h3>
            {description && (
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">{description}</p>
            )}
          </header>
        )}
        {children}
        {footer && (
          <footer className="mt-6 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
            {footer}
          </footer>
        )}
      </div>
    </section>
  );
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function StatCard({
  label,
  value,
  hint,
  accent = "blue",
}: {
  label: string;
  value: ReactNode;
  hint?: string;
  accent?: "blue" | "emerald" | "amber" | "violet";
}) {
  const accentBorder = {
    blue: "border-electric-blue/40 bg-electric-blue/10",
    emerald: "border-emerald-400/40 bg-emerald-400/10",
    amber: "border-amber-400/40 bg-amber-400/10",
    violet: "border-violet-400/40 bg-violet-400/10",
  }[accent];

  return (
    <div className={`rounded-2xl border p-4 ${accentBorder}`}>
      <p className="text-[11px] font-medium uppercase tracking-wider text-slate-300">{label}</p>
      <p className="mt-1 font-mono text-xl font-semibold text-white sm:text-2xl">{value}</p>
      {hint && <p className="mt-1 text-xs leading-snug text-slate-400">{hint}</p>}
    </div>
  );
}
