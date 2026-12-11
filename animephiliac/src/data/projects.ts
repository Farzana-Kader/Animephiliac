export type ProjectStatus =
  | "completed"
  | "in-progress"
  | "prototype"
  | "experimental"
  | "archived";

export type ProjectOwnership =
  | "studio"
  | "academic"
  | "personal"
  | "partner"
  | "open-source-contribution";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: string;
  status: ProjectStatus;
  ownership: ProjectOwnership;
  technologies: string[];
  contributors: {
    name: string;
    role: string;
    profileUrl?: string;
  }[];
  problem: string;
  solution: string;
  features: string[];
  results?: string[];
  limitations?: string[];
  image?: string;
  imageAlt?: string;
  githubUrl?: string;
  demoUrl?: string;
  documentationUrl?: string;
  publishedAt?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    slug: "ethical-hacking-bot",
    title: "Ethical Hacking Bot",
    summary:
      "An automated penetration-testing suite built with Python and Colorama for reconnaissance, web crawling, and SQLi/XSS vulnerability scanning.",
    category: "Cybersecurity",
    status: "completed",
    ownership: "personal",
    technologies: ["Python", "Colorama", "Reconnaissance", "Web Crawling", "SQLi", "XSS"],
    contributors: [{ name: "Farzana Kader", role: "Developer", profileUrl: "/cv" }],
    problem:
      "Repeating the same reconnaissance and web-assessment steps by hand is slow and error-prone, especially while learning how different vulnerability classes behave in practice.",
    solution:
      "A multi-modular Python command-line suite that walks through reconnaissance, crawling, and vulnerability checks for SQL injection and cross-site scripting, with clear terminal output for each stage.",
    features: [
      "Modular reconnaissance and web-crawling workflow",
      "SQL injection and XSS scanning modules",
      "Readable terminal output built with Colorama",
      "Command-line interface for repeatable scans",
      "Public source code for learning and review",
    ],
    results: [
      "Source code and module documentation are publicly available on GitHub.",
      "Built as a hands-on project for practising authorised security testing.",
    ],
    limitations: [
      "Intended for authorised testing and learning environments only.",
      "Not a replacement for a maintained commercial scanner.",
      "Coverage is focused on the implemented SQLi and XSS checks.",
    ],
    image: "/images/project-ai-security-research.png",
    imageAlt: "Abstract blue geometric security graphic",
    githubUrl: "https://github.com/Farzana-Kader/Ethical-Hacking-Bot",
    publishedAt: "2026-10-06",
    featured: true,
  },
  {
    slug: "emergency-id-card",
    title: "Emergency ID Card – Smart QR Life Saver",
    summary:
      "A secure QR-based emergency response system that generates unique medical IDs so first responders can retrieve vital information quickly.",
    category: "Software Engineering",
    status: "completed",
    ownership: "personal",
    technologies: ["JavaScript", "QR Codes", "HTML/CSS", "Secure ID Design"],
    contributors: [{ name: "Farzana Kader", role: "Developer", profileUrl: "/cv" }],
    problem:
      "In an emergency, first responders may not have fast access to a person's critical medical details, especially when the person cannot communicate.",
    solution:
      "A web-based system that generates a unique QR-linked medical ID. Scanning the code opens the emergency profile so responders can retrieve essential information without needing the person's device unlocked.",
    features: [
      "Unique QR code generated per medical ID",
      "Fast lookup page for first responders",
      "Mobile-friendly interface",
      "Essential medical information fields",
      "Public source code for review and reuse",
    ],
    results: [
      "Source code is publicly available on GitHub.",
      "Designed and built as a practical emergency-response project.",
    ],
    limitations: [
      "Any emergency profile system needs careful access control and privacy review before real-world use.",
      "Not deployed as a live medical service.",
      "Data protection and consent requirements vary by region.",
    ],
    image: "/images/project-software-engineering.png",
    imageAlt: "Abstract blue cube network graphic",
    githubUrl: "https://github.com/Farzana-Kader/QR-based-Emergency-Card",
    publishedAt: "2026-10-06",
    featured: true,
  },
  {
    slug: "synthetic-network-simulator",
    title: "Synthetic Network Security Simulator",
    summary:
      "A concept for a realistic network environment for training and evaluating AI-driven security agents without risk to production systems.",
    category: "Cybersecurity",
    status: "in-progress",
    ownership: "studio",
    technologies: ["Python", "Gymnasium", "Docker", "eBPF", "NetworkX"],
    contributors: [{ name: "Farzana Kader", role: "Founder / Lead Engineer", profileUrl: "/cv" }],
    problem:
      "Training or evaluating network-security automation needs realistic environments, but using production networks is risky and often not permitted.",
    solution:
      "A simulator concept built around reproducible network topologies, synthetic traffic, and attack scenarios, with an observation interface that AI agents could use for training and evaluation.",
    features: [
      "Procedurally generated network topologies",
      "Synthetic benign and malicious traffic",
      "Configurable attack scenarios",
      "Agent-friendly observation interface",
      "Containerised environments for reproducibility",
    ],
    limitations: [
      "Currently a design and prototype direction, not a released product.",
      "Layer 7 application behaviour is not yet modelled in depth.",
      "Validation against real production traffic has not been performed.",
    ],
    image: "/images/project-cybersecurity.png",
    imageAlt: "Glowing blue security shield with circuit lines",
    publishedAt: "2026-11-15",
    featured: true,
  },
  {
    slug: "phishing-classification-agent",
    title: "Phishing Message Classification Agent",
    summary:
      "A prototype AI agent that classifies phishing attempts using synthetic examples, with explainable reasoning and confidence scoring.",
    category: "AI & Agents",
    status: "prototype",
    ownership: "studio",
    technologies: ["TypeScript", "LangChain", "LLM APIs", "React", "Tailwind CSS"],
    contributors: [{ name: "Farzana Kader", role: "Founder / Lead Engineer", profileUrl: "/cv" }],
    problem:
      "Phishing messages are increasingly personalised. Rule-based filters miss novel attacks, and opaque model decisions are hard for security teams to trust.",
    solution:
      "An LLM-based agent prototype that reviews message content, links, and sender context, then returns a classification, a confidence score, and a short explanation that an analyst can check.",
    features: [
      "Message, link, and sender-context analysis",
      "Natural-language reasoning for each verdict",
      "Confidence scoring for analyst triage",
      "Synthetic example generation for testing",
      "Web interface for trying sample messages",
    ],
    limitations: [
      "Prototype accuracy has not been validated on a production email corpus.",
      "Requires an external LLM API; not air-gapped.",
      "Performance on non-English messages is unverified.",
      "Not connected to a live mailbox or SIEM.",
    ],
    image: "/images/project-ai-agent.png",
    imageAlt: "Glowing blue spherical network diagram",
    publishedAt: "2026-11-01",
    featured: true,
  },
  {
    slug: "agent-workflow-visualizer",
    title: "AI Agent Workflow Visualizer",
    summary:
      "An interactive visualisation concept for debugging and understanding multi-agent execution traces and decision paths.",
    category: "Interactive Simulations",
    status: "prototype",
    ownership: "studio",
    technologies: ["React", "D3.js", "TypeScript", "Web Workers", "Vite"],
    contributors: [{ name: "Farzana Kader", role: "Founder / Lead Engineer", profileUrl: "/cv" }],
    problem:
      "Multi-agent execution traces are high-dimensional and non-linear. Reading raw logs makes it hard to see which step caused an outcome.",
    solution:
      "A browser-based visualiser concept that renders an execution trace as an interactive graph with playback, node inspection, and export options for developers and researchers.",
    features: [
      "Temporal graph view with playback controls",
      "Node inspection for prompts, tool calls, and outputs",
      "Counterfactual exploration of alternative tool results",
      "Export to Mermaid, GraphViz, or JSON",
      "Client-side parsing for larger trace files",
    ],
    limitations: [
      "Prototype only; framework adapters are not yet released.",
      "Requires structured trace logs.",
      "Very large traces may need sampling.",
    ],
    image: "/images/project-interactive-simulation.png",
    imageAlt: "Glowing blue wireframe sphere with orbital rings",
    publishedAt: "2026-10-20",
    featured: false,
  },
  {
    slug: "forensics-timeline-simulator",
    title: "Digital Forensics Evidence Timeline",
    summary:
      "An experimental simulator for reconstructing digital forensics timelines from synthetic evidence, designed for training and research.",
    category: "Research & Development",
    status: "experimental",
    ownership: "academic",
    technologies: ["Python", "Streamlit", "Pandas", "NetworkX", "Plotly"],
    contributors: [{ name: "Farzana Kader", role: "Founder / Lead Engineer", profileUrl: "/cv" }],
    problem:
      "Digital forensics training needs realistic case data, but real cases contain sensitive information and cannot be shared freely.",
    solution:
      "A scenario-driven prototype that generates synthetic forensic timelines with file-system, registry, event-log, and memory artifacts, plus an interactive view for exploring the sequence of events.",
    features: [
      "Scenario library mapped to common attack techniques",
      "File system, registry, event log, and memory artifacts",
      "Configurable noise and anti-forensic techniques",
      "Interactive timeline exploration",
      "Ground-truth overlay for training exercises",
    ],
    limitations: [
      "Windows-focused; Linux and macOS artifacts are limited.",
      "Cloud and container forensics are not modelled yet.",
      "Synthetic evidence may not capture every real-world detail.",
    ],
    image: "/images/project-digital-forensics.png",
    imageAlt: "Abstract blue forensic lens and timeline graphic",
    publishedAt: "2026-10-10",
    featured: false,
  },
  {
    slug: "llm-red-teaming-framework",
    title: "LLM Red Teaming Framework",
    summary:
      "An in-progress framework concept for testing LLM applications against prompt injection, jailbreaking, and data-extraction attacks.",
    category: "AI Security Research",
    status: "in-progress",
    ownership: "studio",
    technologies: ["Python", "Pytest", "LLM APIs", "LangChain"],
    contributors: [{ name: "Farzana Kader", role: "Founder / Lead Engineer", profileUrl: "/cv" }],
    problem:
      "LLM applications are often shipped with limited security testing. Generic red-team checklists miss application-specific tools, prompts, and data flows.",
    solution:
      "A configurable framework concept that builds application-specific attack payloads from prompt templates and tool schemas, then runs repeatable campaigns and classifies the findings.",
    features: [
      "Attack surface discovery from prompts and tool schemas",
      "Built-in prompt-injection and data-extraction patterns",
      "Custom attack plugins",
      "Campaign execution with structured reports",
      "Designed for regression testing in CI",
    ],
    limitations: [
      "In-progress; not publicly released.",
      "Focused on hosted LLM APIs; local-model support is partial.",
      "Automated findings still require manual triage.",
    ],
    image: "/images/research-llm-security.png",
    imageAlt: "Abstract blue security research graphic",
    publishedAt: "2026-11-20",
    featured: false,
  },
  {
    slug: "secure-code-review-assistant",
    title: "Secure Code Review Assistant",
    summary:
      "A prototype AI-assisted code review tool that identifies security issues, suggests fixes, and learns from reviewer feedback.",
    category: "Software Engineering",
    status: "prototype",
    ownership: "studio",
    technologies: ["TypeScript", "VS Code Extension API", "Tree-sitter", "LLM APIs"],
    contributors: [{ name: "Farzana Kader", role: "Founder / Lead Engineer", profileUrl: "/cv" }],
    problem:
      "Security code review is time-consuming and needs specialist knowledge. Traditional static analysis produces noise and can miss business-logic flaws.",
    solution:
      "A VS Code extension concept that combines syntax-tree analysis with semantic search to provide context-aware security findings and suggested fixes inside the developer's workflow.",
    features: [
      "Inline security annotations",
      "Context-aware fix suggestions",
      "Semantic search for similar code patterns",
      "Reviewer feedback loop",
      "Custom policy rules",
    ],
    limitations: [
      "Prototype only; no published extension release.",
      "Focused on VS Code.",
      "Learning from feedback requires a minimum review history.",
    ],
    image: "/images/research-ai-agent.png",
    imageAlt: "Abstract blue AI agent research graphic",
    publishedAt: "2026-10-28",
    featured: false,
  },
];

export const categories = [
  "All",
  "AI & Agents",
  "Cybersecurity",
  "Software Engineering",
  "Research & Development",
  "Interactive Simulations",
] as const;

export const statuses: ProjectStatus[] = [
  "completed",
  "in-progress",
  "prototype",
  "experimental",
  "archived",
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.category === category);
}

export function getProjectsByStatus(status: ProjectStatus): Project[] {
  return projects.filter((p) => p.status === status);
}
