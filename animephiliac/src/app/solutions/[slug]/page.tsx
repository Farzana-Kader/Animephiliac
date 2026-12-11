import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { solutions, getSolution } from "@/data/solutions";
import { getProject } from "@/data/projects";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return { title: "Solution Not Found" };
  return {
    title: solution.title,
    description: solution.summary,
  };
}

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

const availabilityLabel = {
  available: "Available Now",
  emerging: "Emerging Capability",
  research: "Research Stage",
};

export default async function SolutionPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);

  if (!solution) {
    notFound();
  }

  const relatedProjects = solution.relatedProjects
    .map((s) => getProject(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="solution-title">
          <Container>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge variant={solution.availabilityStatus === "available" ? "completed" : "prototype"}>
                    {availabilityLabel[solution.availabilityStatus]}
                  </Badge>
                  <span className="text-sm text-slate-200">Solution</span>
                </div>
                <h1 id="solution-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {solution.title}
                </h1>
                <p className="text-lg text-slate-200">{solution.summary}</p>
              </div>
              {solution.image && (
                <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/15 bg-slate-900">
                  <Image
                    src={solution.image}
                    alt={solution.imageAlt ?? ""}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-10">
                <section aria-labelledby="problem-heading">
                  <h2 id="problem-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    The Problem We Address
                  </h2>
                  <p className="text-main-text dark:text-white">{solution.problem}</p>
                </section>

                <section aria-labelledby="overview-heading">
                  <h2 id="overview-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    What We Deliver
                  </h2>
                  <p className="text-main-text dark:text-white mb-4">{solution.description}</p>
                  <ul className="space-y-3" role="list">
                    {solution.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-main-text dark:text-white">
                        <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section aria-labelledby="process-heading">
                  <h2 id="process-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Engagement Process
                  </h2>
                  <ol className="space-y-4" role="list">
                    {solution.process.map((step, index) => (
                      <li key={step} className="flex items-start gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-electric-blue/10 text-electric-blue flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </span>
                        <span className="text-main-text dark:text-white pt-1">{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>

                <section aria-labelledby="boundaries-heading">
                  <h2 id="boundaries-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Scope Boundaries &amp; Prerequisites
                  </h2>
                  <ul className="space-y-3" role="list">
                    {solution.scopeBoundaries.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-main-text dark:text-white">
                        <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              <div className="space-y-6">
                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Related Projects</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {relatedProjects.length > 0 ? (
                      relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          className="block p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <p className="font-medium text-main-text dark:text-white">{project.title}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{project.category}</p>
                        </Link>
                      ))
                    ) : (
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        No related projects published yet.
                      </p>
                    )}
                  </CardContent>
                </Card>

                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Start an Enquiry</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-text dark:text-slate-400 mb-4">
                      Tell us about your challenge and we&apos;ll respond within a few business days.
                    </p>
                    <ButtonLink href="/contact" className="w-full">
                      Contact Us
                    </ButtonLink>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}