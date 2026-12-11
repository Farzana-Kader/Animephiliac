import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";

const lastUpdated = "December 11, 2026";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="terms-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="terms-heading" size="md" className="text-white">
                Terms of Use
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Terms and conditions for using this website.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="max-w-3xl mx-auto space-y-10 text-main-text dark:text-white">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Last updated: {lastUpdated}
              </p>

              <section aria-labelledby="acceptance-heading">
                <h2 id="acceptance-heading" className="text-2xl font-bold mb-4">Acceptance of Terms</h2>
                <p>
                  By accessing and using this website (animephiliac.dev), you agree to be bound by these Terms of Use and our
                  <a href="/privacy" className="text-electric-blue hover:underline">Privacy Policy</a>. If you do not agree, please do not use this website.
                </p>
              </section>

              <section aria-labelledby="use-heading">
                <h2 id="use-heading" className="text-2xl font-bold mb-4">Permitted Use</h2>
                <p>You may use this website for:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Viewing information about our studio, projects, and services</li>
                  <li>Reading our research, articles, and technical content</li>
                  <li>Trying our interactive simulations for learning purposes</li>
                  <li>Contacting us via the provided forms or email addresses</li>
                </ul>
              </section>

              <section aria-labelledby="prohibited-heading">
                <h2 id="prohibited-heading" className="text-2xl font-bold mb-4">Prohibited Activities</h2>
                <p>You agree not to:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Use this website for any unlawful purpose or in violation of any law</li>
                  <li>Attempt to gain unauthorized access to our systems, servers, or data</li>
                  <li>Scrape, crawl, or extract content programmatically without permission</li>
                  <li>Interfere with the website's operation, security, or performance</li>
                  <li>Upload or transmit viruses, malware, or other harmful code</li>
                  <li>Impersonate any person or entity, or misrepresent your affiliation</li>
                  <li>Use the contact form for spam, solicitation, or automated submissions</li>
                  <li>Reverse engineer or attempt to extract source code from interactive demos</li>
                </ul>
              </section>

              <section aria-labelledby="ip-heading">
                <h2 id="ip-heading" className="text-2xl font-bold mb-4">Intellectual Property</h2>
                <p><strong>Our Content:</strong> All content on this website — including text, images, graphics, code, designs, and interactive demonstrations — is owned by Animephiliac or our collaborators and is protected by copyright, trademark, and other intellectual property laws.</p>
                <p><strong>Open Source:</strong> Some projects linked from this website are released under open-source licenses (MIT, Apache 2.0, etc.). Those projects are governed by their respective licenses, not these Terms.</p>
                <p><strong>Your Submissions:</strong> By submitting content via our contact form, you grant us a license to use that content solely to respond to your inquiry.</p>
                <p><strong>Trademarks:</strong> "Animephiliac" and our logo are trademarks. You may not use them without written permission.</p>
              </section>

              <section aria-labelledby="simulations-heading">
                <h2 id="simulations-heading" className="text-2xl font-bold mb-4">Interactive Simulations</h2>
                <p>Our simulations are provided for educational and research purposes only. By using them, you acknowledge:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>They are demonstrations, not production security tools</li>
                  <li>They use synthetic data only — no real systems or customer data</li>
                  <li>Results may not reflect real-world performance</li>
                  <li>We provide no warranty of accuracy, completeness, or fitness for any purpose</li>
                  <li>You assume all risk from using the simulations</li>
                </ul>
              </section>

              <section aria-labelledby="disclaimer-heading">
                <h2 id="disclaimer-heading" className="text-2xl font-bold mb-4">Disclaimers</h2>
                <p><strong>No Professional Advice:</strong> Content on this website is for informational purposes only and does not constitute professional security, legal, financial, or technical advice. Consult qualified professionals for your specific situation.</p>
                <p><strong>"As Is" Basis:</strong> This website and all content are provided "as is" and "as available" without warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, and non-infringement.</p>
                <p><strong>No Guarantee of Availability:</strong> We strive for high availability but do not guarantee uninterrupted or error-free access. We may suspend or discontinue any part of the website at any time.</p>
                <p><strong>Third-Party Links:</strong> Links to external sites are provided for convenience. We do not endorse, control, or assume responsibility for their content, privacy practices, or availability.</p>
              </section>

              <section aria-labelledby="limitation-heading">
                <h2 id="limitation-heading" className="text-2xl font-bold mb-4">Limitation of Liability</h2>
                <p>To the maximum extent permitted by law, Animephiliac and its members, collaborators, and partners shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits, data, use, goodwill, or other intangible losses, resulting from:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Your use of or inability to use this website</li>
                  <li>Any content, simulations, or tools provided here</li>
                  <li>Unauthorized access to or alteration of your data</li>
                  <li>Statements or conduct of any third party on this website</li>
                </ul>
                <p className="mt-4">Our total liability for any claim arising from this website shall not exceed $100 USD.</p>
              </section>

              <section aria-labelledby="indemnification-heading">
                <h2 id="indemnification-heading" className="text-2xl font-bold mb-4">Indemnification</h2>
                <p>You agree to indemnify, defend, and hold harmless Animephiliac and its members from any claims, damages, losses, liabilities, and expenses (including attorneys' fees) arising from your violation of these Terms or your use of this website.</p>
              </section>

              <section aria-labelledby="governing-heading">
                <h2 id="governing-heading" className="text-2xl font-bold mb-4">Governing Law & Disputes</h2>
                <p>These Terms are governed by the laws of the jurisdiction where Animephiliac is established, without regard to conflict of law principles. Any disputes shall be resolved in the courts of that jurisdiction.</p>
              </section>

              <section aria-labelledby="changes-heading">
                <h2 id="changes-heading" className="text-2xl font-bold mb-4">Changes to These Terms</h2>
                <p>We may modify these Terms at any time. The "Last updated" date at the top indicates the most recent revision. Continued use of the website after changes constitutes acceptance. Material changes will be announced on this website.</p>
              </section>

              <section aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="text-2xl font-bold mb-4">Contact</h2>
                <p>Questions about these Terms?</p>
                <p>Email: <a href="mailto:mkfarzanakader@gmail.com" className="text-electric-blue hover:underline">mkfarzanakader@gmail.com</a></p>
              </section>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}