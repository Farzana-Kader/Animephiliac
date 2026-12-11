import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const simulations = [
  {
    slug: "phishing-detection-email-forensics",
    title: "Enterprise Phishing Detection & Email Forensics",
    learningObjective:
      "Practise spotting phishing indicators by comparing sender envelopes, authentication results, message content, and destination links.",
    description:
      "A training interface built around a suspicious executive email. Review the header, SPF/DKIM/DMARC results, and URL evidence, then record a verdict with a short justification.",
    status: "prototype" as const,
    safetyNotes:
      "Uses synthetic messages and domains only. Do not submit real emails, credentials, or personal data.",
    limitations:
      "Prototype interface; scoring and case variety are still being expanded. Not a production email-security product.",
    image: "/images/simulation-llm.png",
    imageAlt: "Screenshot of a phishing detection and email forensics simulation interface",
    tags: ["Phishing Detection", "Email Forensics", "Blue Team"],
  },
  {
    slug: "digital-forensics-host-investigation",
    title: "Digital Forensics & Host Artifact Investigation",
    learningObjective:
      "Practise reconstructing a timeline from host artifacts and identifying persistence mechanisms.",
    description:
      "Explore a synthetic disk image with event logs, registry artifacts, process memory, and file-system metadata. Flag suspicious artifacts and compare your findings with the ground truth.",
    status: "experimental" as const,
    safetyNotes:
      "All evidence is synthetic. No real system data, personal data, or live malware is included.",
    limitations:
      "Windows-focused artifact set. Linux/macOS and cloud artifacts are not yet covered in depth.",
    image: "/images/simulation-forensic.png",
    imageAlt: "Screenshot of a digital forensics host artifact investigation interface",
    tags: ["Digital Forensics", "Incident Analysis", "Training"],
  },
  {
    slug: "network-traffic-anomaly-detection",
    title: "Network Traffic Inspection & Anomaly Detection",
    learningObjective:
      "Identify abnormal network behaviour and choose an appropriate mitigation rule.",
    description:
      "A synthetic network-security scenario with a topology map, packet-level detail, and traffic charts. Investigate a suspicious burst and apply a containment rule in the interface.",
    status: "prototype" as const,
    safetyNotes:
      "Synthetic traffic only. No connection to a real network, firewall, or production system.",
    limitations:
      "Layer 3/4 focus; application-layer behaviour is simplified. The mitigation actions are simulated.",
    image: "/images/simulation-visualization.png",
    imageAlt: "Screenshot of a network traffic inspection and anomaly detection interface",
    tags: ["Network Security", "Anomaly Detection", "Blue Team"],
  },
  {
    slug: "incident-response-ransomware-containment",
    title: "Incident Response & Ransomware Containment",
    learningObjective:
      "Work through a live incident timeline and make containment decisions under time pressure.",
    description:
      "Follow an incident from the first EDR alert through lateral movement and backup protection. Review the evidence, choose a response option, and work through a containment checklist.",
    status: "prototype" as const,
    safetyNotes:
      "The scenario is simulated. No real hosts, accounts, or ransomware samples are involved.",
    limitations:
      "Prototype scenario; decision branching and scoring are still being refined. Educational use only.",
    image: "/images/simulation-ai-agent.png",
    imageAlt: "Screenshot of an incident response and ransomware containment interface",
    tags: ["Incident Response", "Ransomware", "Decision Making"],
  },
];

export default function SimulationsPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="simulations-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="simulations-heading" size="md" className="text-white">
                Simulations
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Interactive demonstrations for learning and practice. Each demo includes safety notes, limitations, and a learning objective.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {simulations.map((sim) => (
                <article key={sim.slug}>
                  <Card hover padding="none" className="h-full flex flex-col overflow-hidden">
                    <div className="relative aspect-video bg-slate-100 dark:bg-slate-800">
                      <Image
                        src={sim.image}
                        alt={sim.imageAlt}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant={sim.status === "prototype" ? "prototype" : "experimental"}>
                          {sim.status.charAt(0).toUpperCase() + sim.status.slice(1)}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <CardHeader>
                        <CardTitle className="text-xl">{sim.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col space-y-4">
                        <div>
                          <h4 className="font-medium text-main-text dark:text-white mb-1">Learning Objective</h4>
                          <p className="text-sm text-muted-text dark:text-slate-400">{sim.learningObjective}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-main-text dark:text-white mb-1">Description</h4>
                          <p className="text-sm text-muted-text dark:text-slate-400">{sim.description}</p>
                        </div>
                        <div className="flex flex-wrap gap-1.5" role="list" aria-label="Topics">
                          {sim.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 text-xs bg-electric-blue/10 text-electric-blue dark:bg-electric-blue/20 dark:text-blue-300 rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="pt-4 border-t border-slate-border space-y-3">
                          <details className="group">
                            <summary className="flex items-center gap-2 text-sm font-medium text-main-text dark:text-white cursor-pointer list-none">
                              <svg className="w-4 h-4 text-slate-600 dark:text-slate-300 group-open:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                              Safety Notes
                            </summary>
                            <p className="mt-2 ml-6 text-sm text-slate-600 dark:text-slate-300 border-l-2 border-slate-300 dark:border-slate-600 pl-3">
                              {sim.safetyNotes}
                            </p>
                          </details>
                          <details className="group">
                            <summary className="flex items-center gap-2 text-sm font-medium text-main-text dark:text-white cursor-pointer list-none">
                              <svg className="w-4 h-4 text-slate-600 dark:text-slate-300 group-open:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                              Limitations
                            </summary>
                            <p className="mt-2 ml-6 text-sm text-slate-600 dark:text-slate-300 border-l-2 border-slate-300 dark:border-slate-600 pl-3">
                              {sim.limitations}
                            </p>
                          </details>
                        </div>
                      </CardContent>
                      <div className="pt-4 border-t border-slate-border">
                        <button className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-medium rounded-lg cursor-not-allowed" disabled>
                          Demo Coming Soon
                        </button>
                      </div>
                    </div>
                  </Card>
                </article>
              ))}
            </div>

            <div className="mt-12 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
              <h3 className="text-lg font-semibold text-main-text dark:text-white mb-3">Safety & Ethics</h3>
              <ul className="space-y-2 text-sm text-muted-text dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  All simulations use synthetic data only — no production systems or real customer data.
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Demos run in-browser or in isolated environments; no data is collected without explicit consent.
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Limitations are clearly stated; these are learning tools, not production security products.
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-electric-blue flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  We follow responsible disclosure; vulnerabilities found in demos are reported, not exploited.
                </li>
              </ul>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
