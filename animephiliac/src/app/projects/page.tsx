"use client";

import { useState } from "react";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent, CardFooter, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { projects, categories, statuses } from "@/data/projects";

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  const filteredProjects = projects.filter((project) => {
    const categoryMatch = selectedCategory === "All" || project.category === selectedCategory;
    const statusMatch = selectedStatus === "All" || project.status === selectedStatus;
    return categoryMatch && statusMatch;
  });

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="projects-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="projects-heading" size="md" className="text-white">
                Projects
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Browse our portfolio of AI agents, cybersecurity tools, research prototypes, and open-source contributions.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="mb-8">
              <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by category">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 ${
                      selectedCategory === category
                        ? "bg-electric-blue text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-main-text dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                    aria-pressed={selectedCategory === category}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
                {["All", ...statuses].map((status) => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 ${
                      selectedStatus === status
                        ? "bg-electric-blue text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-main-text dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                    aria-pressed={selectedStatus === status}
                  >
                    {status === "in-progress" ? "In Progress" : status.charAt(0).toUpperCase() + status.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list" aria-label="Projects">
              {filteredProjects.map((project) => (
                <article key={project.slug} role="listitem" className="group relative">
                  <Card hover padding="none" className="relative h-full flex flex-col overflow-hidden">
                    <div className="relative aspect-video bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      {project.image && (
                        <Image
                          src={project.image}
                          alt={project.imageAlt ?? ""}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" aria-hidden="true" />
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5" aria-hidden="true">
                        <Badge variant={project.status}>{project.status.replace("-", " ")}</Badge>
                        <Badge variant={project.ownership}>{project.ownership.replace("-", " ").replace("contribution", "contrib")}</Badge>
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
                        {project.technologies.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 5 && (
                          <span className="px-2 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                            +{project.technologies.length - 5} more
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
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-border hover:border-electric-blue hover:text-electric-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                            aria-label={`View ${project.title} demo`}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                            </svg>
                          </a>
                        )}
                        {project.documentationUrl && (
                          <a
                            href={project.documentationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-border hover:border-electric-blue hover:text-electric-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                            aria-label={`View ${project.title} documentation`}
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                          </a>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                </article>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-text dark:text-slate-400">No projects match the selected filters.</p>
              </div>
            )}

            <div className="mt-8 text-center">
              <p className="text-sm text-muted-text dark:text-slate-400">
                Showing {filteredProjects.length} of {projects.length} projects
              </p>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}