import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1 flex items-center justify-center min-h-[60vh]">
        <Section variant="dark" className="py-20">
          <Container>
            <div className="text-center max-w-md mx-auto px-4">
              <p className="text-6xl font-bold text-electric-blue mb-4" aria-hidden="true">
                404
              </p>
              <h1 className="text-2xl font-semibold text-white mb-4">
                Page Not Found
              </h1>
              <p className="text-slate-200 mb-8">
                Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been
                moved, or the URL might be incorrect.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <ButtonLink href="/">Back to Home</ButtonLink>
                <ButtonLink
                  href="/projects"
                  variant="secondary"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Browse Projects
                </ButtonLink>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}