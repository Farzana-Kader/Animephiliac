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
import { publications, getPublication } from "@/data/research";
import { getProject } from "@/data/projects";
import { publicationStatusVariant } from "@/lib/badges";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const paper = getPublication(slug);
  if (!paper) return { title: "Publication Not Found" };
  return {
    title: paper.title,
    description: paper.abstract.slice(0, 160),
    openGraph: {
      title: paper.title,
      description: paper.abstract.slice(0, 160),
      type: "article",
      publishedTime: paper.publishedAt,
      authors: paper.authors,
    },
  };
}

export function generateStaticParams() {
  return publications.map((paper) => ({ slug: paper.slug }));
}

export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const paper = getPublication(slug);

  if (!paper) {
    notFound();
  }

  const relatedProjects = paper.relatedProjects
    .map((s) => getProject(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="paper-title">
          <Container>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <Badge variant={publicationStatusVariant[paper.status]}>
                    {paper.status.replace("-", " ")}
                  </Badge>
                  <time className="text-sm text-slate-200" dateTime={paper.publishedAt}>
                    {new Date(paper.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h1 id="paper-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {paper.title}
                </h1>
                <p className="text-slate-200">
                  <span className="font-medium text-white">Authors:</span> {paper.authors.join(", ")}
                  {paper.affiliations && paper.affiliations.length > 0 && (
                    <span className="text-slate-200"> — {paper.affiliations.join(", ")}</span>
                  )}
                </p>
              </div>
              {paper.image && (
                <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/15 bg-slate-900">
                  <Image
                    src={paper.image}
                    alt={paper.imageAlt ?? ""}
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
                <section aria-labelledby="abstract-heading">
                  <h2 id="abstract-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Abstract
                  </h2>
                  <p className="text-main-text dark:text-white leading-relaxed">{paper.abstract}</p>
                </section>

                <section aria-labelledby="methodology-heading">
                  <h2 id="methodology-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Methodology
                  </h2>
                  <p className="text-main-text dark:text-white leading-relaxed">{paper.methodology}</p>
                </section>

                {paper.references && paper.references.length > 0 && (
                  <section aria-labelledby="references-heading">
                    <h2 id="references-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                      References
                    </h2>
                    <ul className="space-y-2 list-disc list-inside text-main-text dark:text-white" role="list">
                      {paper.references.map((ref) => (
                        <li key={ref}>{ref}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              <div className="space-y-6">
                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Research Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Status</p>
                      <p className="font-medium text-main-text dark:text-white capitalize">{paper.status.replace("-", " ")}</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Date</p>
                      <p className="font-medium text-main-text dark:text-white">
                        {new Date(paper.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-1">Topics</p>
                      <div className="flex flex-wrap gap-1.5">
                        {paper.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 text-xs bg-electric-blue/10 text-electric-blue rounded">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {(paper.pdfUrl || paper.externalUrl) && (
                  <Card padding="lg">
                    <CardHeader>
                      <CardTitle className="text-lg">Read the Paper</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {paper.pdfUrl && (
                        <a
                          href={paper.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium text-electric-blue"
                        >
                          Download PDF
                        </a>
                      )}
                      {paper.externalUrl && (
                        <a
                          href={paper.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium text-electric-blue"
                        >
                          View External Publication
                        </a>
                      )}
                    </CardContent>
                  </Card>
                )}

                {relatedProjects.length > 0 && (
                  <Card padding="lg">
                    <CardHeader>
                      <CardTitle className="text-lg">Related Projects</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          className="block p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <p className="font-medium text-main-text dark:text-white">{project.title}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{project.category}</p>
                        </Link>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}