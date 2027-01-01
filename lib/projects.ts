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
    title: "PDF Extraction using LLM",
    kind: "Project",
    where: "Live demo",
    desc: "A PDF extraction pipeline that pulls 8 key facts from long, scanned charity reports. It explores several methods, from regex rules to different LLM approaches, and compares their accuracy, cost and latency across 2,000+ reports.",
    color: "#1f5a4c",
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
    desc: "Compares ML approaches to anomaly detection, then uses visualization to connect the flagged anomalies to what actually happened in the business.",
    color: "#7a2e3b",
    href: "https://medium.com/@harkiratkang96/navigating-anomaly-detection-through-the-lens-of-visualization-861650041f5f",
  },
  {
    slug: "holiday-card-maker",
    title: "Personalized Holiday Card Maker",
    kind: "Project",
    where: "Live app",
    desc: "Turns a WhatsApp chat and a few photos into an animated holiday card. Claude picks out the funny and sweet moments, and you choose a template, edit any line and save it as a video or picture to send.",
    color: "#a3402f",
    href: "https://claude.ai/artifact/JrC3y3LJYBKNX5YMgWpcGi",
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
