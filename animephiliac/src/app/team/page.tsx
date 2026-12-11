import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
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

function MailIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

export default function TeamPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="team-heading" className="relative overflow-hidden">
          <Image src="/images/background-band-1.png" alt="" fill sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy" aria-hidden="true" />
          <Container className="relative z-10">
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="team-heading" size="md" className="text-white">
                Founder & Collaborators
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Animephiliac is founder-led. Collaborators are credited only when they have agreed to be named.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="max-w-4xl mx-auto space-y-10">
              <section aria-labelledby="founder-heading">
                <div className="flex items-center justify-between mb-6">
                  <h2 id="founder-heading" className="text-2xl font-bold text-main-text dark:text-white">
                    Founder
                  </h2>
                  <Badge variant="studio">Studio Lead</Badge>
                </div>

                <Card padding="lg" className="overflow-hidden">
                  <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                      <h3 className="text-2xl font-semibold text-main-text dark:text-white">{profile.name}</h3>
                      <p className="text-electric-blue font-medium mt-1">{profile.role}</p>
                      <p className="mt-4 text-muted-text dark:text-slate-400">{profile.bio}</p>
                      <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                        Based in {profile.location}. Studying Digital and Cyber Forensic Science at CMS College of Science
                        and Commerce, with further study in cybersecurity at École Supérieure Internationale de Pondichéry.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <Link
                          href="/cv"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-electric-blue text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                        >
                          View full CV
                        </Link>
                        <a href={profile.links.github.href} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 dark:text-slate-300 hover:text-electric-blue dark:hover:text-blue-400 transition-colors rounded" aria-label={`${profile.name} on GitHub`}>
                          <GitHubIcon />
                        </a>
                        <a href={profile.links.linkedin.href} target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 dark:text-slate-300 hover:text-electric-blue dark:hover:text-blue-400 transition-colors rounded" aria-label={`${profile.name} on LinkedIn`}>
                          <LinkedInIcon />
                        </a>
                        <a href={profile.links.email.href} className="p-2 text-slate-500 dark:text-slate-300 hover:text-electric-blue dark:hover:text-blue-400 transition-colors rounded" aria-label={`Email ${profile.name}`}>
                          <MailIcon />
                        </a>
                      </div>
                    </div>

                    <div className="md:col-span-1">
                      <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                        Focus areas
                      </h4>
                      <ul className="space-y-2" role="list">
                        {profile.skillAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2 text-sm text-main-text dark:text-slate-300">
                            <svg className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <CardContent className="mt-8 pt-6 border-t border-slate-border">
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                      Selected projects
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {profile.projects.map((project) => (
                        <Link
                          key={project.title}
                          href={project.href}
                          className="block p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                          <p className="font-medium text-main-text dark:text-white">{project.title}</p>
                          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{project.summary}</p>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </section>

              <section aria-labelledby="collaborators-heading">
                <div className="flex items-center justify-between mb-6">
                  <h2 id="collaborators-heading" className="text-2xl font-bold text-main-text dark:text-white">
                    Collaborators
                  </h2>
                  <Badge variant="academic">Project-based</Badge>
                </div>
                <Card padding="lg">
                  <p className="text-muted-text dark:text-slate-400">
                    Animephiliac collaborates with researchers, engineers, and organisations on specific projects. We do not
                    list people who have not agreed to be named, and we do not imply that open roles are filled.
                  </p>
                  <p className="mt-4 text-muted-text dark:text-slate-400">
                    If you would like to collaborate, or if you are a collaborator who would like a profile added, get in touch.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-electric-blue text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                  >
                    Contact us
                  </Link>
                </Card>
              </section>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
