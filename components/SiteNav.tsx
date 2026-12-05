export default function SiteNav() {
  return (
    <nav>
      <div className="wrap">
        <a className="brand" href="/">Harkirat Kaur</a>
        <ul>
          <li><a href="/#career">Career</a></li>
          <li><a href="/#explore">Projects</a></li>
          <li><a href="/#prep">Interview prep</a></li>
          <li><a href="/notes/ml">ML notes</a></li>
          <li><a href="/notes/dl">DL notes</a></li>
        </ul>
        <a className="pill" href="/#explore">Resume</a>
      </div>
    </nav>
  );
}
