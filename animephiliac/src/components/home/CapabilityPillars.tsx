"use client";

import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";

const pillars = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "AI Agent Engineering",
    image: "/images/project-interactive-simulation.png",
    imageAlt: "Glowing blue wireframe sphere with orbital rings",
    description: "Designing and building autonomous AI agents that reason, plan, and act reliably in complex environments. From multi-agent orchestration to tool use and memory architectures.",
    capabilities: [
      "Multi-agent systems & orchestration",
      "Tool use & function calling frameworks",
      "Long-term memory & context management",
      "Agent evaluation & benchmarking",
      "Production deployment & monitoring",
    ],
    link: "/solutions/ai-agent-development",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "AI-Powered Cybersecurity",
    image: "/images/project-cybersecurity.png",
    imageAlt: "Glowing blue security shield with circuit lines",
    description: "Applying machine learning and AI agents to detect threats, automate response, and strengthen security postures. From anomaly detection to automated penetration testing.",
    capabilities: [
      "Threat detection & anomaly identification",
      "Automated vulnerability assessment",
      "AI-assisted incident response",
      "Security testing with AI agents",
      "Phishing & social engineering defense",
    ],
    link: "/solutions/cybersecurity-automation",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Research & Innovation",
    image: "/images/research-llm-security.png",
    imageAlt: "Abstract blue security research graphic",
    description: "Advancing the state of the art in AI safety, security, and systems engineering. Publishing research, building open tools, and collaborating with academic and industry partners.",
    capabilities: [
      "AI safety & alignment research",
      "Adversarial robustness & evaluation",
      "Open-source security tooling",
      "Academic & industry collaboration",
      "Technical publications & whitepapers",
    ],
    link: "/research",
  },
];

export function CapabilityPillars() {
  return (
    <Section variant="light" size="lg" aria-labelledby="capabilities-heading">
      <Container>
        <SectionHeader align="center" maxWidth="xl">
          <SectionTitle id="capabilities-heading" size="md">
            Our Capability Pillars
          </SectionTitle>
          <SectionSubtitle size="md">
            Three interconnected domains where we drive innovation, build solutions, and advance the field.
          </SectionSubtitle>
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {pillars.map((pillar) => (
            <Card key={pillar.title} hover padding="lg" className="h-full flex flex-col overflow-hidden">
              <div className="relative aspect-[16/9] -mx-8 -mt-8 mb-6 bg-slate-100 dark:bg-slate-800">
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-electric-blue/10 text-electric-blue mb-4" aria-hidden="true">
                  {pillar.icon}
                </div>
                <CardTitle className="text-xl">{pillar.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-muted-text dark:text-slate-400 mb-6 flex-1">
                  {pillar.description}
                </p>
                <ul className="space-y-3 mb-6" role="list">
                  {pillar.capabilities.map((capability) => (
                    <li key={capability} className="flex items-start gap-3 text-sm text-main-text dark:text-slate-300">
                      <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={pillar.link}
                  className="inline-flex items-center gap-2 text-electric-blue font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded"
                >
                  Learn more
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}