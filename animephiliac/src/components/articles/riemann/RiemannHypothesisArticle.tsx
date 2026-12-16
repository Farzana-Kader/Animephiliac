import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { Article } from "@/data/articles";
import { REFERENCES, TIMELINE } from "@/data/riemann";
import { ReadingProgress } from "./ReadingProgress";
import { HeroDecor } from "./HeroDecor";
import { Figure } from "./Figure";
import { PrimeSieveOpening } from "./PrimeSieveOpening";
import { PrimeExplorer } from "./PrimeExplorer";
import { ZetaEquation } from "./ZetaEquation";
import { ZetaPlayground } from "./ZetaPlayground";
import { ComplexNumberLab } from "./ComplexNumberLab";
import { ZeroLab } from "./ZeroLab";
import { CriticalStripLab } from "./CriticalStripLab";
import { PrimeMusicLab } from "./PrimeMusicLab";
import { EvidenceLab } from "./EvidenceLab";

const IMAGE_BASE = "/images/articles/riemann-hypothesis";

const SECTIONS = [
  { id: "mystery", number: "01", label: "The mystery" },
  { id: "why-primes", number: "02", label: "Why primes matter" },
  { id: "riemann", number: "03", label: "Enter Riemann" },
  { id: "zeta", number: "04", label: "The zeta function" },
  { id: "zeros", number: "05", label: "Zeros" },
  { id: "critical-strip", number: "06", label: "Critical strip" },
  { id: "claims", number: "07", label: "What RH claims" },
  { id: "status-2026", number: "08", label: "The 2026 update" },
];

const PROSE_CLASS = "text-[1.0625rem] leading-[1.82] text-slate-700 dark:text-slate-300";

const LINK_CLASS =
  "font-medium text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-900 dark:text-blue-300 dark:decoration-blue-700 dark:hover:text-blue-200";

