import Hero from "@/components/Hero";
import CareerChart from "@/components/CareerChart";
import InterviewPrep from "@/components/InterviewPrep";
import Projects from "@/components/Projects";

const teasers = [
  { label: "Projects", title: "Projects and talks.", body: "My AI in Finance Summit talk on multi-agent systems, with the full slides, and writing on anomaly detection.", go: "View projects →", href: "#projects" },
  { label: "Data science foundations", title: "What I wish I'd had.", body: "Material on machine learning (25 topics), deep learning (26), statistics (22) and A/B testing (13), plus a Python cheatsheet and 29 practice problems with solutions.", go: "Start studying →", href: "#prep" },
  { label: "Resume", title: "The one-page version.", body: "Quant research at JPMorgan Chase, analytics and data science at AWS, and an M.S. in Business Analytics from UT Dallas.", go: "Read resume →" },
];

export default function Home() {
  return (
    <>
      <nav>
        <div className="wrap">
          <a className="brand" href="#top">Harkirat Kaur</a>
          <ul>
            <li><a href="#career">Career</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#prep">Data science foundations</a></li>
          </ul>
          <a className="pill" href="#explore">Resume</a>
        </div>
      </nav>

      <Hero />

      <section id="career">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">Career</p>
              <h2>Career progression.</h2>
            </div>
          </div>
          <CareerChart />
        </div>
      </section>

      <Projects />

      <InterviewPrep />

      <section id="explore">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">Explore</p>
              <h2>Notebooks, material and the paper trail.</h2>
            </div>
            <span className="ph">pages coming next</span>
          </div>
          <div className="teasers">
            {teasers.map((t) => (
              <a className="teaser" href={"href" in t ? t.href : "#explore"} key={t.label}>
                <p className="label" style={{ margin: 0 }}>{t.label}</p>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <span className="go">{t.go}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span className="hand">Let&apos;s find the signal together.</span>
          <span><a href="https://www.linkedin.com/in/harkiratkaur/">LinkedIn</a> · karhark96@gmail.com · Dallas, TX</span>
        </div>
      </footer>
    </>
  );
}
