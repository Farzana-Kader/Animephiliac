import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Link from "next/link";
import { solutions } from "@/data/solutions";

export const metadata = {
  title: "Solutions",
  description:
    "AI agent development, cybersecurity automation, AI security research, and intelligent software engineering. Verified capabilities with honest availability labels.",
};

const availabilityLabel = {
  available: "Available Now",
  emerging: "Emerging Capability",
  research: "Research Stage",
};

export default function SolutionsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="solutions-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="solutions-heading" size="md" className="text-white">
                Solutions
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                What we can deliver today — and what we&apos;re building for tomorrow. Each capability is backed by real projects and verified results.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {solutions.map((solution) => (
                <article key={solution.slug}>
                  <Link href={`/solutions/${solution.slug}`} className="block h-full">
                    <Card hover padding="lg" className="h-full flex flex-col overflow-hidden">
                      {solution.image && (
                        <div className="relative aspect-[16/9] -mx-8 -mt-8 mb-6 bg-slate-100 dark:bg-slate-800">
                          <Image
                            src={solution.image}
                            alt={solution.imageAlt ?? ""}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-electric-blue">
                            {availabilityLabel[solution.availabilityStatus]}
                          </span>
                        </div>
                        <CardTitle className="text-xl">{solution.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-muted-text dark:text-slate-400 mb-6 flex-1">
                          {solution.summary}
                        </p>
                        <ul className="space-y-2 mb-6" role="list">
                          {solution.deliverables.slice(0, 4).map((deliverable) => (
                            <li key={deliverable} className="flex items-start gap-2 text-sm text-main-text dark:text-slate-300">
                              <svg className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                              <span>{deliverable}</span>
                            </li>
                          ))}
                          {solution.deliverables.length > 4 && (
                            <li className="text-sm text-slate-500 dark:text-slate-400">
                              +{solution.deliverables.length - 4} more deliverables
                            </li>
                          )}
                        </ul>
                        <div className="pt-4 border-t border-slate-border">
                          <span className="text-sm font-medium text-electric-blue">Learn more →</span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-12 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
              <h2 className="text-lg font-semibold text-main-text dark:text-white mb-3">Engagement Process</h2>
              <div className="grid sm:grid-cols-4 gap-4 text-sm text-muted-text dark:text-slate-400">
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-blue/10 text-electric-blue flex items-center justify-center font-bold text-sm">1</span>
                  <div>
                    <p className="font-medium text-main-text dark:text-white">Discovery</p>
                    <p>Understand your problem, constraints, and success criteria.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-blue/10 text-electric-blue flex items-center justify-center font-bold text-sm">2</span>
                  <div>
                    <p className="font-medium text-main-text dark:text-white">Proposal</p>
                    <p>Detailed scope, timeline, deliverables, and investment.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-blue/10 text-electric-blue flex items-center justify-center font-bold text-sm">3</span>
                  <div>
                    <p className="font-medium text-main-text dark:text-white">Execution</p>
                    <p>Iterative delivery with regular checkpoints and demos.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-blue/10 text-electric-blue flex items-center justify-center font-bold text-sm">4</span>
                  <div>
                    <p className="font-medium text-main-text dark:text-white">Validation</p>
                    <p>Rigorous testing, documentation, and knowledge transfer.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-electric-blue text-white font-medium rounded-lg hover:bg-blue-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
              >
                Start a Conversation
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}