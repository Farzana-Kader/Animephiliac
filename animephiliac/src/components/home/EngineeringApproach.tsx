"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";

const steps = [
  {
    number: "01",
    title: "Research",
    description: "We start by deeply understanding the problem space — reviewing literature, analyzing constraints, and identifying the right questions to ask before writing any code.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Design",
    description: "We architect solutions with clear specifications, threat models, and evaluation criteria. Every design decision is documented with rationale and trade-offs.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Build",
    description: "We implement with production-grade practices: type safety, comprehensive testing, security hardening, and observability built in from day one.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Validate",
    description: "We rigorously evaluate against benchmarks, red-team our own systems, and measure real-world impact. Results are published transparently with limitations acknowledged.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export function EngineeringApproach() {
  return (
    <Section variant="dark" size="lg" className="relative overflow-hidden" aria-labelledby="approach-heading">
      <Image
        src="/images/background-band-1.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy" aria-hidden="true" />
      <Container className="relative z-10">
        <SectionHeader align="center" maxWidth="xl">
          <SectionTitle id="approach-heading" size="md" className="text-white">
            Our Engineering Approach
          </SectionTitle>
          <SectionSubtitle size="md" tone="onDark">
            A disciplined, evidence-driven process that ensures we build the right thing, the right way.
          </SectionSubtitle>
        </SectionHeader>

        <div className="relative mt-16">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-700" aria-hidden="true" />

          <div className="space-y-12 lg:space-y-20">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`relative flex flex-col lg:flex-row ${
                  index % 2 === 0 ? "lg:items-end" : "lg:items-start"
                }`}
              >
                <div
                  className={`relative z-10 w-full lg:w-5/12 px-4 ${
                    index % 2 === 0 ? "lg:pr-12 text-right" : "lg:pl-12"
                  }`}
                >
                  <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 lg:p-8 hover:border-electric-blue/50 transition-colors">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-electric-blue font-mono text-lg font-bold">{step.number}</span>
                      <div className="w-12 h-12 rounded-xl bg-electric-blue/10 flex items-center justify-center text-electric-blue" aria-hidden="true">
                        {step.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                    <p className="text-slate-200 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                <div className="hidden lg:block absolute left-1/2 top-4 -translate-x-1/2 z-10" aria-hidden="true">
                  <div className="w-4 h-4 rounded-full bg-electric-blue border-4 border-navy" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}