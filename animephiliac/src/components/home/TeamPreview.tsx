"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import Link from "next/link";
import { profile } from "@/data/profile";

function GitHubIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export function TeamPreview() {
  return (
    <Section variant="default" size="lg" aria-labelledby="team-heading">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <SectionHeader maxWidth="xl">
            <SectionTitle id="team-heading" size="md">
              Founder & Collaborators
            </SectionTitle>
            <SectionSubtitle size="sm">
              Animephiliac is founder-led and collaborates with researchers and engineers project by project.
            </SectionSubtitle>
          </SectionHeader>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 text-electric-blue font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded mt-4 md:mt-0"
          >
            About the team
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding="lg" className="lg:col-span-2 h-full flex flex-col">
            <CardContent className="flex-1 flex flex-col">
              <p className="text-sm font-medium text-electric-blue">{profile.role}</p>
              <h3 className="mt-1 text-2xl font-semibold text-main-text dark:text-white">{profile.name}</h3>
              <p className="mt-3 text-muted-text dark:text-slate-400">{profile.bio}</p>
              <div className="mt-5 flex flex-wrap gap-2" role="list" aria-label="Focus areas">
                {profile.skillAreas.slice(0, 4).map((skill) => (
                  <span key={skill} className="px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                    {skill}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-electric-blue text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                >
                  View CV
                </Link>
                <a
                  href={profile.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 dark:text-slate-300 hover:text-electric-blue dark:hover:text-blue-400 transition-colors rounded"
                  aria-label={`${profile.name} on GitHub`}
                >
                  <GitHubIcon />
                </a>
                <a
                  href={profile.links.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-500 dark:text-slate-300 hover:text-electric-blue dark:hover:text-blue-400 transition-colors rounded"
                  aria-label={`${profile.name} on LinkedIn`}
                >
                  <LinkedInIcon />
                </a>
              </div>
            </CardContent>
          </Card>

          <Card padding="lg" className="h-full flex flex-col">
            <CardContent className="flex-1 flex flex-col">
              <h3 className="text-lg font-semibold text-main-text dark:text-white">Open to collaboration</h3>
              <p className="mt-3 text-sm text-muted-text dark:text-slate-400 flex-1">
                We collaborate with researchers, engineers, and organisations on AI, security, and software projects.
                Collaborator profiles are published only with consent.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex items-center gap-2 text-electric-blue font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded"
              >
                Start a conversation
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </CardContent>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
