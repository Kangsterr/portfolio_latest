import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { groupedNotes, getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Machine learning notes · Harkirat Kaur",
  description: "My interview notes on core machine learning concepts, from linear regression to putting a model in production.",
};

export default function NotesIndex() {
  const groups = groupedNotes();
  const count = getNotes().length;
  return (
    <>
      <SiteNav />
      <main className="wrap notes-index">
        <a className="crumb" href="/#prep">← Interview prep</a>
        <header className="notes-hero">
          <p className="label">Interview prep · {count} topics</p>
          <h1>Machine learning notes.</h1>
          <p className="note">The notes I keep for data science interviews: how each model works, its assumptions, the knobs that matter, and the answers I&apos;d give out loud.</p>
        </header>
        {groups.map((g) => (
          <section key={g.group} className="notes-group">
            <h2>{g.group}</h2>
            <div className="notes-grid">
              {g.notes.map((n) => (
                <a key={n.slug} className="note-card" href={`/notes/ml/${n.slug}`}>
                  <h3>{n.title}</h3>
                  <p>{n.summary}</p>
                  <span>Read →</span>
                </a>
              ))}
            </div>
          </section>
        ))}
      </main>
      <footer>
        <div className="wrap">
          <span className="hand">Let&apos;s find the signal together.</span>
          <span><a href="https://www.linkedin.com/in/harkiratkaur/">LinkedIn</a> · karhark96@gmail.com · Dallas, TX</span>
        </div>
      </footer>
    </>
  );
}
