export const RIEMANN_ARTICLE_SLUG = "the-riemann-hypothesis";

export interface ZetaZero {
  /** 1-based index among non-trivial zeros with positive imaginary part. */
  n: number;
  /** Imaginary part γ of the zero 1/2 + iγ (the conjugate 1/2 − iγ is also a zero). */
  gamma: number;
}

/**
 * First 30 non-trivial zeros of the Riemann zeta function (positive imaginary parts),
 * to 13 decimal places. Source: mpmath.zetazero(n).
 */
export const ZETA_ZEROS: ZetaZero[] = [
  { n: 1, gamma: 14.1347251417347 },
  { n: 2, gamma: 21.0220396387716 },
  { n: 3, gamma: 25.0108575801457 },
  { n: 4, gamma: 30.4248761258595 },
  { n: 5, gamma: 32.9350615877392 },
  { n: 6, gamma: 37.5861781588257 },
  { n: 7, gamma: 40.9187190121475 },
  { n: 8, gamma: 43.327073280915 },
  { n: 9, gamma: 48.0051508811672 },
  { n: 10, gamma: 49.7738324776723 },
  { n: 11, gamma: 52.9703214777145 },
  { n: 12, gamma: 56.4462476970634 },
  { n: 13, gamma: 59.3470440026024 },
  { n: 14, gamma: 60.8317785246098 },
  { n: 15, gamma: 65.1125440480816 },
  { n: 16, gamma: 67.0798105294942 },
  { n: 17, gamma: 69.546401711174 },
  { n: 18, gamma: 72.0671576744819 },
  { n: 19, gamma: 75.7046906990839 },
  { n: 20, gamma: 77.1448400688748 },
  { n: 21, gamma: 79.3373750202494 },
  { n: 22, gamma: 82.910380854086 },
  { n: 23, gamma: 84.7354929805171 },
  { n: 24, gamma: 87.4252746131252 },
  { n: 25, gamma: 88.8091112076345 },
  { n: 26, gamma: 92.4918992705585 },
  { n: 27, gamma: 94.6513440405199 },
  { n: 28, gamma: 95.8706342282453 },
  { n: 29, gamma: 98.8311942181937 },
  { n: 30, gamma: 101.317851005731 },
];

export interface TimelineMilestone {
  year: string;
  title: string;
  body: string;
}

export const TIMELINE: TimelineMilestone[] = [
  {
    year: "c. 300 BCE",
    title: "Euclid studies primes",
    body: "Euclid proves there are infinitely many primes and that every integer greater than 1 has a unique prime factorisation (the fundamental theorem of arithmetic).",
  },
  {
    year: "1572",
    title: "Bombelli tames imaginary numbers",
    body: "Rafael Bombelli publishes consistent rules for calculating with square roots of negative numbers, turning them into a workable part of algebra.",
  },
  {
    year: "1737–1748",
    title: "Euler builds the bridge",
    body: "Leonhard Euler studies the zeta series for real s > 1 and discovers the Euler product: an infinite sum over all integers equals a product over primes.",
  },
  {
    year: "1792–1800s",
    title: "Gauss and Legendre study prime density",
    body: "As a teenager, Gauss notices that primes near x occur with average density about 1/ln x. Legendre proposes an approximation for the prime count.",
  },
  {
    year: "1859",
    title: "Riemann goes complex",
    body: "In an eight-page paper, Bernhard Riemann extends ζ(s) to complex inputs, links its zeros to the fluctuations of prime counts, and conjectures that all non-trivial zeros lie on Re(s) = 1/2.",
  },
  {
    year: "1896",
    title: "Prime Number Theorem proved",
    body: "Jacques Hadamard and Charles Jean de la Vallée Poussin independently prove the Prime Number Theorem using complex analysis — without proving the Riemann Hypothesis.",
  },
  {
    year: "1914–2021",
    title: "Evidence piles up",
    body: "G. H. Hardy proves infinitely many zeros lie on the critical line (1914). More than 5/12 of all zeros are proved to be on the line (Pratt, Robles, Zaharescu & Zeindler, 2020). Computers rigorously verify all zeros up to height 3 × 10¹² (Platt & Trudgian, 2021). Still no proof — until 2026.",
  },
  {
    year: "2026",
    title: "A formal proof announced",
    body: "Levent Alpöge posts a Lean-formalised proof of the Riemann Hypothesis (and a generalisation) developed with Claude; the Lean FRO and Mathlib Initiative certify it on 21 November. The Clay Institute calls it a historic moment while its prize process continues.",
  },
];

export const REFERENCES: { label: string; href: string; note: string }[] = [
  {
    label: "Clay Mathematics Institute — Riemann Hypothesis",
    href: "https://www.claymath.org/millennium/riemann-hypothesis/",
    note: "Official problem statement, history and Millennium Prize rules.",
  },
  {
    label: "Clay Mathematics Institute — Millennium Prize Problems Update (4 Dec 2026)",
    href: "https://www.claymath.org/news/millennium-prize-problems-update/",
    note: "CMI statement on the November 2026 formal proof announcement and the ongoing evaluation process.",
  },
  {
    label: "Lean FRO & Mathlib Initiative — joint statement (21 Nov 2026)",
    href: "https://leanprover-community.github.io/blog/posts/riemann-hypothesis/",
    note: "Certification that the formal statement and proof of the Riemann Hypothesis check successfully.",
  },
  {
    label: "Levent Alpöge — note on the proof (20 Nov 2026)",
    href: "https://alpo.ge/remark.pdf",
    note: "The author's four-page announcement of the Lean-formalised proof.",
  },
  {
    label: "Science News — “Math's holy grail, the Riemann hypothesis, appears solved with AI's help” (23 Nov 2026)",
    href: "https://www.sciencenews.org/article/riemann-hypothesis-solved-math-ai",
    note: "Accessible reporting on the discovery and mathematicians' early reactions.",
  },
  {
    label: "Platt & Trudgian — “The Riemann hypothesis is true up to 3·10¹²” (2020; published 2021)",
    href: "https://arxiv.org/abs/2004.09765",
    note: "Rigorous computer-assisted verification of the first ~12.4 trillion non-trivial zeros.",
  },
  {
    label: "Bombieri — “The Riemann Hypothesis” (Clay Mathematics Institute overview)",
    href: "https://www.claymath.org/wp-content/uploads/2022/05/riemann.pdf",
    note: "A classic expert overview of the mathematics and its history.",
  },
  {
    label: "3Blue1Brown — “But what is the Riemann zeta function? Visualizing analytic continuation”",
    href: "https://www.youtube.com/watch?v=sD0NjbwqlYw",
    note: "An award-winning visual introduction to the zeta function and analytic continuation.",
  },
  {
    label: "Bernhard Riemann — “On the Number of Primes Less Than a Given Magnitude” (1859)",
    href: "https://www.claymath.org/collections/riemanns-1859-manuscript/",
    note: "The original paper, digitised by the Clay Mathematics Institute.",
  },
];
