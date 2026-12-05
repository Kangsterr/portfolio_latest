// Machine learning notes: markdown files in content/ml with a small front matter block.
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

export const GROUPS = [
  "Foundations",
  "Regression",
  "Classification",
  "Trees and ensembles",
  "Unsupervised",
  "Evaluation",
  "Time series",
  "Practice",
];

const DIR = path.join(process.cwd(), "content", "ml");

function parse(slug: string, raw: string): Note {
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
    group: meta.group ?? "Practice",
    order: Number(meta.order ?? 99),
    summary: meta.summary ?? "",
    body: m[2],
  };
}

export function getNotes(): Note[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, ""), fs.readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.order - b.order);
}

export function getNote(slug: string): Note | undefined {
  return getNotes().find((n) => n.slug === slug);
}

export function groupedNotes() {
  const notes = getNotes();
  return GROUPS.map((g) => ({ group: g, notes: notes.filter((n) => n.group === g) })).filter((g) => g.notes.length);
}
