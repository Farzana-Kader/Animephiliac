import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { profile } from "@/data/profile";

const lastUpdated = "December 11, 2026";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="privacy-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="privacy-heading" size="md" className="text-white">
                Privacy Policy
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                How we collect, use, and protect your information.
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

              <section aria-labelledby="overview-heading">
                <h2 id="overview-heading" className="text-2xl font-bold mb-4">Overview</h2>
                <p>
                  Animephiliac ("we", "us", "our") operates this website. We respect your privacy and are committed to protecting
                  your personal data. This policy explains what information we collect, how we use it, and your rights.
                </p>
                <p>
                  We collect only the data necessary to operate this website and respond to your inquiries. We do not sell your data,
                  use it for advertising, or share it with third parties except as described below.
                </p>
              </section>

              <section aria-labelledby="data-collected-heading">
                <h2 id="data-collected-heading" className="text-2xl font-bold mb-4">Data We Collect</h2>
                <h3 className="text-xl font-semibold mb-2">Contact Form Data</h3>
                <p>When you submit our contact form, we collect:</p>
                <ul className="list-disc list-inside space-y-2 mb-6">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Organization (optional)</li>
                  <li>Enquiry category</li>
                  <li>Subject and message content</li>
                </ul>

                <h3 className="text-xl font-semibold mb-2">Analytics Data</h3>
                <p>We use privacy-conscious analytics (plausible.io or similar) that:</p>
                <ul className="list-disc list-inside space-y-2 mb-6">
                  <li>Does not use cookies</li>
                  <li>Does not collect personal identifiers</li>
                  <li>Anonymizes IP addresses</li>
                  <li>Does not track individuals across sites</li>
                </ul>

                <h3 className="text-xl font-semibold mb-2">Technical Data</h3>
                <p>Our hosting provider (Vercel) automatically logs standard server data such as IP address, user agent, request path,
                  and timestamp for security and operational purposes. We do not use this data to identify individuals.</p>
              </section>

              <section aria-labelledby="use-heading">
                <h2 id="use-heading" className="text-2xl font-bold mb-4">How We Use Your Data</h2>
                <ul className="list-disc list-inside space-y-3">
                  <li><strong>Respond to inquiries:</strong> Contact form data is used solely to reply to your message.</li>
                  <li><strong>Improve the website:</strong> Aggregated, anonymized analytics help us understand what content is valuable.</li>
                  <li><strong>Security:</strong> Server logs help us detect and prevent abuse.</li>
                  <li><strong>Legal compliance:</strong> We may disclose data if required by law or to protect our rights.</li>
                </ul>
                <p className="mt-4">
                  We do <strong>not</strong> use your data for: marketing emails (unless you opt in), advertising, profiling,
                  automated decision-making, or selling to third parties.
                </p>
              </section>

              <section aria-labelledby="sharing-heading">
                <h2 id="sharing-heading" className="text-2xl font-bold mb-4">Data Sharing</h2>
                <p>We share data only in these limited circumstances:</p>
                <ul className="list-disc list-inside space-y-3">
                  <li><strong>Service providers:</strong> Vercel (hosting), analytics provider — under data processing agreements.</li>
                  <li><strong>Legal requirements:</strong> If compelled by law, court order, or government request.</li>
                  <li><strong>Security:</strong> To investigate or prevent fraud, abuse, or security threats.</li>
                </ul>
                <p className="mt-4">We do not share contact form submissions with any third party for marketing or commercial purposes.</p>
              </section>

              <section aria-labelledby="retention-heading">
                <h2 id="retention-heading" className="text-2xl font-bold mb-4">Data Retention</h2>
                <ul className="list-disc list-inside space-y-3">
                  <li><strong>Contact form data:</strong> Retained for 12 months after last correspondence, then deleted.</li>
                  <li><strong>Analytics data:</strong> Aggregated data retained indefinitely; raw logs deleted per provider policy (typically 30-90 days).</li>
                  <li><strong>Server logs:</strong> Retained per hosting provider policy (typically 30 days).</li>
                </ul>
                <p className="mt-4">You can request deletion of your contact form data at any time by emailing us.</p>
              </section>

              <section aria-labelledby="rights-heading">
                <h2 id="rights-heading" className="text-2xl font-bold mb-4">Your Rights</h2>
                <p>Depending on your jurisdiction, you may have the right to:</p>
                <ul className="list-disc list-inside space-y-3">
                  <li>Access the personal data we hold about you</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data</li>
                  <li>Restrict or object to processing</li>
                  <li>Data portability</li>
                  <li>Withdraw consent (where processing is based on consent)</li>
                  <li>Lodge a complaint with a supervisory authority</li>
                </ul>
                <p className="mt-4">To exercise these rights, email us at <a href={profile.links.email.href} className="text-electric-blue hover:underline">{profile.email}</a>.</p>
              </section>

              <section aria-labelledby="security-heading">
                <h2 id="security-heading" className="text-2xl font-bold mb-4">Security</h2>
                <p>We implement appropriate technical and organizational measures to protect your data, including:</p>
                <ul className="list-disc list-inside space-y-3">
                  <li>HTTPS/TLS encryption for all data in transit</li>
                  <li>Secure hosting with Vercel (SOC 2 Type II certified)</li>
                  <li>Minimal data collection principle</li>
                  <li>Access controls on internal systems</li>
                  <li>Regular security reviews</li>
                </ul>
                <p className="mt-4">However, no internet transmission is 100% secure. We cannot guarantee absolute security.</p>
              </section>

              <section aria-labelledby="cookies-heading">
                <h2 id="cookies-heading" className="text-2xl font-bold mb-4">Cookies & Tracking</h2>
                <p>This website uses <strong>no non-essential cookies</strong>. We do not use:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Marketing/advertising cookies</li>
                  <li>Third-party tracking cookies</li>
                  <li>Social media tracking pixels</li>
                </ul>
                <p className="mt-4">Our analytics provider uses a cookie-less approach. If this changes, we will update this policy and obtain consent where required.</p>
              </section>

              <section aria-labelledby="third-party-heading">
                <h2 id="third-party-heading" className="text-2xl font-bold mb-4">Third-Party Links</h2>
                <p>This website contains links to GitHub, LinkedIn, and other external sites. We are not responsible for the privacy practices
                  of those sites. We encourage you to read their privacy policies.</p>
              </section>

              <section aria-labelledby="children-heading">
                <h2 id="children-heading" className="text-2xl font-bold mb-4">Children's Privacy</h2>
                <p>This website is not directed at children under 16. We do not knowingly collect personal data from children.
                  If you believe we have collected data from a child, please contact us to have it deleted.</p>
              </section>

              <section aria-labelledby="changes-heading">
                <h2 id="changes-heading" className="text-2xl font-bold mb-4">Changes to This Policy</h2>
                <p>We may update this policy from time to time. The "Last updated" date at the top indicates the most recent revision.
                  Material changes will be announced on this website.</p>
              </section>

              <section aria-labelledby="contact-heading">
                <h2 id="contact-heading" className="text-2xl font-bold mb-4">Contact Us</h2>
                <p>Questions about this policy or our data practices?</p>
                <p>Email: <a href={profile.links.email.href} className="text-electric-blue hover:underline">{profile.email}</a></p>
              </section>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}