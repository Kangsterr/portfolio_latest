import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import SiteNav from "@/components/SiteNav";
import { getNote, getNotes, groupedNotes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  return note ? { title: `${note.title} · ML notes · Harkirat Kaur`, description: note.summary } : {};
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();
  const all = getNotes();
  const i = all.findIndex((n) => n.slug === slug);
  const prev = all[i - 1];
  const next = all[i + 1];

  return (
    <>
      <SiteNav />
      <main className="wrap note-layout">
        <aside className="note-side" aria-label="All topics">
          <a className="crumb" href="/notes/ml">← All ML notes</a>
          {groupedNotes().map((g) => (
            <div key={g.group}>
              <p className="label">{g.group}</p>
              <ul>
                {g.notes.map((n) => (
                  <li key={n.slug}>
                    <a href={`/notes/ml/${n.slug}`} aria-current={n.slug === slug ? "page" : undefined}>{n.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <article className="note-page">
          <a className="crumb crumb-phone" href="/notes/ml">← All ML notes</a>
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
            {prev ? <a href={`/notes/ml/${prev.slug}`}><small>Previous</small>{prev.title}</a> : <span />}
            {next ? <a className="nx" href={`/notes/ml/${next.slug}`}><small>Next</small>{next.title}</a> : <span />}
          </div>
        </article>
      </main>
    </>
  );
}
