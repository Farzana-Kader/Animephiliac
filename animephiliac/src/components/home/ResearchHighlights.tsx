"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import Link from "next/link";
import { publicationStatusVariant } from "@/lib/badges";

const researchHighlights = [
  {
    slug: "adversarial-robustness-llm-agents",
    title: "Adversarial Robustness of LLM-Based Agents",
    abstract:
      "An ongoing study of prompt-injection and jailbreak risks in tool-using LLM agents, focused on failure modes in tool use and memory.",
    status: "in-progress" as const,
    authors: ["Farzana Kader"],
    publishedAt: "2026-11-15",
    image: "/images/research-llm-security.png",
    imageAlt: "Abstract blue security research graphic",
    tags: ["AI Safety", "LLM Security", "Adversarial ML"],
  },
  {
    slug: "synthetic-data-security-training",
    title: "Synthetic Data for Security Model Training",
    abstract:
      "An exploratory study of how realistic but synthetic network traffic can support detection work without exposing sensitive production data.",
    status: "independent" as const,
    authors: ["Farzana Kader"],
    publishedAt: "2026-10-22",
    image: "/images/research-synthetic.png",
    imageAlt: "Abstract blue data network graphic",
    tags: ["Synthetic Data", "Network Security", "Privacy"],
  },
  {
    slug: "multi-agent-orchestration-framework",
    title: "A Framework for Safe Multi-Agent Orchestration",
    abstract:
      "A design direction for coordinating multiple AI agents with clear boundaries on tool access, resource use, and failure handling.",
    status: "in-progress" as const,
    authors: ["Farzana Kader"],
    publishedAt: "2026-11-01",
    image: "/images/research-ai-agent.png",
    imageAlt: "Abstract blue multi-agent network graphic",
    tags: ["Multi-Agent Systems", "AI Safety", "System Design"],
  },
];

export function ResearchHighlights() {
  return (
    <Section variant="light" size="lg" aria-labelledby="research-heading">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <SectionHeader maxWidth="xl">
            <SectionTitle id="research-heading" size="md">
              Research Directions
            </SectionTitle>
            <SectionSubtitle size="sm">
              Study areas we are exploring. Nothing is presented as peer-reviewed unless it is labelled that way.
            </SectionSubtitle>
          </SectionHeader>
          <Link
            href="/research"
            className="inline-flex items-center gap-2 text-electric-blue font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded mt-4 md:mt-0"
          >
            View all research
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {researchHighlights.map((paper) => (
            <article key={paper.slug}>
              <Card hover padding="lg" className="h-full flex flex-col overflow-hidden">
                <div className="relative aspect-[16/9] -mx-8 -mt-8 mb-6 bg-slate-100 dark:bg-slate-800">
                  <Image
                    src={paper.image}
                    alt={paper.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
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
                  <Link
                    href={`/research/${paper.slug}`}
                    className="ml-auto text-sm text-electric-blue hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded"
                  >
                    Read more →
                  </Link>
                </div>
              </Card>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
