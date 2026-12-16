// Projects and talks shown in the Projects section (anchor #projects).
export type Project = {
  slug: string;
  title: string;
  kind: "Talk" | "Project" | "Article";
  href?: string; // external link; otherwise /projects/<slug>
  where: string;
  desc: string;
  color: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "pdf-extraction-llm",
    title: "PDF Extraction Using an LLM",
    kind: "Project",
    where: "Personal project",
    desc: "Pulling 8 facts out of long, scanned UK charity reports and proving where each was found: hand-written regex rules (F1 0.764) against Claude reading the whole report in one call (F1 0.897), with a live demo.",
    color: "#2e6b4f",
    href: "https://kangsterr.github.io/PDF_extraction_using_LLM/",
  },
  {
    slug: "beyond-chatbots",
    title: "Beyond Chatbots: Parallelizing Agents for Speed and Scale",
    kind: "Talk",
    where: "AI in Finance Summit, Chicago",
    desc: "When one AI agent is not enough: the limits of a single agent, four multi-agent patterns, and why the agent that builds should not be the one that validates.",
    color: "#2e3a7a",
  },
  {
    slug: "anomaly-detection-visualization",
    title: "Navigating Anomaly Detection Through the Lens of Visualization",
    kind: "Article",
    where: "Medium",
    desc: "How visualizing the data helps find and explain anomalies.",
    color: "#7a2e3b",
    href: "https://medium.com/@harkiratkang96/navigating-anomaly-detection-through-the-lens-of-visualization-861650041f5f",
  },
];

export const SLIDES = [
  "Title",
  "The single-agent model",
  "A single agent in action",
  "Single-agent use cases",
  "Single agent tasks",
  "Limitations of a single agent",
  "What is a multi-agent system?",
  "Benefits of multi-agent systems",
  "Multi-agent use cases",
  "Pattern 1: orchestrator-worker",
  "Orchestrator-worker handoff",
  "Pattern 2: hierarchical",
  "Pattern 3: peer-to-peer",
  "Pattern 4: pipeline / sequential",
  "When the builder validates itself",
  "The validation loop",
  "Mistakes people make",
  "The bottleneck was never intelligence. It was attention.",
];
