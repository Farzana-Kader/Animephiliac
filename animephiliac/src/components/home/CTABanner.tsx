"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function CTABanner() {
  return (
    <Section variant="dark" size="md" className="relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/background-band-2.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/80 via-navy/70 to-navy/90" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-electric-blue/20 rounded-full" />
      </div>

      <Container>
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
          <h2 id="cta-heading" className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
            Ready to Collaborate?
          </h2>
          <p className="text-lg text-slate-200 mb-8">
            Whether you're hiring, have a project in mind, or want to explore research partnerships —
            we'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ButtonLink href="/contact" variant="inverse" size="lg" className="w-full sm:w-auto">
              Let's Collaborate
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </ButtonLink>
            <ButtonLink
              href="/projects"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10"
            >
              Explore Our Work
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}