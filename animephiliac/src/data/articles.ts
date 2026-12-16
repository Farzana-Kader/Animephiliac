export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  body: string[];
}

export const articles: Article[] = [
  {
    slug: "the-riemann-hypothesis",
    title: "The Riemann Hypothesis: The Mystery Hidden in Prime Numbers",
    excerpt:
      "An interactive journey from Euclid's primes to the critical line: what the Riemann Hypothesis really says, why it held mathematics captive for 167 years, and what changed in 2026.",
    publishedAt: "2026-12-16",
    readTime: "32 min",
    tags: ["Mathematics", "Number Theory", "Interactive"],
    image: "/images/articles/riemann-hypothesis/prime-galaxy.webp",
    imageAlt: "Conceptual illustration of prime numbers spiralling around the critical line Re(s) = 1/2",
    body: [
      "The Riemann Hypothesis is one of the simplest statements in mathematics and one of the hardest to prove. This interactive deep dive explains where it came from, what it claims about the primes, and what changed in November 2026.",
      "## An interactive deep dive. Open the full article to explore the animated sieve, the critical strip, the music of the primes, and the 2026 formal-proof update.",
    ],
  },
  {
    slug: "building-reliable-ai-agents",
    title: "Building Reliable AI Agents: An Engineering Checklist",
    excerpt:
      "A practical checklist for moving agent work beyond demos — evaluation, observability, failure handling, and cost control.",
    publishedAt: "2026-11-10",
    readTime: "12 min",
    tags: ["AI Agents", "Engineering", "Reliability"],
    image: "/images/article-ai-agents.png",
    imageAlt: "Abstract blue AI agent network illustration",
    body: [
      "Agents look magical in demos and disappoint in production. The gap is rarely about the model. It is about everything around the model: evaluation, observability, failure handling, and cost control.",
      "## Start with an evaluation harness, not a prototype. Before writing agent logic, define what success looks like and build the harness that measures it. A harness you can run in one command is worth more than a clever prompt.",
      "## Treat tool calls as untrusted. Every tool output is an input from the outside world. Validate it, sandbox it, and never let a tool result silently expand the agent's authority.",
      "## Bound everything. Bound retries, bound tokens, bound wall-clock time, and bound the number of tool calls. An agent that fails fast is infinitely better than one that fails expensively.",
      "## Observe the trajectory, not just the outcome. Log the full sequence of reasoning, tool calls, and intermediate state. When something goes wrong, the trajectory is the only debugger you have.",
      "## Ship with a kill switch. Always have a way to disable the agent without a deploy. The fastest incident response is turning it off.",
    ],
  },
  {
    slug: "synthetic-data-for-security-ml",
    title: "Synthetic Data for Security ML: Beyond Simple Generation",
    excerpt:
      "Why naive synthetic data fails for security applications, and how generators can try to capture the causal structure of real attacks.",
    publishedAt: "2026-09-22",
    readTime: "15 min",
    tags: ["Synthetic Data", "Security ML", "Methodology"],
    image: "/images/article-synthetic-data.png",
    imageAlt: "Abstract blue synthetic data illustration",
    body: [
      "Synthetic data sounds like a free lunch: generate as much as you want, label it perfectly, and never touch sensitive records. In security ML, the lunch is rarely free.",
      "## Naive generators learn the wrong distribution. If you fit a model to benign traffic and sample from it, you get more benign traffic. Attack structure is rare, causal, and adversarial — it does not emerge from a marginal distribution.",
      "## Model the attack process, not just the payload. Derive generators from attack techniques and their preconditions: what an attacker needs, what they do, and what artifacts they leave behind.",
      "## Validate privacy formally. Nearest-neighbour distance and membership inference tests catch generators that memorise. Statistical similarity is not enough.",
      "## Keep a real, held-out test set. Synthetic data can improve training, but only real data tells you whether you have overfit to your generator.",
    ],
  },
  {
    slug: "red-teaming-llm-applications",
    title: "Red Teaming LLM Applications: A Practical Framework",
    excerpt:
      "Moving beyond generic prompt-injection tests to application-specific vulnerability discovery with repeatable campaigns.",
    publishedAt: "2026-10-15",
    readTime: "18 min",
    tags: ["Red Teaming", "LLM Security", "Framework"],
    image: "/images/article-red-teaming.png",
    imageAlt: "Abstract blue red-teaming illustration",
    body: [
      "Generic red-team checklists produce generic findings. The vulnerabilities that matter are specific to your application: its prompt, its tools, its data, and its users.",
      "## Map the attack surface first. Enumerate every place untrusted input enters: user messages, retrieved documents, tool outputs, and even model-generated content that is fed back into the system.",
      "## Generate attacks from the system's own design. Read the prompt templates and tool schemas, then construct attacks that target exactly those capabilities. An application-specific attack corpus beats a generic one every time.",
      "## Automate campaigns, triage manually. Automation finds candidates at scale; humans decide which candidates are real. Budget for triage — it is the bottleneck.",
      "## Rate severity by impact, not by cleverness. A boring prompt injection that leaks a secret outranks an exotic jailbreak that only produces rude text.",
      "## Re-test after every change. A fix that is not covered by a regression test is a fix that will regress.",
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
