"use client";

import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import Link from "next/link";

const featuredProjects = [
  {
    slug: "ethical-hacking-bot",
    title: "Ethical Hacking Bot",
    summary: "An automated penetration-testing suite built with Python and Colorama for reconnaissance, web crawling, and SQLi/XSS scanning.",
    category: "Cybersecurity",
    status: "completed" as const,
    ownership: "personal" as const,
    technologies: ["Python", "Colorama", "SQLi", "XSS"],
    image: "/images/project-ai-security-research.png",
    imageAlt: "Abstract blue geometric security graphic",
    githubUrl: "https://github.com/Farzana-Kader/Ethical-Hacking-Bot",
  },
  {
    slug: "emergency-id-card",
    title: "Emergency ID Card – Smart QR Life Saver",
    summary: "A secure QR-based emergency response system that generates unique medical IDs for fast access by first responders.",
    category: "Software Engineering",
    status: "completed" as const,
    ownership: "personal" as const,
    technologies: ["JavaScript", "QR Codes", "HTML/CSS"],
    image: "/images/project-software-engineering.png",
    imageAlt: "Abstract blue cube network graphic",
    githubUrl: "https://github.com/Farzana-Kader/QR-based-Emergency-Card",
  },
  {
    slug: "phishing-classification-agent",
    title: "Phishing Message Classification Agent",
    summary: "A prototype AI agent that classifies phishing attempts using synthetic examples, with explainable reasoning and confidence scoring.",
    category: "AI & Agents",
    status: "prototype" as const,
    ownership: "studio" as const,
    technologies: ["TypeScript", "LangChain", "React"],
    image: "/images/project-ai-agent.png",
    imageAlt: "Glowing blue spherical network diagram",
    githubUrl: undefined,
  },
  {
    slug: "synthetic-network-simulator",
    title: "Synthetic Network Security Simulator",
    summary: "A simulator concept for training and evaluating AI-driven security agents without risk to production systems.",
    category: "Cybersecurity",
    status: "in-progress" as const,
    ownership: "studio" as const,
    technologies: ["Python", "Gymnasium", "Docker", "eBPF"],
    image: "/images/project-cybersecurity.png",
    imageAlt: "Glowing blue security shield with circuit lines",
    githubUrl: undefined,
  },
];

export function FeaturedProjects() {
  return (
    <Section variant="default" size="lg" aria-labelledby="featured-projects-heading">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <SectionHeader maxWidth="xl">
            <SectionTitle id="featured-projects-heading" size="md">
              Featured Projects
            </SectionTitle>
            <SectionSubtitle size="sm">
              A selection of our recent work across AI agents, cybersecurity, and research.
            </SectionSubtitle>
          </SectionHeader>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-electric-blue font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded mt-4 md:mt-0"
          >
            View all projects
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProjects.map((project) => (
            <article key={project.slug} className="group relative">
              <Card hover padding="none" className="relative h-full flex flex-col overflow-hidden">
                <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" aria-hidden="true" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5" aria-hidden="true">
                    <Badge variant={project.status}>{project.status.replace("-", " ")}</Badge>
                    <Badge variant={project.ownership}>{project.ownership.replace("-", " ")}</Badge>
                  </div>
                </div>

                <CardContent className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                    <span className="font-medium text-main-text dark:text-white">{project.category}</span>
                  </div>

                  <CardTitle className="text-lg group-hover:text-electric-blue transition-colors">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                      aria-label={`View project: ${project.title}`}
                    >
                      {project.title}
                    </Link>
                  </CardTitle>

                  <p className="text-sm text-muted-text dark:text-slate-400 mt-2 flex-1">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4" role="list" aria-label="Technologies used">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>
                </CardContent>

                <CardFooter className="px-5 pb-5 border-t border-slate-border bg-slate-50 dark:bg-slate-900/50">
                  <div className="relative z-10 flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-border hover:border-electric-blue hover:text-electric-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </CardFooter>
              </Card>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}