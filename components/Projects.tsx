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
                <a href={`/projects/${p.slug}`}>
                  <span className="ds-top">
                    <span className="ds-ic" style={{ background: p.color }} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M12 16v4M8 20h8" />
                      </svg>
                    </span>
                    <b>{p.title}</b>
                    <small>{p.kind}</small>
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
