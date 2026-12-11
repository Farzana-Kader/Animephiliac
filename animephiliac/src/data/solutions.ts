export type SolutionAvailability = "available" | "emerging" | "research";

export interface Solution {
  slug: string;
  title: string;
  summary: string;
  description: string;
  problem: string;
  deliverables: string[];
  process: string[];
  scopeBoundaries: string[];
  availabilityStatus: SolutionAvailability;
  image?: string;
  imageAlt?: string;
  relatedProjects: string[];
}

export const solutions: Solution[] = [
  {
    slug: "ai-agent-development",
    title: "AI Agent Development",
    summary: "End-to-end development of autonomous AI agents for complex tasks, from architecture design to production deployment.",
    description: "We design, build, and deploy AI agents that can reason, plan, and act in complex environments. Our approach combines modern LLM capabilities with robust engineering practices, rigorous evaluation, and security hardening.",
    problem: "Most organizations struggle to move beyond prototypes. Agents that work in demos fail in production due to unreliable tool use, unbounded costs, missing evaluation, and security gaps. Teams need engineering discipline applied to a fast-moving field.",
    deliverables: [
      "Custom agent architectures (ReAct, Plan-and-Execute, multi-agent)",
      "Tool integration & function calling frameworks",
      "Memory systems (short-term, long-term, episodic)",
      "Evaluation pipelines & benchmarks",
      "Production deployment with monitoring & guardrails",
      "Security hardening & red teaming",
    ],
    process: [
      "Discovery: map the task, constraints, and success criteria",
      "Architecture: choose the right agent pattern and model mix",
      "Prototype: build a thin vertical slice with real data",
      "Evaluate: define metrics, build an eval harness, iterate",
      "Harden: add guardrails, rate limits, and observability",
      "Deploy: ship with monitoring, rollback, and documentation",
    ],
    scopeBoundaries: [
      "We do not deploy agents with autonomous access to production systems without human-in-the-loop controls.",
      "Model costs and latency depend on the provider you choose; we help estimate but do not guarantee costs.",
      "We require test data or access to representative data for meaningful evaluation.",
    ],
    availabilityStatus: "available",
    image: "/images/project-ai-agent.png",
    imageAlt: "Glowing blue spherical network diagram",
    relatedProjects: ["agent-workflow-visualizer", "phishing-classification-agent", "llm-red-teaming-framework"],
  },
  {
    slug: "cybersecurity-automation",
    title: "Cybersecurity Automation",
    summary: "AI-powered security tools for threat detection, vulnerability assessment, and automated incident response.",
    description: "We apply machine learning and AI agents to automate security operations, from continuous monitoring to automated penetration testing and incident response, always within authorization boundaries.",
    problem: "Security teams are overwhelmed by alert volume and repetitive triage. Rule-based automation is brittle, and off-the-shelf ML tools lack context for your environment. The result is alert fatigue and slow response.",
    deliverables: [
      "Network anomaly detection systems",
      "Automated vulnerability scanning & prioritization",
      "AI-assisted incident response playbooks",
      "Phishing detection & email security",
      "Security testing with AI agents (red teaming)",
      "Compliance automation & reporting",
    ],
    process: [
      "Threat model and scope definition with written authorization",
      "Data inventory and synthetic data strategy",
      "Detection engineering and baseline establishment",
      "Agent/tooling build with safe execution sandboxing",
      "Validation against known-good and adversarial samples",
      "Operational handover with runbooks",
    ],
    scopeBoundaries: [
      "All security testing requires written authorization for the target systems.",
      "We do not test production systems without an agreed, isolated window and safeguards.",
      "We do not collect or retain real customer data beyond the agreed engagement scope.",
    ],
    availabilityStatus: "available",
    image: "/images/project-cybersecurity.png",
    imageAlt: "Glowing blue security shield with circuit lines",
    relatedProjects: ["synthetic-network-simulator", "forensics-timeline-simulator", "phishing-classification-agent"],
  },
  {
    slug: "ai-security-research",
    title: "AI Security Research & Evaluation",
    summary: "Rigorous evaluation of AI system security, including adversarial robustness, prompt injection, and alignment testing.",
    description: "We conduct comprehensive security assessments of AI systems, identifying vulnerabilities before attackers do. Our evaluations combine automated testing with expert analysis and responsible disclosure.",
    problem: "AI systems are deployed with minimal security testing. Generic red-teaming misses application-specific risks, while manual review does not scale. Organizations need structured, repeatable evaluation.",
    deliverables: [
      "Adversarial robustness benchmarking",
      "Prompt injection & jailbreak testing",
      "Data extraction & privacy evaluation",
      "Model inversion & membership inference",
      "Supply chain & deployment security review",
      "Custom threat modeling for AI systems",
    ],
    process: [
      "Define assets, trust boundaries, and threat model",
      "Build an application-specific attack corpus",
      "Run automated campaigns with manual triage",
      "Classify and rate findings by severity",
      "Produce a report with reproduction steps and fixes",
      "Support remediation and re-testing",
    ],
    scopeBoundaries: [
      "Testing is limited to systems you own or are authorized to test.",
      "We follow coordinated disclosure and will not publish exploitable details without agreement.",
      "Findings reflect the tested configuration; changes may introduce new risks.",
    ],
    availabilityStatus: "available",
    image: "/images/project-ai-security-research.png",
    imageAlt: "Abstract blue geometric security graphic",
    relatedProjects: ["llm-red-teaming-framework"],
  },
  {
    slug: "intelligent-software-engineering",
    title: "Intelligent Software Engineering",
    summary: "AI-augmented development tools for secure code review, automated testing, and developer productivity.",
    description: "We build tools that integrate AI into the software development lifecycle, focusing on security, quality, and developer experience without sacrificing maintainability.",
    problem: "AI coding assistants accelerate output but can introduce insecure patterns at scale. Teams need context-aware review, testing, and guardrails that fit their existing workflow.",
    deliverables: [
      "AI-powered secure code review assistants",
      "Automated test generation & maintenance",
      "Legacy code modernization & refactoring",
      "Architecture analysis & technical debt identification",
      "Developer productivity analytics",
      "Custom IDE integrations & workflows",
    ],
    process: [
      "Baseline the current workflow and pain points",
      "Identify high-leverage, low-risk integration points",
      "Build with team feedback loops from day one",
      "Measure quality, security, and velocity impact",
      "Roll out incrementally with documentation",
      "Iterate based on measured outcomes",
    ],
    scopeBoundaries: [
      "This is an emerging capability; some deliverables are research-stage.",
      "We integrate with your existing toolchain rather than replacing it.",
      "Productivity gains are measured per team and not guaranteed.",
    ],
    availabilityStatus: "emerging",
    image: "/images/project-software-engineering.png",
    imageAlt: "Abstract blue cube network graphic",
    relatedProjects: ["secure-code-review-assistant", "agent-workflow-visualizer"],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}