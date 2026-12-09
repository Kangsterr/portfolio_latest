import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { EDUCATION, JOBS, SKILLS, SUMMARY } from "@/lib/resume";

export const metadata: Metadata = {
  title: "Resume · Harkirat Kaur",
  description: "Data scientist with 6+ years in product analytics and machine learning at JPMorgan Chase and AWS.",
};

// **bold** in bullet text becomes <b>
// [label](url) becomes a link
function Bold({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*)/).map((p, i) => (p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b> : p))}</>;
}
function Rich({ text }: { text: string }) {
  return <>{text.split(/(\[[^\]]+\]\([^)]+\))/).map((p, i) => {
    const m = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <a key={i} href={m[2]} target="_blank" rel="noopener"><Bold text={m[1]} /></a> : <Bold key={i} text={p} />;
  })}</>;
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main className="wrap resume-page">
        <div className="resume-head">
          <div>
            <p className="label">Resume</p>
            <h1>Harkirat Kaur</h1>
            <p className="resume-contact">
              <a href="tel:+14693802642">(469) 380-2642</a> · <a href="mailto:karhark96@gmail.com">karhark96@gmail.com</a> · <a href="https://www.linkedin.com/in/harkiratkaur/">LinkedIn</a> · Dallas, TX
            </p>
          </div>
          <a className="repo-link" href="/files/harkirat-kaur-resume.pdf" download>Download PDF ↓</a>
        </div>
        <p className="resume-summary">{SUMMARY}</p>

        <h2 className="resume-h">Experience</h2>
        {JOBS.map((j) => (
          <section className="resume-job" key={j.company}>
            <div className="resume-co">
              <span className="dot" style={{ background: j.color }} aria-hidden="true" />
              <h3>{j.company}</h3>
              <small>{j.place}</small>
            </div>
            {j.roles.map((r) => (
              <div className="resume-role" key={r.title}>
                <div className="resume-role-top"><b>{r.title}</b><small>{r.dates}</small></div>
                <ul>{r.bullets.map((b, i) => <li key={i}><Rich text={b} /></li>)}</ul>
              </div>
            ))}
          </section>
        ))}

        <h2 className="resume-h">Education</h2>
        <section className="resume-job">
          {EDUCATION.map((e) => (
            <div className="resume-role" key={e.school}>
              <div className="resume-role-top"><b>{e.school}</b><small>{e.dates}</small></div>
              <p className="resume-deg">{e.degree}</p>
            </div>
          ))}
        </section>

        <h2 className="resume-h">Skills</h2>
        <section className="resume-job">
          {SKILLS.map((s) => (
            <div className="resume-skills" key={s.label}>
              <p className="label">{s.label}</p>
              <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </section>
      </main>
    </>
  );
}
