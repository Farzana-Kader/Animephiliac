const FLOATING_PRIMES = [
  { value: "2", left: "6%", top: "18%", size: "text-5xl", delay: "0s", opacity: "opacity-20" },
  { value: "3", left: "18%", top: "72%", size: "text-3xl", delay: "1.2s", opacity: "opacity-15" },
  { value: "5", left: "42%", top: "12%", size: "text-2xl", delay: "0.4s", opacity: "opacity-15" },
  { value: "7", left: "88%", top: "20%", size: "text-4xl", delay: "2s", opacity: "opacity-20" },
  { value: "11", left: "72%", top: "82%", size: "text-3xl", delay: "0.8s", opacity: "opacity-15" },
  { value: "13", left: "93%", top: "62%", size: "text-2xl", delay: "1.7s", opacity: "opacity-15" },
  { value: "17", left: "55%", top: "90%", size: "text-xl", delay: "0.2s", opacity: "opacity-15" },
  { value: "19", left: "27%", top: "38%", size: "text-2xl", delay: "2.4s", opacity: "opacity-10" },
];

/** Decorative hero background: drifting prime numbers, grid and soft glows. */
export function HeroDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.16),transparent_50%)]" />
      <div className="rh-grid absolute inset-0 opacity-30" />
      <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-electric-blue/20 blur-3xl" />
      <div className="absolute right-1/4 top-10 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl" />
      {FLOATING_PRIMES.map((prime) => (
        <span
          key={prime.value}
          className={`rh-math rh-drift absolute select-none font-semibold text-white ${prime.size} ${prime.opacity}`}
          style={{ left: prime.left, top: prime.top, animationDelay: prime.delay }}
        >
          {prime.value}
        </span>
      ))}
    </div>
  );
}
