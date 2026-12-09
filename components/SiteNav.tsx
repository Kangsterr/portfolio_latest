export default function SiteNav() {
  return (
    <nav>
      <div className="wrap">
        <a className="brand" href="/">Harkirat Kaur</a>
        <ul>
          <li><a href="/#career">Career</a></li>
          <li><a href="/#projects">Projects</a></li>
            <li><a href="/resume">Resume</a></li>
          <li><a href="/#prep">Data science foundations</a></li>
        </ul>
        <a className="pill" href="/files/harkirat-kaur-resume.pdf" download>Resume PDF ↓</a>
      </div>
    </nav>
  );
}
