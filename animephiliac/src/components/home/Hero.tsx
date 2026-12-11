"use client";

import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center bg-navy text-white overflow-hidden pt-16">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/background-band-2.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/40 to-navy" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-electric-blue/20 rounded-full" />
      </div>

      <Container>
        <div className="relative z-10 text-center px-4">
          <Image
            src="/logos/animephiliac-logo.png"
            alt="Animephiliac cat-face logo"
            width={80}
            height={80}
            className="mx-auto mb-6 rounded-2xl ring-1 ring-white/20 shadow-2xl shadow-electric-blue/20"
          />
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8 animate-fade-in-up">
            <span className="text-xs font-medium text-electric-blue tracking-wider uppercase">
              AI & Cybersecurity Innovation Studio
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            Engineering Intelligence.
            <br />
            <span className="text-electric-blue">Securing Tomorrow.</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-200 max-w-3xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
            A collaborative innovation studio designing intelligent AI systems, cybersecurity technologies,
            and practical engineering solutions through research, experimentation, and collaboration.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "300ms" }}>
            <ButtonLink href="/projects" size="lg" className="w-full sm:w-auto">
              Explore Our Work
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10"
            >
              Let's Collaborate
            </ButtonLink>
          </div>

          <div className="mt-16 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Evidence before claims</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Clear attribution</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Security by design</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-electric-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Accessibility first</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
        <svg className="w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}