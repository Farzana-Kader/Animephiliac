import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/brand/Logo";
import { profile } from "@/data/profile";

const footerLinks = {
  studio: [
    { name: "About", href: "/about" },
    { name: "CV", href: "/cv" },
    { name: "Team", href: "/team" },
    { name: "Projects", href: "/projects" },
    { name: "Solutions", href: "/solutions" },
  ],
  resources: [
    { name: "Research", href: "/research" },
    { name: "Articles", href: "/articles" },
    { name: "Simulations", href: "/simulations" },
  ],
  legal: [
    { name: "Privacy", href: "/privacy" },
    { name: "Terms", href: "/terms" },
  ],
  connect: [
    { name: "GitHub", href: profile.links.github.href, external: true },
    { name: "LinkedIn", href: profile.links.linkedin.href, external: true },
    { name: "Email", href: profile.links.email.href, external: true },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white" role="contentinfo">
      <Container>
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
            <div className="col-span-2 md:col-span-1 lg:col-span-2">
              <Link
                href="/"
                className="flex items-center gap-2 text-xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded-lg px-2 py-1"
                aria-label="Animephiliac Home"
              >
                <Logo size={36} />
              </Link>
              <p className="mt-4 text-slate-200 text-sm max-w-xs">
                AI & Cybersecurity Innovation Studio. Engineering Intelligence. Securing Tomorrow.
              </p>
            </div>

            <nav aria-label="Studio links">
              <h3 className="font-semibold mb-4 text-white">Studio</h3>
              <ul className="space-y-3">
                {footerLinks.studio.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-200 hover:text-electric-blue transition-colors text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Resources links">
              <h3 className="font-semibold mb-4 text-white">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-slate-200 hover:text-electric-blue transition-colors text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Connect links">
              <h3 className="font-semibold mb-4 text-white">Connect</h3>
              <ul className="space-y-3">
                {footerLinks.connect.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-slate-200 hover:text-electric-blue transition-colors text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded flex items-center gap-2"
                    >
                      {link.name}
                      {link.external && (
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="pt-8 border-t border-slate-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-slate-200 text-sm">
                © {currentYear} Animephiliac. All rights reserved.
              </p>
              <div className="flex items-center gap-6">
                <Link
                  href="/privacy"
                  className="text-slate-200 hover:text-electric-blue transition-colors text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded"
                >
                  Privacy
                </Link>
                <Link
                  href="/terms"
                  className="text-slate-200 hover:text-electric-blue transition-colors text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue focus-visible:outline-offset-2 rounded"
                >
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}