function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-3xl space-y-5 ${PROSE_CLASS} ${className}`}>{children}</div>;
}

function ChapterHeading({
  id,
  number,
  eyebrow,
  title,
  lede,
}: {
  id: string;
  number: string;
  eyebrow: string;
  title: string;
  lede?: ReactNode;
}) {
  return (
    <header className="mx-auto mb-8 max-w-3xl">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400">
        Chapter {number} · {eyebrow}
      </p>
      <h2
        id={`${id}-title`}
        className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl"
      >
        {title}
      </h2>
      {lede && <p className="mt-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">{lede}</p>}
    </header>
  );
}

function Note({
  tone = "blue",
  title,
  children,
}: {
  tone?: "blue" | "emerald" | "amber";
  title?: string;
  children: ReactNode;
}) {
  const styles = {
    blue: "border-blue-200 bg-blue-50/80 dark:border-blue-400/25 dark:bg-blue-400/10",
    emerald: "border-emerald-200 bg-emerald-50/80 dark:border-emerald-400/25 dark:bg-emerald-400/10",
    amber: "border-amber-200 bg-amber-50/80 dark:border-amber-400/25 dark:bg-amber-400/10",
  }[tone];
  const dot = {
    blue: "bg-blue-600 dark:bg-blue-400",
    emerald: "bg-emerald-600 dark:bg-emerald-400",
    amber: "bg-amber-500 dark:bg-amber-400",
  }[tone];

  return (
    <aside className={`my-7 rounded-2xl border p-5 sm:p-6 ${styles}`}>
      {title && (
        <p className="flex items-start gap-2.5 text-base font-semibold text-slate-900 dark:text-white">
          <span aria-hidden="true" className={`mt-2 inline-block h-2 w-2 shrink-0 rounded-full ${dot}`} />
          <span>{title}</span>
        </p>
      )}
      <div className={`space-y-2.5 text-[0.975rem] leading-relaxed text-slate-700 dark:text-slate-300 ${title ? "mt-2 pl-[1.125rem]" : ""}`}>
        {children}
      </div>
    </aside>
  );
}

function DisplayEquation({
  children,
  caption,
}: {
  children: ReactNode;
  caption?: ReactNode;
}) {
  return (
    <figure className="my-7 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-6 text-center dark:border-slate-700 dark:bg-slate-900/60 sm:px-8">
      <div className="rh-math overflow-x-auto text-2xl leading-relaxed text-slate-900 dark:text-white sm:text-[1.75rem]">
        {children}
      </div>
      {caption && (
        <figcaption className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function ChapterSection({
  id,
  variant,
  children,
}: {
  id: string;
  variant: "light" | "muted";
  children: ReactNode;
}) {
  return (
    <Section variant={variant} size="sm" id={id} className="scroll-mt-16" aria-labelledby={`${id}-title`}>
      <Container>{children}</Container>
    </Section>
  );
}

export function RiemannHypothesisArticle({
  article,
  otherArticles,
}: {
  article: Article;
  otherArticles: Article[];
}) {
  const heroImage = article.image ?? `${IMAGE_BASE}/prime-galaxy.webp`;

  return (
    <>
      <ReadingProgress />
      <Header />
      <main id="main-content" className="flex-1">
        {/* ---------------------------------------------------------------- Hero */}
        <section
          className="relative overflow-hidden bg-navy pb-14 pt-28 text-white sm:pt-32 lg:pb-16 lg:pt-36"
          aria-labelledby="riemann-article-title"
        >
          <HeroDecor />
          <Container className="relative">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-blue-200">
                    <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Interactive deep dive
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
                    Number theory
                  </span>
                </div>

                <h1
                  id="riemann-article-title"
                  className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
                >
                  The Riemann Hypothesis:{" "}
                  <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-emerald-300 bg-clip-text text-transparent">
                    The Mystery Hidden in Prime Numbers
                  </span>
                </h1>

                <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-200">
                  For 167 years, one of the simplest statements in mathematics resisted every attempt at proof — and its
                  fate is woven into the pattern of the primes. This is where it came from, what it really says, and why it
                  matters.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-300">
                  <time dateTime={article.publishedAt}>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span aria-hidden="true" className="text-slate-600">
                    •
                  </span>
                  <span>{article.readTime} read</span>
                  <span aria-hidden="true" className="text-slate-600">
                    •
                  </span>
                  <span>8 chapters · 9 interactive labs</span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href="#mystery"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-electric-blue px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                  >
                    Start the story
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href="#status-2026"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                  >
                    Jump to the 2026 update
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              <figure className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-slate-900 shadow-2xl shadow-black/50">
                  <Image
                    src={heroImage}
                    alt={article.imageAlt ?? "Conceptual illustration of prime numbers spiralling around the critical line"}
                    fill
                    priority
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-slate-950/70 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-sm">
                    Conceptual illustration
                  </span>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-4 pt-16"
                  >
                    <p className="rh-math text-sm text-sky-100 sm:text-base">
                      ζ(s) = 0 <span className="rh-rm">⇒</span> Re(s) = ½
                    </p>
                  </div>
                </div>
                <figcaption className="mt-3 text-xs leading-relaxed text-slate-400">
                  Conceptual illustration, not a mathematically exact plot. The glowing numbers in the swirl are
                  decorative; the numbers that genuinely sit on the critical line are the zeros of ζ(s).
                </figcaption>
              </figure>
            </div>

            <nav aria-label="In this article" className="mt-10 border-t border-white/10 pt-6">
              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                In this article
              </p>
              <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex min-h-10 items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
                    >
                      <span className="font-mono text-[11px] text-blue-300">{section.number}</span>
                      <span>{section.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Container>
        </section>

        {/* ------------------------------------------------------- Status notice */}
        <div className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60">
          <Container>
            <aside className="py-7 sm:py-8" aria-labelledby="status-brief-title">
              <div className="mx-auto max-w-4xl rounded-2xl border border-amber-300/70 bg-amber-50 p-5 dark:border-amber-400/30 dark:bg-amber-400/10 sm:p-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
                  Status update · December 2026
                </p>
                <h2
                  id="status-brief-title"
                  className="mt-2 text-xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-2xl"
                >
                  The 167-year-old open problem now has a formally verified proof — with evaluation still under way
                </h2>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-slate-700 dark:text-slate-200">
                  On 20 November 2026, Levent Alpöge released a proof of the Riemann Hypothesis — developed with Claude and
                  written as a Lean formal proof — and on 21 November the Lean FRO and Mathlib Initiative certified that the
                  formal statement and proof are correct. On 4 December the Clay Mathematics Institute called the
                  announcement “a moment of enormous historic significance,” while noting that the journey to rigorous
                  human understanding and the prize evaluation will take time; its problem page still lists the Riemann
                  Hypothesis as <strong className="font-semibold">Active</strong>.
                </p>
                <p className="mt-3 text-[0.975rem] leading-relaxed text-slate-700 dark:text-slate-200">
                  This article tells the classical story of the hypothesis, what it says, and why it held mathematics
                  captive for so long. The events of November 2026 are summarised in{" "}
                  <a href="#status-2026" className="font-semibold text-amber-900 underline decoration-amber-400 underline-offset-4 hover:text-amber-950 dark:text-amber-200">
                    Chapter 8
                  </a>
                  , with sources at the end.
                </p>
              </div>
            </aside>
          </Container>
        </div>

        {/* ------------------------------------------------------ 01 The mystery */}
        <ChapterSection id="mystery" variant="light">
          <ChapterHeading
            id="mystery"
            number="01"
            eyebrow="A pattern that should not exist"
            title="A mystery hidden in plain sight"
            lede="Look at the counting numbers and something strange happens: some refuse to break apart. The primes look scattered like random debris — yet beneath the noise runs a rhythm mathematicians have chased for millennia."
          />

          <Prose>
            <p>
              Start counting: <span className="font-mono text-slate-900 dark:text-slate-100">2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, …</span>{" "}
              Some of these numbers can be split into smaller whole numbers.{" "}
              <span className="rh-math whitespace-nowrap">6 = 2 × 3</span>,{" "}
              <span className="rh-math whitespace-nowrap">9 = 3 × 3</span>,{" "}
              <span className="rh-math whitespace-nowrap">12 = 3 × 4</span>. Others cannot be broken at all:{" "}
              <span className="font-mono text-slate-900 dark:text-slate-100">2, 3, 5, 7, 11, 13, 17, 19, 23, 29, …</span>{" "}
              These are the <strong className="font-semibold text-slate-900 dark:text-white">prime numbers</strong>.
            </p>
            <p>
              They look almost random. Sometimes primes huddle together — 11 and 13, or 17 and 19, separated by just one
              number. Sometimes there is a long empty stretch before the next one appears. No simple formula tells you
              which number is next. Yet Gauss noticed that, on average, the primes thin out in a remarkably regular way:
              below a large bound <span className="rh-math">x</span>, roughly{" "}
              <span className="rh-math whitespace-nowrap">x / ln x</span> of the numbers are prime.
            </p>
            <p>
              That average is the domain of the <strong className="font-semibold text-slate-900 dark:text-white">Prime Number Theorem</strong>.
              Proving it took until 1896. But an average is not the whole story. The live question — the one that leads
              straight to Riemann — is about the <em>fluctuations</em>: how far can the real count stray from the smooth
              prediction, and why? The most precise answer anyone has ever proposed is the Riemann Hypothesis.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-5xl">
            <PrimeSieveOpening />
          </div>

          <Prose className="mt-8">
            <p>
              Before going any further, it helps to actually feel why primes are mysterious. The animation above is the{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">sieve of Eratosthenes</strong>, a method
              more than two thousand years old: cross out multiples of 2, then 3, then 5, then 7, and whatever survives
              is prime. Notice how irregular the survivors are — and yet notice, too, that they never run out.
            </p>
          </Prose>
        </ChapterSection>

        {/* ---------------------------------------------------- 02 Why primes matter */}
        <ChapterSection id="why-primes" variant="muted">
          <ChapterHeading
            id="why-primes"
            number="02"
            eyebrow="Building blocks and a counting problem"
            title="Why primes matter"
            lede="The primes are the atoms of arithmetic — and the way they are spread across the number line is one of the deepest puzzles in mathematics."
          />

          <Prose>
            <p>
              A prime is a whole number greater than 1 whose only positive divisors are 1 and itself. (So 1 is not prime;
              it has only one divisor.) Around 300 BCE, Euclid proved two facts that still anchor number theory: there
              are infinitely many primes, and every whole number greater than 1 can be written as a product of primes in
              exactly one way, apart from the order of the factors.
            </p>
            <p>
              That second fact, the <strong className="font-semibold text-slate-900 dark:text-white">fundamental theorem of arithmetic</strong>,
              is why primes matter so much.{" "}
              <span className="rh-math whitespace-nowrap">60 = 2 × 2 × 3 × 5</span>, and there is no other way to build
              60 from primes. Every integer is a unique recipe written in primes.
            </p>
            <p>
              But knowing the ingredients are unique does not tell you where the next prime appears. The primes are
              plentiful at first and grow rarer as numbers increase, yet their local spacing refuses to settle into any
              simple repeating pattern. Around 1792, the teenage Carl Friedrich Gauss began investigating prime density;
              Adrien-Marie Legendre independently proposed an approximation. Their work led to the Prime Number Theorem
              — first proved in 1896 by Jacques Hadamard and Charles Jean de la Vallée Poussin, independently, using the
              new tools of complex analysis.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-6xl">
            <PrimeExplorer />
          </div>

          <Prose className="mt-8">
            <p>
              The explorer shows the prime counting function: for a number <span className="rh-math">x</span>,{" "}
              <span className="rh-math whitespace-nowrap">π(x)</span> is the number of primes less than or equal to{" "}
              <span className="rh-math">x</span>. (Here π is just a traditional name — it has nothing to do with the
              circle constant.) The Prime Number Theorem says that as <span className="rh-math">x</span> gets large,{" "}
              <span className="rh-math whitespace-nowrap">π(x) ≈ x / ln x</span>.
            </p>
            <p>
              Notice the distinction: the theorem does not predict the next prime, and it does not claim primes are
              random. It describes a <strong className="font-semibold text-slate-900 dark:text-white">global average</strong>.
              The gaps in the chart jump around, twin primes keep reappearing, and the real count always wobbles around
              the estimate. Gauss gave us the average; Riemann asked how to control the error.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-3xl">
            <Figure
              src={`${IMAGE_BASE}/riemann-lecture-hall.webp`}
              alt="Conceptual illustration of a 19th-century mathematics lecture hall with a lecturer writing on a blackboard"
              label="Conceptual illustration"
              caption="A conceptual scene of a 19th-century mathematics lecture. The writing on the blackboard is decorative, not a transcript of a real lecture."
            />
          </div>
        </ChapterSection>

        {/* ------------------------------------------------------- 03 Enter Riemann */}
        <ChapterSection id="riemann" variant="light">
          <ChapterHeading
            id="riemann"
            number="03"
            eyebrow="Göttingen, 1859"
            title="Enter Bernhard Riemann"
            lede="Euler found the bridge, Gauss charted the average, and complex numbers supplied the tools. Riemann put them together — and asked a question nobody had thought to ask."
          />

          <Prose>
            <p>
              Bernhard Riemann (1826–1866) was a German mathematician working at a time when prime tables were
              expanding and complex analysis was maturing. In 1859 he published a short paper — just eight pages — with
              an unassuming title: <em>Über die Anzahl der Primzahlen unter einer gegebenen Grösse</em> (“On the Number of
              Primes Less Than a Given Magnitude”).
            </p>
            <p>
              Riemann was familiar with Euler’s work on infinite series and with the prime-counting estimates of Gauss
              and Legendre. His radical move was to stop thinking of the exponent in Euler’s series as just a real
              number. He let it be a <strong className="font-semibold text-slate-900 dark:text-white">complex number</strong>{" "}
              <span className="rh-math whitespace-nowrap">s = σ + it</span>, extended the function into regions where
              Euler’s series no longer makes sense, and studied where the resulting function equals zero.
            </p>
            <p>
              What he found was extraordinary: the zeros of that function appeared to encode the error in the
              prime-counting estimate. He conjectured that all the important zeros lie on a single vertical line. He
              could not prove it. The conjecture became known, much later, as the Riemann Hypothesis.
            </p>
          </Prose>

          <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-2">
            <Figure
              src={`${IMAGE_BASE}/riemann-portrait.webp`}
              alt="Conceptual illustrative portrait of Bernhard Riemann seated at a desk in a library"
              label="Conceptual illustration"
              caption="Conceptual illustration of Riemann at his desk. This is an AI-generated portrait, not a historical photograph or painting."
              sizes="(min-width: 768px) 384px, 100vw"
            />
            <Figure
              src={`${IMAGE_BASE}/riemann-euler-equation.webp`}
              alt="Conceptual illustration showing Bernhard Riemann and Leonhard Euler with the zeta series, Euler product, and critical line formula"
              label="Conceptual illustration"
              caption="Riemann (left) and Euler (right), with the two ideas at the heart of the story: the zeta series and its Euler product, and the conjecture that ζ(s) = 0 implies Re(s) = ½."
              sizes="(min-width: 768px) 384px, 100vw"
            />
          </div>

          <Prose className="mt-8">
            <p>
              To see what Riemann actually did, we need two tools: a strange infinite sum that Euler had already connected
              to the primes, and a number system that many mathematicians once considered impossible. That is the
              subject of the next chapter.
            </p>
          </Prose>
        </ChapterSection>

        {/* ------------------------------------------------------ 04 Zeta function */}
        <ChapterSection id="zeta" variant="muted">
          <ChapterHeading
            id="zeta"
            number="04"
            eyebrow="Euler’s bridge, Riemann’s leap"
            title="The Riemann zeta function"
            lede="An infinite sum over every whole number turns out to equal an infinite product over only the primes. Riemann took that bridge and extended it into the complex plane."
          />

          <Prose>
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              An infinite sum with a hidden purpose
            </h3>
            <p>
              Leonhard Euler loved infinite sums. The harmonic series{" "}
              <span className="rh-math whitespace-nowrap">1 + 1/2 + 1/3 + 1/4 + ⋯</span> looks as if it should settle
              down, but it grows without limit — slowly, yet without bound. Other sums behave better. When Euler summed
              the reciprocal squares{" "}
              <span className="rh-math whitespace-nowrap">1 + 1/4 + 1/9 + 1/16 + ⋯</span>, he found the surprising exact
              value <span className="rh-math whitespace-nowrap">π² / 6</span>, solving the famous Basel problem.
            </p>
            <p>
              Euler packaged all these sums into one formula. For a real number <span className="rh-math">s</span>:
            </p>
          </Prose>

          <div className="mx-auto max-w-3xl">
            <DisplayEquation caption="Euler’s zeta series, studied for real s > 1. The symbol ζ is the Greek letter zeta.">
              ζ(s) = 1 + 1/2<sup>s</sup> + 1/3<sup>s</sup> + 1/4<sup>s</sup> + ⋯ = ∑<sub>n=1</sub>
              <sup>∞</sup> 1/n<sup>s</sup>
            </DisplayEquation>
          </div>

          <div className="mx-auto max-w-6xl">
            <ZetaEquation />
          </div>

          <Prose className="mt-8">
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Euler’s astonishing product
            </h3>
            <p>
              Then Euler noticed something that still looks like magic. The same number you get by adding over{" "}
              <em>all</em> whole numbers can be obtained by multiplying one factor for <em>each prime</em>:
            </p>
          </Prose>

          <div className="mx-auto max-w-3xl">
            <DisplayEquation caption="Euler’s product formula, valid for real s > 1. Every integer’s unique prime factorisation guarantees that the product builds each term of the sum exactly once.">
              ζ(s) = ∏<sub>p prime</sub> (1 − p<sup>−s</sup>)<sup>−1</sup>
            </DisplayEquation>
          </div>

          <Prose>
            <p>
              Why does it work? Each factor is a geometric series:{" "}
              <span className="rh-math whitespace-nowrap">
                (1 − p<sup>−s</sup>)<sup>−1</sup> = 1 + p<sup>−s</sup> + p<sup>−2s</sup> + p<sup>−3s</sup> + ⋯
              </span>
              . When you multiply these series together for <span className="rh-math">p = 2, 3, 5, 7, …</span>, you pick
              one power of each prime. The fundamental theorem of arithmetic says every positive integer is built in
              exactly one way from prime powers, so every term <span className="rh-math">1/n<sup>s</sup></span> appears
              exactly once. Adding over all integers equals multiplying over primes — a bridge between arithmetic’s
              building blocks and a single function.
            </p>
            <p>
              One naming note: the series and product were Euler’s work, roughly a century before Riemann. It is called
              the <strong className="font-semibold text-slate-900 dark:text-white">Riemann zeta function</strong> because
              Riemann extended it to complex inputs and revealed its connection to prime counting.
            </p>
          </Prose>

          <Note tone="blue" title="Where does the series actually converge?">
            <p>
              The series <span className="rh-math whitespace-nowrap">1 + 1/2<sup>s</sup> + 1/3<sup>s</sup> + ⋯</span> has
              a finite value whenever the real part of <span className="rh-math">s</span> is greater than 1. At{" "}
              <span className="rh-math">s = 1</span> it becomes the harmonic series and diverges to infinity. For{" "}
              <span className="rh-math">s &lt; 1</span> the terms do not shrink fast enough, so the series diverges too.
              Yet the zeta function itself can still be given a precise, unique value there — as long as{" "}
              <span className="rh-math">s ≠ 1</span>. That extension is called{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">analytic continuation</strong>.
            </p>
          </Note>

          <div className="mx-auto mt-8 max-w-6xl">
            <ZetaPlayground />
          </div>

          <Prose className="mt-8">
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Analytic continuation: one function, a bigger stage
            </h3>
            <p>
              Imagine you know a function only on a small patch of the number line. Analytic continuation is a way of
              extending it outside that patch while preserving its smooth, consistent structure. For the zeta function,
              the extension is unique: there is only one sensible way to continue it, and the result reaches every
              complex number except one special point, <span className="rh-math">s = 1</span>.
            </p>
            <p>
              At <span className="rh-math">s = 1</span> the function has a{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">pole</strong>: its value shoots off to
              infinity. It is not defined there, and a pole is not a zero. Everywhere else, ζ(s) has a definite complex
              value. This single extension is what lets us ask where ζ(s) = 0 in the complex plane.
            </p>
          </Prose>

          {/* Complex numbers detour */}
          <Prose className="mt-10">
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              A detour: where did imaginary numbers come from?
            </h3>
            <p>
              The equation <span className="rh-math whitespace-nowrap">x² = 9</span> has two real solutions,{" "}
              <span className="rh-math">x = 3</span> and <span className="rh-math">x = −3</span>. But{" "}
              <span className="rh-math whitespace-nowrap">x² = −1</span> has none: the square of any real number is
              non-negative. For centuries that looked like the end of the road.
            </p>
            <p>
              Then, in the 1500s, Italian algebraists developing general formulas for cubic equations ran into square
              roots of negative numbers in the middle of perfectly ordinary problems. Gerolamo Cardano encountered such
              expressions; in 1572 Rafael Bombelli worked out consistent rules for calculating with them. The equations
              had real answers, yet the route to those answers passed through “impossible” numbers — and the impossible
              numbers cancelled out. Mathematicians eventually gave them a symbol:
            </p>
          </Prose>

          <div className="mx-auto max-w-3xl">
            <DisplayEquation caption="The defining property of the imaginary unit i. A complex number a + bi combines a real part a with an imaginary part b.">
              i<sup>2</sup> = −1
            </DisplayEquation>
          </div>

          <Prose>
            <p>
              The name “imaginary” is a historical relic, not a statement that they are unreal. A complex number{" "}
              <span className="rh-math whitespace-nowrap">a + bi</span> is a point on a two-dimensional plane: move{" "}
              <span className="rh-math">a</span> units horizontally and <span className="rh-math">b</span> units
              vertically. Complex numbers are now a standard language for oscillations, waves and rotations — used in
              alternating-current circuit analysis, signal processing, MRI reconstruction, quantum mechanics and much
              more. They were not invented for the Riemann Hypothesis; they grew out of algebra centuries earlier.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-6xl">
            <ComplexNumberLab />
          </div>

          <Prose className="mt-8">
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Riemann’s leap: let s be complex
            </h3>
            <p>
              With complex numbers in hand, Riemann allowed the input of ζ to be{" "}
              <span className="rh-math whitespace-nowrap">s = σ + it</span>, where{" "}
              <span className="rh-math">σ</span> is the real part and <span className="rh-math">t</span> the imaginary
              part. Using analytic continuation, he studied the zeta function over the whole complex plane — including
              the regions where Euler’s series alone would have been useless.
            </p>
            <p>
              He then wrote down an explicit formula connecting the zeros of ζ(s) to the count of primes. The smooth
              average — the one Gauss and Legendre had approximated — corresponds to the main trend. The{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">fluctuations</strong> around that trend are
              governed by the zeros. A question about prime numbers had become a question about a single function in the
              complex plane.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-3xl">
            <Figure
              src={`${IMAGE_BASE}/zeta-surface.webp`}
              alt="Conceptual 3D illustration of the absolute value of the Riemann zeta function with glowing zeros along the critical line"
              label="Conceptual illustration"
              caption="An artist’s impression of the zeta landscape, with glowing points hinting at zeros along the critical line. This is a conceptual visualisation, not a numerically plotted surface."
            />
          </div>
        </ChapterSection>

        {/* -------------------------------------------------------------- 05 Zeros */}
        <ChapterSection id="zeros" variant="light">
          <ChapterHeading
            id="zeros"
            number="05"
            eyebrow="Inputs that vanish"
            title="Zeros: where the function hits zero"
            lede="A zero is an input where a function outputs nothing — zero. The zeta function has two families of them, and only one of those families holds the secret of the primes."
          />

          <Prose>
            <p>
              For an ordinary function such as <span className="rh-math whitespace-nowrap">f(x) = x − 3</span>, finding a
              zero is easy: set the output to zero and solve, giving <span className="rh-math">x = 3</span>. For ζ(s),
              the same question — <em>where does ζ(s) = 0?</em> — leads into the complex plane, where the answers are
              anything but obvious.
            </p>
            <p>
              The first family is easy to locate. When the zeta function is extended to the whole complex plane, a{" "}
              <span className="rh-math whitespace-nowrap">sin(πs/2)</span> factor appears in its functional equation.
              That factor vanishes at every negative even integer, so{" "}
              <span className="rh-math whitespace-nowrap">ζ(−2) = ζ(−4) = ζ(−6) = ⋯ = 0</span>. These are called the{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">trivial zeros</strong>: they sit on the
              real axis, are easy to identify, and are not the deep part of the story.
            </p>
            <p>
              The remaining zeros — the{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">non-trivial zeros</strong> — are complex
              numbers. A classic theorem proved around the time of the Prime Number Theorem shows that they must all
              lie inside the open vertical strip{" "}
              <span className="rh-math whitespace-nowrap">0 &lt; Re(s) &lt; 1</span>. And when Riemann computed the
              first few, he saw something startling: they all had real part exactly <span className="rh-math">½</span>.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-6xl">
            <ZeroLab />
          </div>

          <Prose className="mt-8">
            <p>
              The first non-trivial zero is <span className="rh-math whitespace-nowrap">½ + 14.134725… i</span>, with a
              mirror twin at <span className="rh-math whitespace-nowrap">½ − 14.134725… i</span>. Next come{" "}
              <span className="rh-math whitespace-nowrap">½ + 21.022039… i</span> and{" "}
              <span className="rh-math whitespace-nowrap">½ + 25.010857… i</span>. The heights look irregular, but the
              real part never budges: it is ½ every single time.
            </p>
          </Prose>
        </ChapterSection>

        {/* ----------------------------------------------------- 06 Critical strip */}
        <ChapterSection id="critical-strip" variant="muted">
          <ChapterHeading
            id="critical-strip"
            number="06"
            eyebrow="The strip and the line"
            title="The critical strip and the critical line"
            lede="Every non-trivial zero is trapped between the vertical lines Re(s) = 0 and Re(s) = 1. Riemann’s conjecture pins them to the line running exactly down the middle."
          />

          <Prose>
            <p>
              Two regions of the complex plane now have names. The open region{" "}
              <span className="rh-math whitespace-nowrap">0 &lt; Re(s) &lt; 1</span> is the{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">critical strip</strong>. The vertical line{" "}
              <span className="rh-math whitespace-nowrap">Re(s) = ½</span> that splits it into two equal halves is the{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">critical line</strong>.
            </p>
            <p>
              Every non-trivial zero anyone has ever checked lies exactly on the critical line. That is not merely a
              curiosity: observations of zeros in the strip are how the hypothesis was born. In the interactive diagram
              below, drag to pan, zoom in on the first zeros, and hover over the gold points to inspect them. The
              critical strip is shaded blue; the critical line glows green.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-6xl">
            <CriticalStripLab />
          </div>

          <Prose className="mt-8">
            <p>
              The vertical axis is compressed in the diagram so that the narrow strip and the tall zero heights both fit
              on screen. Keep that in mind while exploring: the zeros stretch upward without end, and their heights —
              the values of <span className="rh-math">t</span> in <span className="rh-math">s = ½ + it</span> — never
              settle into a simple pattern. If you drag below the real axis you meet the mirror image of each zero. If
              you drag left you meet trivial zeros marked as diamonds on the real axis.
            </p>
            <p>
              So why is this a hypothesis and not a theorem? Because “every zero we have checked” is a finite list. The
              statement says <em>every</em> non-trivial zero — all infinitely many of them — lies on the line. No
              computer search can establish a claim about all of them at once.
            </p>
          </Prose>
        </ChapterSection>

        {/* -------------------------------------------------- 07 What RH claims */}
        <ChapterSection id="claims" variant="light">
          <ChapterHeading
            id="claims"
            number="07"
            eyebrow="What it really says — and what it does not"
            title="What the Riemann Hypothesis claims"
            lede="One short sentence about zeros. One profound consequence for primes. And several stubborn myths about what it would actually do."
          />

          <Prose>
            <p>
              Here is the hypothesis in its standard form:
            </p>
          </Prose>

          <div className="mx-auto max-w-3xl">
            <div className="my-7 rounded-2xl border-2 border-emerald-400/70 bg-emerald-50/80 p-6 text-center dark:border-emerald-400/40 dark:bg-emerald-400/10">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-800 dark:text-emerald-300">
                The Riemann Hypothesis
              </p>
              <p className="mt-3 text-xl font-semibold leading-snug text-slate-900 dark:text-white sm:text-2xl">
                Every non-trivial zero of the Riemann zeta function has real part exactly{" "}
                <span className="rh-math whitespace-nowrap">½</span>.
              </p>
              <p className="rh-math mx-auto mt-3 max-w-xl text-lg leading-relaxed text-emerald-900 dark:text-emerald-100">
                ζ(s) = 0 and s is not a negative even integer <span className="rh-rm">⇒</span> Re(s) = ½
              </p>
            </div>
          </div>

          <Prose>
            <p>
              That is the whole conjecture. It says nothing directly about which number is prime and nothing about
              generating primes. What it does is control the{" "}
              <strong className="font-semibold text-slate-900 dark:text-white">error term</strong> in the Prime Number
              Theorem. If the hypothesis is true, the prime-counting function satisfies{" "}
              <span className="rh-math whitespace-nowrap">π(x) = Li(x) + O(√x ln x)</span> — an error bound far sharper
              than the Prime Number Theorem alone provides. This equivalence was proved by Helge von Koch in 1901.
              (Here <span className="rh-math whitespace-nowrap">Li(x)</span> is the logarithmic integral, a close cousin
              of <span className="rh-math whitespace-nowrap">x / ln x</span>.)
            </p>
            <p>
              In other words: the Prime Number Theorem tells you the average spread of the primes. The Riemann Hypothesis
              tells you how tightly the real, jagged count must hug that average — how large the fluctuations can
              possibly be, all the way to infinity.
            </p>
          </Prose>

          <div className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              {
                title: "Not a prime formula",
                body: "It would not generate primes, predict the next prime, or remove the irregularity of prime gaps. It describes the scale of the overall error, not individual primes.",
              },
              {
                title: "Not an RSA breaker",
                body: "Public-key cryptography uses primes, but the hypothesis is not an algorithm for factoring large numbers. It would not directly break RSA or any everyday encryption system.",
              },
              {
                title: "Still foundational",
                body: "Many theorems in number theory are proved “assuming RH”. A proof would confirm a deep structure and sharpen a huge web of results about primes.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>

          {/* The music of the primes */}
          <Prose className="mt-10">
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              The music of the primes
            </h3>
            <p>
              Why should zeros control primes at all? Riemann’s explicit formula gives the intuition. It expresses a
              staircase that counts prime powers — Chebyshev’s function{" "}
              <span className="rh-math">ψ(x)</span> — as a smooth main term <span className="rh-math">x</span> plus an
              infinite sum of oscillations, one for each non-trivial zero. Each zero pair{" "}
              <span className="rh-math whitespace-nowrap">½ ± iγ</span> contributes a wave with frequency{" "}
              <span className="rh-math">γ</span>.
            </p>
            <p>
              Think of an orchestra. No single instrument plays the tune; the full sound is the sum of every pure tone.
              Likewise, the primes are not random noise. They are what remains when every zero-tone sounds together. If
              you know only the first few zeros, you hear a rough approximation. If you knew every zero, you would hear
              the staircase of the primes exactly — which is why the locations of the zeros matter so much.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-3xl">
            <Figure
              src={`${IMAGE_BASE}/critical-line-symphony.webp`}
              alt="Conceptual illustration of an orchestra beneath a celestial arch labelled The ½ Line, with zeros and primes as musical symbols"
              label="Conceptual illustration"
              caption="“The ½ Line” orchestra: an artistic metaphor for the music of the primes. The labels in the artwork are decorative; the real relationship is expressed by Riemann’s explicit formula."
            />
          </div>

          <div className="mx-auto mt-8 max-w-6xl">
            <PrimeMusicLab />
          </div>

          {/* Evidence vs proof */}
          <Prose className="mt-10">
            <h3 className="pt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Evidence is not proof
            </h3>
            <p>
              The hypothesis has survived every test. G. H. Hardy proved in 1914 that infinitely many zeros lie on the
              critical line. In 2020, Pratt, Robles, Zaharescu and Zeindler proved that more than five-twelfths of all
              zeros lie there. Computers have rigorously checked every zero up to enormous heights. None of this is a
              proof of the universal statement.
            </p>
          </Prose>

          <div className="mx-auto mt-8 max-w-6xl">
            <EvidenceLab />
          </div>

          <Prose className="mt-8">
            <p>
              A single counterexample above any finite height would refute the hypothesis. That is why mathematicians
              speak of “evidence” for RH rather than “proof” — and why the 2026 formal proof is a different kind of
              achievement from a bigger computer search. A proof must handle all heights at once.
            </p>
          </Prose>
        </ChapterSection>

        {/* ------------------------------------------------------ 08 2026 update */}
        <ChapterSection id="status-2026" variant="muted">
          <ChapterHeading
            id="status-2026"
            number="08"
            eyebrow="November–December 2026"
            title="The 2026 update: a proof at last — and what is still pending"
            lede="For 167 years this was mathematics’ most famous open problem. In November 2026, that changed. Here is what happened, carefully separated from what is still in motion."
          />

          <div className="mx-auto max-w-3xl space-y-7">
            <ol className="relative space-y-5 border-l border-slate-300 pl-6 dark:border-slate-700">
              {[
                {
                  date: "20 November 2026",
                  title: "The proof is released",
                  body: "Levent Alpöge announced and released a proof of the Riemann Hypothesis — and of the Generalized Riemann Hypothesis for Dirichlet L-functions — developed with Claude and written as a Lean 4 formal proof. According to the Lean FRO, the original library comprised 17 million lines.",
                },
                {
                  date: "21 November 2026",
                  title: "Lean FRO and Mathlib certify it",
                  body: "In a joint statement, the Lean FRO and the Mathlib Initiative said they had “full confidence that Alpöge’s proof of the Riemann Hypothesis is correct.” They certified that the formal statement matches Mathlib’s RiemannHypothesis, that the library compiles, and that the proof export passed Lean’s kernel and several independent checkers.",
                },
                {
                  date: "4 December 2026",
                  title: "Clay responds — and keeps the process open",
                  body: "The Clay Mathematics Institute called the announcement “a moment of enormous historic significance.” It added that “the journey from this announcement to the required state of rigorous human understanding will undoubtedly be arduous,” and that it would monitor the process under the Millennium Prize rules. Its Riemann Hypothesis page still carries the status “Active”.",
                },
                {
                  date: "At the time of writing",
                  title: "Where things stand",
                  body: "The formal proof has been machine-checked and independently re-checked; mathematicians are still digesting its ideas and consequences. No peer-reviewed paper had been announced, and Clay’s evaluation process remains under way. A separate article will cover the proof itself in depth.",
                },
              ].map((item, index) => (
                <li key={item.date} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-blue-600 dark:border-slate-900"
                  />
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    {String(index + 1).padStart(2, "0")} · {item.date}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1.5 text-[0.975rem] leading-relaxed text-slate-700 dark:text-slate-300">{item.body}</p>
                </li>
              ))}
            </ol>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-5 dark:border-emerald-400/25 dark:bg-emerald-400/10">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  What is established
                </p>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>• The Lean statement matches the Riemann Hypothesis.</li>
                  <li>• The proof compiles and passes Lean’s kernel and independent checkers.</li>
                  <li>• The Lean FRO and Mathlib Initiative have certified statement and proof.</li>
                  <li>• The theorem also covers GRH for Dirichlet L-functions, according to the announcement.</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 dark:border-amber-400/25 dark:bg-amber-400/10">
                <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  What is still in motion
                </p>
                <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  <li>• The human understanding and exposition Clay calls for — the proof is enormous and new ideas take time to digest.</li>
                  <li>• Peer review and a conventional paper (none announced at the time of writing).</li>
                  <li>• The Clay Institute’s prize evaluation under its Millennium Prize rules.</li>
                  <li>• The full consequences of the result across number theory.</li>
                </ul>
              </div>
            </div>

            <Note tone="blue" title="Why did it take 167 years?">
              <p>
                The conjecture is short enough to fit on a T-shirt, yet it makes a claim about infinitely many complex
                numbers whose heights stretch to infinity. For more than a century and a half, mathematicians could prove
                pieces — Hardy’s infinitely many zeros, ever-larger proportions, ever-higher computational checks — without
                finding a way to control all zeros at once. The obstacle was never a shortage of data. It was the absence
                of an argument that reaches infinity.
              </p>
            </Note>
          </div>

          {/* Timeline */}
          <div className="mx-auto mt-12 max-w-5xl">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              A 167-year chase in eight moments
            </h3>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {TIMELINE.map((milestone) => (
                <li
                  key={milestone.year}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900/50"
                >
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-blue-700 dark:text-blue-300">
                    {milestone.year}
                  </p>
                  <p className="mt-1.5 text-base font-semibold text-slate-900 dark:text-white">{milestone.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{milestone.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </ChapterSection>

        {/* ------------------------------------------------ Closing / takeaways */}
        <Section variant="light" size="sm" className="scroll-mt-16" aria-labelledby="takeaways-title">
          <Container>
            <div className="mx-auto max-w-5xl">
              <h2 id="takeaways-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                If you remember three things
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  {
                    number: "1",
                    title: "Mathematics follows curiosity",
                    body: "Euler was not trying to build MRI scanners or Wi-Fi when he studied infinite sums. He was chasing patterns. The usefulness came centuries later.",
                  },
                  {
                    number: "2",
                    title: "Discoveries build on each other",
                    body: "Riemann could not have written his 1859 paper without Euclid’s primes, Euler’s series and product, Gauss’s prime-counting tables, and centuries of work on complex numbers.",
                  },
                  {
                    number: "3",
                    title: "Abstract ideas become practical",
                    body: "Numbers once dismissed as “imaginary” now describe alternating currents, radio signals, medical images and quantum states. The usefulness of an idea is rarely visible at birth.",
                  },
                ].map((item) => (
                  <div key={item.number} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900/50">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-electric-blue font-mono text-sm font-semibold text-white">
                      {item.number}
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.body}</p>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-7 max-w-3xl text-center text-lg italic leading-relaxed text-slate-600 dark:text-slate-300">
                Mathematics is not just about calculating answers. It is about discovering hidden relationships between
                things that initially appear completely unrelated.
              </p>
            </div>
          </Container>
        </Section>

        {/* ------------------------------------------------ Gallery + editor notes */}
        <Section variant="muted" size="sm" className="scroll-mt-16" aria-labelledby="beyond-title">
          <Container>
            <div className="mx-auto max-w-5xl">
              <h2 id="beyond-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Beyond the blackboard
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                The hypothesis has escaped the seminar room. The images below are conceptual illustrations of how primes
                and the critical line are imagined outside pure mathematics — a sound-and-vision demo, a board game, and
                a museum touch table. They are AI-generated scenes, not photographs of real products or exhibits.
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                <Figure
                  src={`${IMAGE_BASE}/sound-of-primes.webp`}
                  alt="Conceptual illustration of a young man at a desk with keyboards and a monitor displaying prime waves"
                  label="Conceptual illustration"
                  caption="Imagined “sound of primes” demo. The equipment and screen are fictional; the real interactive models are the labs in this article."
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <Figure
                  src={`${IMAGE_BASE}/critical-line-game.webp`}
                  alt="Conceptual illustration of a board game called Critical Line with tokens on a critical strip board"
                  label="Conceptual illustration"
                  caption="An imagined “Critical Line” board game. It is a conceptual scene, not an actual game."
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <Figure
                  src={`${IMAGE_BASE}/museum-interactive.webp`}
                  alt="Conceptual illustration of visitors using a large touch table displaying prime waves and the critical strip"
                  label="Conceptual illustration"
                  caption="An imagined museum touch table. The display is fictional, not a real exhibit."
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
              </div>

              <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900/50 sm:p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  Editor’s notes on the source material
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  <li>
                    <strong className="font-medium text-slate-900 dark:text-white">Naming the zeta function.</strong> The
                    series and prime product are Euler’s work (1730s–1740s). The name “Riemann zeta function” honours
                    Riemann’s 1859 extension to complex inputs and its link to primes.
                  </li>
                  <li>
                    <strong className="font-medium text-slate-900 dark:text-white">Status.</strong> The source documents
                    were written while the hypothesis was still open. That framing is preserved for the history and
                    mathematics, but the 2026 proof announcement and Clay’s “Active” status are reflected in the update
                    above.
                  </li>
                  <li>
                    <strong className="font-medium text-slate-900 dark:text-white">Cardano and Bombelli.</strong> The
                    cubic example <span className="rh-math whitespace-nowrap">x³ = 15x + 4</span> really does have the
                    real root <span className="rh-math">x = 4</span>, even though solving it with the cubic formula passes
                    through square roots of negative numbers — the historical doorway to complex numbers.
                  </li>
                  <li>
                    <strong className="font-medium text-slate-900 dark:text-white">Images.</strong> The provided image
                    set consisted of twelve AI-generated conceptual illustrations. All were re-encoded as optimized WebP
                    files; the nine used here were chosen for legibility and relevance, and several others were omitted
                    because their equations or labels were garbled.
                  </li>
                </ul>
              </div>
            </div>
          </Container>
        </Section>

        {/* ------------------------------------------------------------ References */}
        <Section variant="light" size="sm" id="sources" className="scroll-mt-16" aria-labelledby="sources-title">
          <Container>
            <div className="mx-auto max-w-5xl">
              <h2 id="sources-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Further reading and sources
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                The historical narrative in this article draws on the supplied explainer PDF and presentation, checked
                against the primary and expert sources below. External links open in a new tab.
              </p>
              <ul className="mt-6 grid gap-3 md:grid-cols-2">
                {REFERENCES.map((reference) => (
                  <li
                    key={reference.href}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50"
                  >
                    <a
                      href={reference.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${LINK_CLASS} text-[0.95rem] leading-snug`}
                    >
                      {reference.label}
                      <span aria-hidden="true" className="ml-1 inline-block text-xs">
                        ↗
                      </span>
                    </a>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {reference.note}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                A note on live mathematics: the status of the 2026 proof and Clay’s evaluation can change. Dates and
                quotations above reflect sources consulted in December 2026.
              </p>
            </div>
          </Container>
        </Section>

        {/* ------------------------------------------------------- Continue reading */}
        <Section variant="muted" size="sm" aria-labelledby="continue-title">
          <Container>
            <div className="mx-auto max-w-5xl">
              <h2 id="continue-title" className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                Continue reading
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {otherArticles.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/articles/${other.slug}`}
                    className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-electric-blue hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue dark:border-slate-700 dark:bg-slate-900/50"
                  >
                    <p className="text-base font-semibold text-slate-900 transition-colors group-hover:text-blue-700 dark:text-white dark:group-hover:text-blue-300">
                      {other.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{other.excerpt}</p>
                    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {other.readTime} read
                    </p>
                  </Link>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/articles"
                  className="inline-flex min-h-10 items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue dark:text-blue-300 dark:hover:text-blue-200"
                >
                  <span aria-hidden="true">←</span> All articles
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
