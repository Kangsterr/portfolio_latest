import SiteNav from "@/components/SiteNav";
import { COLLECTIONS, groupedNotes, getNotes, type Collection } from "@/lib/notes";

export default function NotesIndex({ id }: { id: Collection["id"] }) {
  const c = COLLECTIONS[id];
  const groups = groupedNotes(id);
  const count = getNotes(id).length;
  const other = COLLECTIONS[id === "ml" ? "dl" : "ml"];
  return (
    <>
      <SiteNav />
      <main className="wrap notes-index">
        <a className="crumb" href="/#prep">← Interview prep</a>
        <header className="notes-hero">
          <p className="label">Interview prep · {count} topics</p>
          <h1>{c.name} material.</h1>
          <p className="note">{c.intro}</p>
        </header>
        {groups.map((g) => (
          <section key={g.group} className="notes-group">
            <h2>{g.group}</h2>
            <div className="notes-grid">
              {g.notes.map((n) => (
                <a key={n.slug} className="note-card" href={`/notes/${id}/${n.slug}`}>
                  <h3>{n.title}</h3>
                  <p>{n.summary}</p>
                  <span>Read →</span>
                </a>
              ))}
            </div>
          </section>
        ))}
        <a className="notes-other" href={`/notes/${other.id}`}>
          <small>Also in interview prep</small>
          {other.name} material →
        </a>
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
