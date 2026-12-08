import AnomalyChart from "./AnomalyChart";

export default function Hero() {
  return (
    <header className="wrap" id="top">
      <div className="desk lb play play-a">
        <div className="center">
          <h1>Harkirat Kaur</h1>
          <p className="tagline">Full-stack data scientist with 6+ years of product analytics, machine learning and engineering experience, specializing in end-to-end pipelines, A/B experimentation and impact analysis. Strong track record of partnering with product and engineering teams to launch data-driven features and streamline operations. Generated over $100M in total business value through revenue growth and cost optimization.</p>
          <p className="sub">quant research · machine learning · product analytics</p>
        </div>

        <div className="obj badge jpm" aria-label="JPMorgan Chase badge" style={{ ["--i" as string]: 0 }}>
          <div className="lanyard" /><div className="clip" />
          <div className="badge-card">
            <div className="co">JPMorganChase</div>
            <div className="avatar">HK</div>
            <div className="nm">Harkirat Kaur</div>
            <div className="rl">Quant Research · VP</div>
          </div>
        </div>

        <div className="obj badge aws" aria-label="AWS badge" style={{ ["--i" as string]: 1 }}>
          <div className="lanyard" /><div className="clip" />
          <div className="aws-card">
            <div className="slot" />
            <div className="co">AWS</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/aws-badge-photo.jpg" alt="Harkirat Kaur" />
            <div className="nm">Harkirat Kaur</div>
            <div className="rl">Analytics Manager, DS</div>
          </div>
        </div>

        <div className="obj cell" aria-label="Notebook cell" style={{ ["--i" as string]: 2 }}>
          <div className="tape" />
          <div className="bar"><i /><i /><i /></div>
          <pre><span className="in">In [7]:</span>{` career.groupby("role")\n   ["months"].sum()`}</pre>
          <pre className="out">{`Out[7]: 6+ yrs, $100M+ impact\n        (chart below ↓)`}</pre>
        </div>

        <figure className="obj polaroid" style={{ margin: 0, ["--i" as string]: 8 }}>
          <AnomalyChart />
          <figcaption className="cap">anomaly detection, $38M saved</figcaption>
        </figure>

        <a className="obj ticket" href="#prep" aria-label="Data science foundations ticket" style={{ ["--i" as string]: 3 }}>
          <div className="stub">ADMIT ONE</div>
          <div className="body">
            <div className="t">Data science foundations, free</div>
            <div className="k">PYTHON · CHEATSHEET · 29 PROBLEMS</div>
          </div>
          <div className="code" />
        </a>


        <div className="obj cork" aria-label="Pinned charts" style={{ ["--i" as string]: 4 }}>
          <div className="c1"><svg viewBox="0 0 60 40"><rect x="6" y="22" width="8" height="14" fill="var(--b2)" /><rect x="18" y="12" width="8" height="24" fill="var(--b3)" /><rect x="30" y="18" width="8" height="18" fill="var(--b2)" /><rect x="42" y="6" width="8" height="30" fill="var(--b4)" /></svg></div>
          <div className="c2"><svg viewBox="0 0 60 40"><polyline points="4,32 14,26 24,28 34,16 44,18 56,6" fill="none" stroke="var(--accent)" strokeWidth="2.5" /></svg></div>
          <div className="c3"><svg viewBox="0 0 60 40"><path d="M4 36 C 18 36, 22 4, 30 4 S 42 36, 56 36" fill="var(--b1)" stroke="var(--b3)" strokeWidth="2" /></svg></div>
          <div className="c4"><svg viewBox="0 0 60 40"><circle cx="30" cy="20" r="15" fill="var(--b1)" /><path d="M30 20 L30 5 A15 15 0 0 1 44 25 Z" fill="var(--b4)" /></svg></div>
        </div>



        <div className="obj stamp" aria-label="Location stamp" style={{ ["--i" as string]: 5 }}>
          <div>
            <svg viewBox="0 0 100 44" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Dallas skyline">
          <g fill="rgba(255,255,255,.82)">
            <rect x="0" y="30" width="6" height="14" /><rect x="5" y="25" width="5" height="19" />
            <rect x="15.2" y="14" width="1.6" height="30" /><circle cx="16" cy="11" r="4.2" /><rect x="15.6" y="4" width=".8" height="4" />
            <rect x="19" y="28" width="5" height="16" />
            <polygon points="25,44 25,17 29.5,7 34,19 34,44" />
            <rect x="35" y="24" width="4" height="20" />
            <rect x="40" y="4" width="8" height="40" />
            <rect x="49" y="20" width="4" height="24" />
            <path d="M54 44 V12 H61 V44 Z M55 12 L56.5 5 L58 12 Z M57.5 12 L59 6 L60.5 12 Z" />
            <path d="M63 44 V15 H64.5 V12 H66.5 V9 H68.5 V12 H70.5 V15 H72 V44 Z" />
            <rect x="73" y="22" width="5" height="22" /><rect x="79" y="17" width="6" height="27" />
            <rect x="86" y="27" width="5" height="17" /><rect x="92" y="31" width="8" height="13" />
          </g>
          <g fill="none" stroke="#7fe39a" strokeWidth=".7"><path d="M40.4 44 V4.4 H47.6 V44" /></g>
        </svg>
            <span>DALLAS · TX</span>
          </div>
        </div>

        <div className="obj sticky" style={{ ["--i" as string]: 6 }}>
          <div className="tape" />
          currently: credit risk models &amp; LLM tools @ JPMorgan Chase
        </div>

        <div className="obj photo" style={{ ["--i" as string]: 7 }}>
          <div className="tape" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ai-in-finance-summit.jpg" alt="Harkirat speaking at the AI in Finance Summit in Chicago" />
        </div>
      </div>
    </header>
  );
}
