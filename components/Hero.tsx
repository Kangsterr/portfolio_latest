// Static landing hero: round photo on the left, name and bio on the right (layout modelled on the Marigold Consultant Framer template).
export default function Hero() {
  return (
    <header className="wrap intro" id="top">
      <div className="intro-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/harkirat-lake.jpg" alt="Harkirat Kaur by a lake" width={900} height={900} />
        <span className="intro-chip"><i aria-hidden="true" />Dallas, TX</span>
      </div>

      <div className="intro-text">
        <p className="intro-eyebrow">Full-stack data scientist · JPMorgan Chase</p>
        <h1>Harkirat <span>Kaur</span></h1>
        <p className="intro-lead">I&apos;m a full-stack data scientist at <strong>JPMorgan Chase</strong> within the quant research team, building AI solutions for regulatory models. Prior to this, I spent <strong>5+ years</strong> at <strong>AWS</strong>, working closely with product leaders for AWS services, turning usage data into insights that guided growth strategy and future launches, generating $100M+ in business value.</p>
        <div className="intro-bio">
          <p>I&apos;ve worked across product analytics, machine learning, data engineering and web app development, and lately I&apos;ve been building agentic AI solutions. I&apos;ve always been drawn to new problems, which is how I ended up with such a broad range of data and ML experience.</p>
          <p>Along the way I found what I enjoy most: working closely with business leaders and helping them understand the state of the business, whether that takes an ML model, a deep-dive analysis, a dashboard, or a pipeline that brings in feature-level usage data. I also enjoy making my own team run better. I&apos;ve led several efforts to cut operational overhead, such as handling ad hoc requests, speeding up code review cycles and building notifications that replace manual work.</p>
        </div>
        <div className="intro-cta">
          <a className="btn btn-solid" href="/resume">View resume <span aria-hidden="true">→</span></a>
          <a className="btn btn-ghost" href="#projects">See projects <span aria-hidden="true">→</span></a>
        </div>
        <ul className="intro-social">
          <li><a href="https://www.linkedin.com/in/harkiratkaur/" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 2.9V21H9z"/></svg></a></li>
          <li><a href="https://github.com/Kangsterr" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg></a></li>
          <li><a href="mailto:karhark96@gmail.com" aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4 7.3V17h16V7.3zM5.2 7l6.8 4.2L18.8 7z"/></svg></a></li>
        </ul>
      </div>
    </header>
  );
}
