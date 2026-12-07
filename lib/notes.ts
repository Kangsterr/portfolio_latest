// Interview notes: markdown files in content/<collection> with a small front matter block.
import fs from "node:fs";
import path from "node:path";

export type Note = {
  slug: string;
  title: string;
  group: string;
  order: number;
  summary: string;
  body: string;
};

export type Collection = {
  id: "ml" | "dl" | "stats" | "ab";
  name: string; // "Machine learning"
  short: string; // "ML material"
  intro: string;
  groups: string[];
};

export const COLLECTIONS: Record<Collection["id"], Collection> = {
  ml: {
    id: "ml",
    name: "Machine learning",
    short: "ML material",
    intro: "The material I keep for data science interviews: how each model works, its assumptions, the knobs that matter, and the answers I'd give out loud.",
    groups: ["Foundations", "Regression", "Classification", "Trees and ensembles", "Unsupervised", "Evaluation", "Time series", "Practice"],
  },
  dl: {
    id: "dl",
    name: "Deep learning",
    short: "DL material",
    intro: "From a single neuron to LSTMs and autoencoders: how networks learn, what goes wrong in training, the optimizers that fix it, and the architectures for images and sequences.",
    groups: ["Neural network basics", "Training problems", "Optimizers", "Computer vision", "Sequence models"],
  },
  stats: {
    id: "stats",
    name: "Statistics",
    short: "Stats material",
    intro: "The statistics that comes up again and again: probability, distributions, hypothesis tests and when to use each one, regression assumptions, sampling and time series.",
    groups: ["Foundations", "Probability", "Distributions", "Hypothesis testing", "Regression", "Experiments and sampling", "Time series"],
  },
  ab: {
    id: "ab",
    name: "A/B testing",
    short: "A/B material",
    intro: "How to design, size, run and read an online experiment, and how to talk through one in a product interview: metrics, hypotheses, power, randomization and the things that quietly break a test.",
    groups: ["Framework", "Metrics", "Experiment design", "Threats", "Practice"],
  },
};

function parse(slug: string, raw: string, fallbackGroup: string): Note {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`Missing front matter in ${slug}.md`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return {
    slug,
    title: meta.title ?? slug,
    group: meta.group ?? fallbackGroup,
    order: Number(meta.order ?? 99),
    summary: meta.summary ?? "",
    body: m[2],
  };
}

export function getNotes(id: Collection["id"]): Note[] {
  const { groups } = COLLECTIONS[id];
  const dir = path.join(process.cwd(), "content", id);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, ""), fs.readFileSync(path.join(dir, f), "utf8"), groups[groups.length - 1]))
    .sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.order - b.order);
}

export function getNote(id: Collection["id"], slug: string): Note | undefined {
  return getNotes(id).find((n) => n.slug === slug);
}

export function groupedNotes(id: Collection["id"]) {
  const notes = getNotes(id);
  return COLLECTIONS[id].groups
    .map((g) => ({ group: g, notes: notes.filter((n) => n.group === g) }))
    .filter((g) => g.notes.length);
}
