import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Link from "next/link";
import { articles } from "@/data/articles";

export const metadata = {
  title: "Articles",
  description:
    "Technical writing on AI engineering, security research, mathematics, and building reliable systems from the Animephiliac team.",
};

export default function ArticlesPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="articles-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="articles-heading" size="md" className="text-white">
                Articles
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Technical writing on AI engineering, security research, mathematics, and building reliable systems. Written by practitioners, for practitioners.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <article key={article.slug}>
                  <Link href={`/articles/${article.slug}`} className="block h-full">
                    <Card hover padding="lg" className="h-full flex flex-col overflow-hidden">
                      {article.image && (
                        <div className="relative aspect-[16/9] -mx-8 -mt-8 mb-6 bg-slate-100 dark:bg-slate-800">
                          <Image
                            src={article.image}
                            alt={article.imageAlt ?? ""}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                          <time dateTime={article.publishedAt}>
                            {new Date(article.publishedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </time>
                          <span>{article.readTime} read</span>
                        </div>
                        <CardTitle className="text-lg leading-snug group-hover:text-electric-blue transition-colors">
                          {article.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-muted-text dark:text-slate-400 mb-4 flex-1">
                          {article.excerpt}
                        </p>
                        <div className="flex flex-wrap gap-1.5" role="list" aria-label="Article topics">
                          {article.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                      <div className="pt-4 border-t border-slate-border">
                        <span className="text-sm font-medium text-electric-blue">Read article →</span>
                      </div>
                    </Card>
                  </Link>
                </article>
              ))}
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}