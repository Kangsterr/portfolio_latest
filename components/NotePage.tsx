import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SiteNav from "@/components/SiteNav";
import { COLLECTIONS, getNote, getNotes, groupedNotes, type Collection } from "@/lib/notes";

export default function NotePage({ id, slug }: { id: Collection["id"]; slug: string }) {
  const c = COLLECTIONS[id];
  const note = getNote(id, slug);
  if (!note) notFound();
  const all = getNotes(id);
  const i = all.findIndex((n) => n.slug === slug);
  const prev = all[i - 1];
  const next = all[i + 1];
  const back = <>← All {c.short}</>;

  return (
    <>
      <SiteNav />
      <main className="wrap note-layout">
        <aside className="note-side" aria-label="All topics">
          <a className="crumb" href={`/notes/${id}`}>{back}</a>
          {groupedNotes(id).map((g) => (
            <div key={g.group}>
              <p className="label">{g.group}</p>
              <ul>
                {g.notes.map((n) => (
                  <li key={n.slug}>
                    <a href={`/notes/${id}/${n.slug}`} aria-current={n.slug === slug ? "page" : undefined}>{n.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <article className="note-page">
          <a className="crumb crumb-phone" href={`/notes/${id}`}>{back}</a>
          <p className="label">{note.group}</p>
          <h1>{note.title}</h1>
          <p className="note-summary">{note.summary}</p>
          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                // eslint-disable-next-line @next/next/no-img-element
                img: ({ src, alt }) => <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />,
                table: ({ children }) => <div className="table-scroll"><table>{children}</table></div>,
              }}
            >
              {note.body}
            </ReactMarkdown>
          </div>
          <div className="note-pager">
            {prev ? <a href={`/notes/${id}/${prev.slug}`}><small>Previous</small>{prev.title}</a> : <span />}
            {next ? <a className="nx" href={`/notes/${id}/${next.slug}`}><small>Next</small>{next.title}</a> : <span />}
          </div>
        </article>
      </main>
    </>
  );
}
