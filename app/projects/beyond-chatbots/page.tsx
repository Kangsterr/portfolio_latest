import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { SLIDES } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Beyond Chatbots: Parallelizing Agents for Speed and Scale · Harkirat Kaur",
  description: "My talk at the AI in Finance Summit in Chicago on multi-agent systems: single-agent limits, four coordination patterns and validation loops.",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="wrap project-page">
        <a className="crumb" href="/#projects">← Projects</a>
        <p className="label">Talk · AI in Finance Summit, Chicago</p>
        <h1>Beyond Chatbots: Parallelizing Agents for Speed and Scale</h1>
        <p className="note-summary">
          A single AI agent works well until the task outgrows it: too many tools to choose from, too much context to hold, and too
          many specialties for one generalist. This talk walks through how multi-agent systems split that work, the four common ways
          to coordinate them, and why the agent that builds something should never be the one that checks it.
        </p>
        <div className="project-points">
          <div><b>4 patterns</b><span>Orchestrator-worker, hierarchical, peer-to-peer and pipeline, with when to use each</span></div>
          <div><b>Validation loop</b><span>A separate agent checks the output against the original goal, not the builder&apos;s work</span></div>
          <div><b>Common mistakes</b><span>Unclear ownership, no failure plan, and building many agents where one or two would do</span></div>
        </div>
        <a className="repo-link" href="/files/beyond-chatbots-multi-agent-slides.pdf" download>Download slides (PDF) ↓</a>
        <div className="slides">
          {SLIDES.map((t, i) => (
            <figure key={i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/projects/beyond-chatbots/slide-${pad(i + 1)}.webp`} alt={`Slide ${i + 1}: ${t}`} loading={i < 2 ? "eager" : "lazy"} width={1600} height={900} />
            </figure>
          ))}
        </div>
      </main>
    </>
  );
}
