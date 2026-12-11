export type PublicationStatus =
  | "published"
  | "preprint"
  | "submitted"
  | "in-progress"
  | "independent";

export interface Publication {
  slug: string;
  title: string;
  abstract: string;
  authors: string[];
  affiliations?: string[];
  status: PublicationStatus;
  publishedAt: string;
  methodology: string;
  tags: string[];
  references?: string[];
  image?: string;
  imageAlt?: string;
  pdfUrl?: string;
  externalUrl?: string;
  relatedProjects: string[];
}

export const publications: Publication[] = [
  {
    slug: "adversarial-robustness-llm-agents",
    title: "Adversarial Robustness of LLM-Based Agents",
    abstract:
      "An ongoing study of prompt-injection and jailbreak risks in tool-using LLM agents. The focus is on mapping failure modes in tool use and memory, then testing practical mitigations. No results are presented as published or peer-reviewed.",
    authors: ["Farzana Kader"],
    affiliations: ["Animephiliac"],
    status: "in-progress",
    publishedAt: "2026-11-15",
    methodology:
      "Planned approach: assemble a small adversarial corpus covering direct injection, indirect injection through retrieved content, and tool-output spoofing. Evaluate agents under identical conditions and record whether they execute an unauthorised tool call or expose system instructions.",
    tags: ["AI Safety", "LLM Security", "Adversarial ML"],
    references: [
      "Greshake et al., 'Not what you've signed up for', 2023",
      "OWASP Top 10 for LLM Applications",
    ],
    image: "/images/research-llm-security.png",
    imageAlt: "Abstract blue security research graphic",
    relatedProjects: ["llm-red-teaming-framework"],
  },
  {
    slug: "synthetic-data-security-training",
    title: "Synthetic Data for Security Model Training",
    abstract:
      "A study direction exploring how realistic but synthetic network traffic and attack patterns can be used to train detection models without exposing sensitive production data. This is exploratory work, not a published result.",
    authors: ["Farzana Kader"],
    affiliations: ["Animephiliac"],
    status: "independent",
    publishedAt: "2026-10-22",
    methodology:
      "Planned approach: model selected network flows and attack steps, validate the generated data against a small held-out set, and check privacy properties with nearest-neighbour and membership-inference style tests.",
    tags: ["Synthetic Data", "Network Security", "Privacy"],
    references: ["MITRE ATT&CK Framework"],
    image: "/images/research-synthetic.png",
    imageAlt: "Abstract blue data network graphic",
    relatedProjects: ["synthetic-network-simulator"],
  },
  {
    slug: "multi-agent-orchestration-framework",
    title: "A Framework for Safe Multi-Agent Orchestration",
    abstract:
      "A design direction for coordinating multiple AI agents with clear boundaries on tool access, resource use, and failure handling. The goal is a practical reference design, not a formal proof of safety.",
    authors: ["Farzana Kader"],
    affiliations: ["Animephiliac"],
    status: "in-progress",
    publishedAt: "2026-11-01",
    methodology:
      "Planned approach: describe agent interactions as a state machine, define safety invariants such as no unauthorised tool access and bounded retries, then test a reference implementation on a retrieval-based workflow.",
    tags: ["Multi-Agent Systems", "AI Safety", "System Design"],
    image: "/images/research-ai-agent.png",
    imageAlt: "Abstract blue multi-agent network graphic",
    relatedProjects: ["agent-workflow-visualizer"],
  },
];

export function getPublication(slug: string): Publication | undefined {
  return publications.find((p) => p.slug === slug);
}
