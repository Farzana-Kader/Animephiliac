import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { articles, getArticle } from "@/data/articles";
import { RIEMANN_ARTICLE_SLUG } from "@/data/riemann";
import { RiemannHypothesisArticle } from "@/components/articles/riemann/RiemannHypothesisArticle";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      tags: article.tags,
    },
  };
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);

  if (!article) {
    notFound();
  }

  const otherArticles = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  if (article.slug === RIEMANN_ARTICLE_SLUG) {
    return <RiemannHypothesisArticle article={article} otherArticles={otherArticles} />;
  }

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="article-title">
          <Container>
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200 mb-4">
                  <time dateTime={article.publishedAt}>
                    {new Date(article.publishedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span aria-hidden="true">•</span>
                  <span>{article.readTime} read</span>
                </div>
                <h1 id="article-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {article.title}
                </h1>
                <p className="text-lg text-slate-200">{article.excerpt}</p>
                <div className="flex flex-wrap gap-1.5 mt-6">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs bg-white/10 text-slate-200 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {article.image && (
                <div className="relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/15 bg-slate-900">
                  <Image
                    src={article.image}
                    alt={article.imageAlt ?? ""}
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
            <div className="max-w-3xl mx-auto">
              <article className="space-y-6">
                {article.body.map((block, index) =>
                  block.startsWith("## ") ? (
                    <h2 key={index} className="text-xl sm:text-2xl font-bold text-main-text dark:text-white pt-4">
                      {block.replace("## ", "")}
                    </h2>
                  ) : (
                    <p key={index} className="text-main-text dark:text-white leading-relaxed">
                      {block}
                    </p>
                  )
                )}
              </article>

              <div className="mt-12 pt-8 border-t border-slate-border">
                <h2 className="text-xl font-bold text-main-text dark:text-white mb-4">Continue Reading</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {otherArticles.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/articles/${other.slug}`}
                      className="p-4 rounded-lg border border-slate-border hover:border-electric-blue transition-colors"
                    >
                      <p className="font-medium text-main-text dark:text-white">{other.title}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{other.readTime} read</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}