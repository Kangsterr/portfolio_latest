import Hero from "@/components/Hero";
import CareerChart from "@/components/CareerChart";
import InterviewPrep from "@/components/InterviewPrep";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <nav>
        <div className="wrap">
          <a className="brand" href="#top">Harkirat Kaur</a>
          <ul>
            <li><a href="#career">Career</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="/resume">Resume</a></li>
            <li><a href="#prep">Data science foundations</a></li>
          </ul>
          <a className="pill" href="/files/harkirat-kaur-resume.pdf" download>Resume PDF ↓</a>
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

      <footer>
        <div className="wrap">
          <span className="hand">Let&apos;s find the signal together.</span>
          <span><a href="https://www.linkedin.com/in/harkiratkaur/">LinkedIn</a> · karhark96@gmail.com · Dallas, TX</span>
        </div>
      </footer>
    </>
  );
}
