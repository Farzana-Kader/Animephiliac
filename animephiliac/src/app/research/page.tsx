import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { publications } from "@/data/research";
import { publicationStatusVariant } from "@/lib/badges";

export const metadata = {
  title: "Research",
  description:
    "Research directions and independent study from Animephiliac. Every item is labelled with its honest status.",
};

export default function ResearchPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="research-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="research-heading" size="md" className="text-white">
                Research Directions
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Study areas we are exploring in AI security, synthetic data, and safe agent systems. Nothing here is presented as peer-reviewed unless it is labelled that way.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {publications.map((paper) => (
                <article key={paper.slug}>
                  <Link href={`/research/${paper.slug}`} className="block h-full">
                    <Card hover padding="lg" className="h-full flex flex-col overflow-hidden">
                      {paper.image && (
                        <div className="relative aspect-[16/9] -mx-8 -mt-8 mb-6 bg-slate-100 dark:bg-slate-800">
                          <Image
                            src={paper.image}
                            alt={paper.imageAlt ?? ""}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant={publicationStatusVariant[paper.status]}>
                            {paper.status.replace("-", " ")}
                          </Badge>
                          <time className="text-xs text-slate-500 dark:text-slate-400" dateTime={paper.publishedAt}>
                            {new Date(paper.publishedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </time>
                        </div>
                        <CardTitle className="text-lg leading-snug">{paper.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-sm text-muted-text dark:text-slate-400 mb-4 flex-1">
                          {paper.abstract}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mb-4" role="list" aria-label="Research topics">
                          {paper.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-xs bg-electric-blue/10 text-electric-blue dark:bg-electric-blue/20 dark:text-blue-300 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                          By {paper.authors.join(", ")}
                        </div>
                      </CardContent>
                      <div className="pt-4 border-t border-slate-border flex items-center gap-2">
                        <span className="text-sm text-electric-blue font-medium">View Details →</span>
                      </div>
                    </Card>
                  </Link>
                </article>
              ))}
            </div>

            <div className="mt-12 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
              <h2 className="text-lg font-semibold text-main-text dark:text-white mb-3">Publication Status Definitions</h2>
              <dl className="space-y-3 text-sm text-muted-text dark:text-slate-400">
                <div>
                  <dt className="font-medium text-main-text dark:text-white">Published</dt>
                  <dd>Peer-reviewed and formally published in a conference or journal.</dd>
                </div>
                <div>
                  <dt className="font-medium text-main-text dark:text-white">Preprint</dt>
                  <dd>Available on arXiv or similar, not yet peer-reviewed.</dd>
                </div>
                <div>
                  <dt className="font-medium text-main-text dark:text-white">Submitted</dt>
                  <dd>Under review at a venue; not yet accepted.</dd>
                </div>
                <div>
                  <dt className="font-medium text-main-text dark:text-white">In Progress</dt>
                  <dd>Active research; not yet ready for submission.</dd>
                </div>
                <div>
                  <dt className="font-medium text-main-text dark:text-white">Independent Research</dt>
                  <dd>Self-directed work not affiliated with a venue.</dd>
                </div>
              </dl>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                We never describe submitted or unpublished work as peer-reviewed or published.
              </p>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}