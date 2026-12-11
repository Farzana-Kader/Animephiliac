import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PrintButton } from "@/components/cv/PrintButton";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "CV",
  description: `Curriculum vitae for ${profile.name} — ${profile.role} at Animephiliac. Digital Forensics, cybersecurity, and software projects.`,
  openGraph: {
    title: `${profile.name} — CV`,
    description: profile.bio,
    type: "profile",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: profile.email,
  description: profile.bio,
  url: "https://animephiliac.dev/cv",
  sameAs: [profile.links.github.href, profile.links.linkedin.href],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pondicherry",
    addressCountry: "IN",
  },
  alumniOf: profile.education.map((entry) => ({
    "@type": "EducationalOrganization",
    name: entry.institution,
  })),
  knowsAbout: profile.skillAreas,
};

function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</dt>
      <dd className="mt-1">
        <a
          href={href}
          className="text-sm font-medium text-main-text dark:text-white hover:text-electric-blue dark:hover:text-blue-400 break-all transition-colors"
        >
          {value}
        </a>
      </dd>
    </div>
  );
}

export default function CVPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <Section variant="dark" size="lg" className="relative overflow-hidden print:bg-white print:py-6">
          <Image
            src="/images/background-band-2.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-50 print:hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/60 to-navy print:hidden" aria-hidden="true" />
          <Container className="relative z-10">
            <div className="max-w-4xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric-blue">
                Curriculum Vitae
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold text-white print:text-black">
                {profile.name}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-medium text-electric-blue print:text-electric-blue">
                {profile.role}
              </p>
              <p className="mt-4 max-w-2xl text-slate-200 print:text-slate-700">{profile.bio}</p>
              <p className="mt-2 text-sm text-slate-200 print:text-slate-600">{profile.location}</p>

              <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3 print:hidden">
                <PrintButton className="w-full sm:w-auto" />
                <Link
                  href={profile.links.email.href}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/30 text-white font-medium hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                >
                  Email
                </Link>
                <a
                  href={profile.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/30 text-white font-medium hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                >
                  GitHub
                </a>
                <a
                  href={profile.links.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/30 text-white font-medium hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </Container>
        </Section>

        <Section variant="light" size="lg" className="print:py-8">
          <Container>
            <div className="grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-10">
                <section aria-labelledby="cv-profile-heading">
                  <h2 id="cv-profile-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Profile
                  </h2>
                  <p className="text-main-text dark:text-slate-300 leading-relaxed">{profile.bio}</p>
                  <p className="mt-3 text-main-text dark:text-slate-300 leading-relaxed">
                    Founder and lead engineer of Animephiliac, building practical projects across cybersecurity,
                    digital forensics, AI agents, and web development. Currently studying Digital and Cyber Forensic
                    Science, with further study in cybersecurity.
                  </p>
                </section>

                <section aria-labelledby="cv-experience-heading">
                  <h2 id="cv-experience-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Experience & Training
                  </h2>
                  <div className="space-y-5">
                    {profile.experience.map((entry) => (
                      <div key={`${entry.title}-${entry.organization}`} className="border-l-2 border-electric-blue/40 pl-4">
                        <h3 className="font-semibold text-main-text dark:text-white">{entry.title}</h3>
                        <p className="text-sm text-electric-blue font-medium">
                          {entry.organization} <span className="text-slate-500 dark:text-slate-400">· {entry.type}</span>
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="cv-education-heading">
                  <h2 id="cv-education-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Education
                  </h2>
                  <div className="space-y-5">
                    {profile.education.map((entry) => (
                      <div key={entry.degree} className="border-l-2 border-electric-blue/40 pl-4">
                        <h3 className="font-semibold text-main-text dark:text-white">{entry.degree}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {entry.institution}
                          {entry.year ? ` · ${entry.year}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="cv-projects-heading">
                  <h2 id="cv-projects-heading" className="text-2xl font-bold text-main-text dark:text-white mb-4">
                    Selected Projects
                  </h2>
                  <div className="space-y-5">
                    {profile.projects.map((project) => (
                      <div key={project.title} className="rounded-lg border border-slate-border p-4">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                          <h3 className="font-semibold text-main-text dark:text-white">{project.title}</h3>
                          <div className="flex items-center gap-3 text-sm">
                            <Link
                              href={project.href}
                              className="text-electric-blue hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
                            >
                              Case study
                            </Link>
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-500 dark:text-slate-400 hover:text-electric-blue transition-colors"
                            >
                              Source
                            </a>
                          </div>
                        </div>
                        <p className="mt-2 text-sm text-muted-text dark:text-slate-400">{project.summary}</p>
                        <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                          {project.technologies.join(" · ")}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <aside className="space-y-6 print:break-inside-avoid">
                <section aria-labelledby="cv-contact-heading" className="rounded-xl border border-slate-border p-6">
                  <h2 id="cv-contact-heading" className="text-lg font-semibold text-main-text dark:text-white mb-4">
                    Contact
                  </h2>
                  <dl className="space-y-4">
                    <ContactRow label="Email" value={profile.links.email.label} href={profile.links.email.href} />
                    <ContactRow label="GitHub" value={profile.links.github.label} href={profile.links.github.href} />
                    <ContactRow label="LinkedIn" value={profile.links.linkedin.label} href={profile.links.linkedin.href} />
                    <div>
                      <dt className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Location</dt>
                      <dd className="mt-1 text-sm font-medium text-main-text dark:text-white">{profile.location}</dd>
                    </div>
                  </dl>
                </section>

                <section aria-labelledby="cv-skills-heading" className="rounded-xl border border-slate-border p-6">
                  <h2 id="cv-skills-heading" className="text-lg font-semibold text-main-text dark:text-white mb-4">
                    Skill Areas
                  </h2>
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
                </section>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Last updated: {profile.lastUpdated}. This page is rendered from the CV details supplied by{" "}
                  {profile.firstName}. Use Print / Save as PDF for a copy.
                </p>
              </aside>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
