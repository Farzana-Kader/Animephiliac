"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";

const navigation = [
  { name: "Projects", href: "/projects" },
  { name: "Solutions", href: "/solutions" },
  { name: "Research", href: "/research" },
  { name: "Articles", href: "/articles" },
  { name: "Simulations", href: "/simulations" },
  { name: "About", href: "/about" },
  { name: "CV", href: "/cv" },
  { name: "Contact", href: "/contact" },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Every page opens with a dark hero, so while the header is transparent it
  // must use light text. Once scrolled it sits on a light (or dark-mode navy)
  // surface and switches to the theme's main text color.
  const headerText = isScrolled ? "text-main-text dark:text-white" : "text-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 dark:bg-navy/90 backdrop-blur-md border-b border-slate-border shadow-sm"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <Container>
        <div className="flex items-center justify-between h-16 sm:h-18">
          <Link
            href="/"
            className={`flex items-center gap-2 text-xl font-bold ${headerText} transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded-lg px-2 py-1`}
            aria-label="Animephiliac Home"
          >
            <Logo size={36} preload />
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" role="navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-3 py-2 text-sm font-medium ${headerText} hover:text-electric-blue dark:hover:text-blue-400 transition-colors rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 ${
                isScrolled
                  ? "text-main-text dark:text-white hover:bg-light-bg dark:hover:bg-slate"
                  : "text-white border border-white/30 hover:bg-white/10"
              }`}
            >
              Let&apos;s Collaborate
            </Link>
          </div>

          <button
            className={`lg:hidden p-2 rounded-lg ${headerText} hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2`}
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </Container>

      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 lg:hidden bg-white dark:bg-navy"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
        >
          <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-4 border-b border-slate-border">
              <h2 id="mobile-menu-title" className="text-lg font-semibold text-main-text dark:text-white">
                Navigation
              </h2>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg text-main-text dark:text-white hover:bg-light-bg dark:hover:bg-slate transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4" role="navigation" aria-label="Mobile navigation">
              <ul className="space-y-1">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-base font-medium text-main-text dark:text-white hover:text-electric-blue dark:hover:text-blue-400 hover:bg-light-bg dark:hover:bg-slate rounded-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-6 border-t border-slate-border">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn btn-primary w-full justify-center py-3"
                >
                  Let's Collaborate
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}