"use client";
// Data science foundations section (anchor #prep). Notebooks come from github.com/Kangsterr/Data-science-Interview-prep;
// material pages live at /notes/ml, /notes/dl and /notes/stats.
import { useState } from "react";

type Kind = "Notebook" | "Material";
const ITEMS: { title: string; desc: string; kind: Kind; href: string; color: string; icon: React.ReactNode }[] = [
  {
    title: "Machine learning",
    desc: "25 topics, from linear regression and tree ensembles to evaluation metrics and putting a model in production.",
    kind: "Material",
    href: "/notes/ml",
    color: "#5b3d1a",
    icon: <path d="M5 17l4-5 3 3 5-7" />,
  },
  {
    title: "Deep learning",
    desc: "26 topics, from backpropagation and optimizers to CNNs, LSTMs and autoencoders.",
    kind: "Material",
    href: "/notes/dl",
    color: "#1f3f8a",
    icon: <><circle cx="6" cy="7" r="1.6" /><circle cx="6" cy="17" r="1.6" /><circle cx="18" cy="12" r="1.6" /><path d="M7.5 7.6l9 3.8M7.5 16.4l9-3.8" /></>,
  },
  {
    title: "Statistics",
    desc: "22 topics, from probability and distributions to hypothesis tests, regression assumptions and time series.",
    kind: "Material",
    href: "/notes/stats",
    color: "#7a2e3b",
    icon: <><path d="M3 19h18" /><path d="M4 18c3 0 4-11 8-11s5 11 8 11" /></>,
  },
  {
    title: "A/B testing",
    desc: "13 topics on running experiments: metrics, hypotheses, sample size, randomization, threats to validity and practice cases.",
    kind: "Material",
    href: "/notes/ab",
    color: "#2f5d50",
    icon: <><rect x="3" y="5" width="7.5" height="14" rx="1.5" /><rect x="13.5" y="5" width="7.5" height="14" rx="1.5" /><path d="M5.5 15l1.5-6 1.5 6M6 13h2M16 9h1.8a1.5 1.5 0 010 3H16zm0 3h2.2a1.5 1.5 0 010 3H16z" /></>,
  },
  {
    title: "Python cheatsheet",
    desc: "Quick-reference patterns with runnable examples, for the night before an interview.",
    kind: "Notebook",
    href: "https://github.com/Kangsterr/Data-science-Interview-prep/blob/main/Python_cheatsheet_cleaned.ipynb",
    color: "#1d2026",
    icon: <><path d="M8 8l-4 4 4 4M16 8l4 4-4 4" /></>,
  },
  {
    title: "Practice problems",
    desc: "24 graded problems plus 5 mock interview questions, each with a worked solution.",
    kind: "Notebook",
    href: "https://github.com/Kangsterr/Data-science-Interview-prep/blob/main/Python_practice.ipynb",
    color: "#2f4a35",
    icon: <><path d="M5 12l4 4 10-10" /></>,
  },
];
const FILTERS = ["All", "Material", "Notebook"] as const;
const LABEL: Record<(typeof FILTERS)[number], string> = { All: "All", Material: "Material", Notebook: "Notebooks" };

export default function InterviewPrep() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const shown = ITEMS.filter((i) => f === "All" || i.kind === f);
  return (
    <section id="prep">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="label">Data science foundations</p>
            <h2>Material and practice for data science interviews.</h2>
            <p className="section-intro">Years of my own data science interview prep, curated into one place: math, statistics, ML and experimentation, with notebooks to practice on.</p>
          </div>
          <a className="repo-link" href="https://github.com/Kangsterr/Data-science-Interview-prep">View repo on GitHub →</a>
        </div>
        <div className="ds-list">
          <div className="ds-filters" role="group" aria-label="Filter">
            {FILTERS.map((x) => (
              <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)}>{LABEL[x]}</button>
            ))}
          </div>
          <ul>
            {shown.map((i) => (
              <li key={i.title}>
                <a href={i.href}>
                  <span className="ds-top">
                    <span className="ds-ic" style={{ background: i.color }} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{i.icon}</svg>
                    </span>
                    <b>{i.title}</b>
                    <small>{i.kind}</small>
                  </span>
                  <span className="ds-desc">{i.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
