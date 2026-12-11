import { notFound } from "next/navigation";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { getProject, projects } from "@/data/projects";
import { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);
  
  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      publishedTime: project.publishedAt,
      authors: project.contributors.map((c) => c.name),
      tags: project.technologies,
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

function ProjectDetail({ project }: { project: typeof projects[0] }) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return null;
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="project-title">
          <Container>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4" role="list" aria-label="Project metadata">
                  <Badge variant={project.status}>{project.status.replace("-", " ")}</Badge>
                  <Badge variant={project.ownership}>{project.ownership.replace("-", " ").replace("contribution", "contrib")}</Badge>
                  <span className="text-sm text-slate-200">{project.category}</span>
                </div>
                <h1 id="project-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {project.title}
                </h1>
                <p className="text-lg text-slate-200 mb-6">{project.summary}</p>
                {project.publishedAt && (
                  <time className="text-sm text-slate-200" dateTime={project.publishedAt}>
                    Updated {formatDate(project.publishedAt)}
                  </time>
                )}
              </div>
              {project.image && (
                <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/15 bg-slate-900">
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? ""}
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
                  <h2 id="problem-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Problem Statement</h2>
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p className="text-main-text dark:text-white">{project.problem}</p>
                  </div>
                </section>

                <section aria-labelledby="solution-heading">
                  <h2 id="solution-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Proposed Solution</h2>
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    <p className="text-main-text dark:text-white">{project.solution}</p>
                  </div>
                </section>

                <section aria-labelledby="features-heading">
                  <h2 id="features-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Key Features</h2>
                  <ul className="space-y-3" role="list">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-main-text dark:text-white">
                        <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                {project.results && project.results.length > 0 && (
                  <section aria-labelledby="results-heading">
                    <h2 id="results-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Results & Evidence</h2>
                    <ul className="space-y-3" role="list">
                      {project.results.map((result, index) => (
                        <li key={index} className="flex items-start gap-3 text-main-text dark:text-white">
                          <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {project.limitations && project.limitations.length > 0 && (
                  <section aria-labelledby="limitations-heading">
                    <h2 id="limitations-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Limitations & Future Work</h2>
                    <ul className="space-y-3" role="list">
                      {project.limitations.map((limitation, index) => (
                        <li key={index} className="flex items-start gap-3 text-main-text dark:text-white">
                          <svg className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <span>{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                <section aria-labelledby="contributors-heading">
                  <h2 id="contributors-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Team & Contributions</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {project.contributors.map((contributor, index) => (
                      <Card key={index} padding="md" className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center flex-shrink-0" aria-hidden="true">
                          <svg className="w-6 h-6 text-slate-600 dark:text-slate-300" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-main-text dark:text-white">{contributor.name}</h3>
                          <p className="text-sm text-electric-blue">{contributor.role}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="tech-heading">
                  <h2 id="tech-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">Technologies & Tools</h2>
                  <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>
              </div>

              <div className="space-y-6">
                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Links & Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {project.githubUrl && (
                      <Link
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-electric-blue/10 flex items-center justify-center text-electric-blue" aria-hidden="true">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-main-text dark:text-white">GitHub Repository</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">View source code</p>
                        </div>
                      </Link>
                    )}
                    {project.demoUrl && (
                      <Link
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-500" aria-hidden="true">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-main-text dark:text-white">Live Demo</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Try it out</p>
                        </div>
                      </Link>
                    )}
                    {project.documentationUrl && (
                      <Link
                        href={project.documentationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-violet-500/10 flex items-center justify-center text-violet-500" aria-hidden="true">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-medium text-main-text dark:text-white">Documentation</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">Read the docs</p>
                        </div>
                      </Link>
                    )}
                  </CardContent>
                </Card>

                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Related Projects</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {projects
                      .filter((p) => p.slug !== project.slug && (p.category === project.category || p.technologies.some((t) => project.technologies.includes(t))))
                      .slice(0, 3)
                      .map((related) => (
                        <Link
                          key={related.slug}
                          href={`/projects/${related.slug}`}
                          className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <div className="relative w-12 h-12 rounded-lg bg-slate-200 dark:bg-slate-700 flex-shrink-0 overflow-hidden" aria-hidden="true">
                            {related.image ? (
                              <Image src={related.image} alt="" fill sizes="48px" className="object-cover" />
                            ) : (
                              <svg className="w-5 h-5 m-auto text-slate-600 dark:text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2-2v12a2 2 0 002 2z" />
                              </svg>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-main-text dark:text-white truncate">{related.title}</p>
                            <p className="text-sm text-slate-500 dark:text-slate-400">{related.category}</p>
                          </div>
                        </Link>
                      ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </Container>
        </Section>

        <Section variant="dark" size="md" className="relative overflow-hidden" aria-labelledby="cta-heading">
          <div className="absolute inset-0" aria-hidden="true">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-electric-blue/5 via-transparent to-transparent" />
          </div>
          <Container>
            <div className="relative z-10 text-center max-w-2xl mx-auto px-4">
              <h2 id="cta-heading" className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Interested in this work?
              </h2>
              <p className="text-slate-200 mb-6">
                We're always open to collaboration, feedback, and new challenges.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn btn-primary w-full sm:w-auto">
                  Let&apos;s Collaborate
                </Link>
                <Link
                  href="/projects"
                  className="btn btn-secondary w-full sm:w-auto border-white/30 text-white hover:bg-white/10"
                >
                  View All Projects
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

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const project = getProject(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}