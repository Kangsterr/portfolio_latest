import { PROJECTS } from "@/lib/projects";

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="label">Projects</p>
            <h2>Projects and talks.</h2>
          </div>
        </div>
        <div className="ds-list">
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.slug}>
                <a href={p.href ?? `/projects/${p.slug}`} {...(p.href ? { target: "_blank", rel: "noopener" } : {})}>
                  <span className="ds-top">
                    <span className="ds-ic" style={{ background: p.color }} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {p.kind === "Article"
                          ? <><path d="M6 3h9l3 3v15H6z" /><path d="M9 10h6M9 14h6M9 18h4" /></>
                          : p.kind === "Project"
                          ? <><path d="M13 3H6v18h6" /><path d="M13 3l5 5v3M13 3v5h5" /><circle cx="16" cy="16" r="3" /><path d="M18.2 18.2L21 21" /></>
                          : <><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M12 16v4M8 20h8" /></>}
                      </svg>
                    </span>
                    <b>{p.title}</b>
                    <small>{p.kind}{p.href ? " ↗" : ""}</small>
                  </span>
                  <span className="ds-desc">{p.where}. {p.desc}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
