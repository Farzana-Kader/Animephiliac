import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import Link from "next/link";

const values = [
  {
    title: "Evidence Before Claims",
    description: "We publish only verified capabilities, results, and credentials. No vaporware, no inflated metrics, no marketing fluff.",
  },
  {
    title: "Clear Attribution",
    description: "We distinguish studio-owned work, personal projects, academic research, partner collaborations, and open-source contributions.",
  },
  {
    title: "Honest Project Status",
    description: "We use Completed, In Progress, Prototype, Experimental, or Archived accurately — never misrepresenting maturity.",
  },
  {
    title: "Security by Design",
    description: "We collect minimal data, protect forms and secrets, and obtain written authorization for any security testing we publish.",
  },
  {
    title: "Accessibility by Default",
    description: "We target WCAG 2.2 AA. Every feature works with keyboard only, has visible focus, and sufficient contrast.",
  },
  {
    title: "Performance by Default",
    description: "We optimize for real mobile devices and Core Web Vitals. No unnecessary JavaScript, no layout shifts.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="about-heading" className="relative overflow-hidden">
          <Image src="/images/background-band-1.png" alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy" aria-hidden="true" />
          <Container className="relative z-10">
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="about-heading" size="md" className="text-white">
                About Animephiliac
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                A founder-led innovation studio focused on AI agent engineering, cybersecurity, and research.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="max-w-3xl mx-auto space-y-10 text-main-text dark:text-white">
              <section aria-labelledby="story-heading">
                <h2 id="story-heading" className="text-2xl font-bold mb-4">Our Story</h2>
                <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
                  <p>
                    Animephiliac was founded by <strong>Farzana Kader</strong>, a Digital Forensics student based in Pondicherry, India.
                    The studio grew out of a simple idea: the most useful work in AI and cybersecurity happens when careful study is
                    paired with actually building things.
                  </p>
                  <p>
                    We are founder-led and work project by project with researchers, engineers, and organisations. We build real systems,
                    label our work honestly, and avoid claims we cannot support with evidence.
                  </p>
                  <p>
                    The name "Animephiliac" reflects a belief that passion (philia) for the craft — whether it is anime, AI, or security —
                    drives the deepest learning and the best outcomes. We bring that same intensity to every project we touch.
                  </p>
                </div>
              </section>

              <section aria-labelledby="founder-heading">
                <h2 id="founder-heading" className="text-2xl font-bold mb-4">Founder</h2>
                <div className="rounded-xl border border-slate-border bg-slate-50 dark:bg-slate-900/50 p-6">
                  <p className="text-main-text dark:text-white">
                    <strong>Farzana Kader</strong> — Founder / Lead Engineer. Background in Digital and Cyber Forensic Science,
                    with interests in security tooling, AI agents, and practical web projects.
                  </p>
                  <Link
                    href="/cv"
                    className="mt-4 inline-flex items-center gap-2 text-electric-blue font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                  >
                    View full CV
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </section>

              <section aria-labelledby="mission-heading">
                <h2 id="mission-heading" className="text-2xl font-bold mb-4">Mission & Vision</h2>
                <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
                  <p><strong>Mission:</strong> Engineer intelligent systems that are secure, reliable, and beneficial — and help others do the same.</p>
                  <p><strong>Vision:</strong> A world where AI capabilities advance hand-in-hand with safety and security, built by teams that value evidence over hype.</p>
                </div>
              </section>

              <section aria-labelledby="engineering-heading">
                <h2 id="engineering-heading" className="text-2xl font-bold mb-4">Engineering Philosophy</h2>
                <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
                  <p>Our engineering approach follows four phases: <strong>Research → Design → Build → Validate</strong>.</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li><strong>Research:</strong> Understand the problem space deeply before writing code. Review literature, analyze constraints, identify the right questions.</li>
                    <li><strong>Design:</strong> Architect with clear specifications, threat models, and evaluation criteria. Document every decision with rationale and trade-offs.</li>
                    <li><strong>Build:</strong> Implement with production-grade practices from day one: type safety, comprehensive testing, security hardening, observability.</li>
                    <li><strong>Validate:</strong> Rigorously evaluate against benchmarks, red-team our own systems, measure real-world impact. Publish results transparently with limitations acknowledged.</li>
                  </ul>
                </div>
              </section>

              <section aria-labelledby="research-heading">
                <h2 id="research-heading" className="text-2xl font-bold mb-4">Research Philosophy</h2>
                <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
                  <p>We believe research should be:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li><strong>Reproducible:</strong> Code, data, and methods shared openly where possible.</li>
                    <li><strong>Rigorous:</strong> Proper experimental design, statistical validity, honest limitations.</li>
                    <li><strong>Relevant:</strong> Addressing real problems faced by practitioners, not just chasing benchmarks.</li>
                    <li><strong>Responsible:</strong> Considering dual-use implications, following disclosure norms, respecting intellectual property.</li>
                  </ul>
                </div>
              </section>

              <section aria-labelledby="collaboration-heading">
                <h2 id="collaboration-heading" className="text-2xl font-bold mb-4">Collaboration Model</h2>
                <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
                  <p>We work with organizations in several modes:</p>
                  <ul className="list-disc list-inside space-y-2">
                    <li><strong>Project engagements:</strong> Defined scope, timeline, and deliverables for specific challenges.</li>
                    <li><strong>Research partnerships:</strong> Joint investigations with academic or industry partners, shared publication.</li>
                    <li><strong>Advisory & training:</strong> Expert guidance on AI architecture, security posture, and team capability building.</li>
                    <li><strong>Open collaboration:</strong> Contributing to and maintaining open-source tools the community depends on.</li>
                  </ul>
                  <p>All collaborations are governed by clear agreements on IP, publication rights, and data handling.</p>
                </div>
              </section>

              <section aria-labelledby="responsible-heading">
                <h2 id="responsible-heading" className="text-2xl font-bold mb-4">Responsible Technology Principles</h2>
                <div className="prose prose-slate dark:prose-invert max-w-none space-y-4">
                  <ul className="list-disc list-inside space-y-2">
                    <li>We do not build systems for surveillance, autonomous weapons, or social manipulation.</li>
                    <li>We assess dual-use risk before publishing capabilities that could be misused.</li>
                    <li>We prioritize privacy, consent, and data minimization in all our work.</li>
                    <li>We support diverse teams and inclusive practices — better perspectives build better systems.</li>
                    <li>We are transparent about funding sources, conflicts of interest, and limitations.</li>
                  </ul>
                </div>
              </section>
            </div>
          </Container>
        </Section>

        <Section variant="dark" size="lg" aria-labelledby="values-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="values-heading" size="md" className="text-white">
                Our Values
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                The principles that guide every decision, project, and collaboration.
              </SectionSubtitle>
            </SectionHeader>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-700 bg-slate-900 p-8 transition-colors hover:border-electric-blue/50"
                >
                  <h3 className="text-lg font-semibold text-white mb-2">{value.title}</h3>
                  <p className="text-slate-200">{value.description}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>

        <Section variant="light" size="md" className="text-center" aria-labelledby="cta-heading">
          <Container>
            <h2 id="cta-heading" className="text-2xl sm:text-3xl font-bold text-main-text dark:text-white mb-4">
              Want to Work Together?
            </h2>
            <p className="text-muted-text dark:text-slate-400 mb-6 max-w-2xl mx-auto">
              Whether you have a project in mind, a research question to explore, or just want to say hello — we'd love to hear from you.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-electric-blue text-white font-medium rounded-lg hover:bg-blue-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
            >
              Let's Collaborate
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}