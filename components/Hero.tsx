import AnomalyChart from "./AnomalyChart";

// Symmetric 6x6 correlation matrix for the "CORR" tile; diagonal = 1.
const corr = [
  [1, 0.7, 0.2, -0.3, 0.5, 0.1],
  [0.7, 1, 0.4, -0.1, 0.6, 0.2],
  [0.2, 0.4, 1, 0.3, 0.1, -0.4],
  [-0.3, -0.1, 0.3, 1, -0.2, 0.5],
  [0.5, 0.6, 0.1, -0.2, 1, 0.3],
  [0.1, 0.2, -0.4, 0.5, 0.3, 1],
];
const corrColor = (v: number) =>
  v >= 0 ? `rgba(127,160,255,${0.15 + v * 0.85})` : `rgba(255,107,112,${0.15 - v * 0.85})`;

export default function Hero() {
  return (
    <header className="wrap" id="top">
      <div className="desk">
        <div className="center">
          <h1>Harkirat Kaur</h1>
          <p className="tagline">I build models and analytics that move real money: $100M+ in business value so far.</p>
          <p className="sub">quant research · machine learning · product analytics</p>
        </div>

        <div className="obj badge jpm" aria-label="JPMorgan Chase badge">
          <div className="lanyard" /><div className="clip" />
          <div className="badge-card">
            <div className="co">JPMorganChase</div>
            <div className="avatar">HK</div>
            <div className="nm">Harkirat Kaur</div>
            <div className="rl">Quant Research · VP</div>
          </div>
        </div>

        <div className="obj badge aws" aria-label="AWS badge">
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

        <div className="obj cell" aria-label="Notebook cell">
          <div className="tape" />
          <div className="bar"><i /><i /><i /></div>
          <pre><span className="in">In [7]:</span>{` career.groupby("role")\n   ["months"].sum()`}</pre>
          <pre className="out">{`Out[7]: 6+ yrs, $100M+ impact\n        (chart below ↓)`}</pre>
        </div>

        <figure className="obj polaroid" style={{ margin: 0 }}>
          <AnomalyChart />
          <figcaption className="cap">anomaly detection, $38M saved</figcaption>
        </figure>

        <div className="obj ticket" aria-label="Interview prep ticket">
          <div className="stub">ADMIT ONE</div>
          <div className="body">
            <div className="t">Interview prep, free</div>
            <div className="k">SQL · STATS · ML · CASE STUDIES</div>
          </div>
          <div className="code" />
        </div>

        <div className="obj heat" aria-label="Correlation matrix">
          <div className="g">
            {corr.flat().map((v, i) => <span key={i} style={{ background: corrColor(v) }} />)}
          </div>
          <div className="lbl">CORR</div>
        </div>

        <div className="obj cork" aria-label="Pinned charts">
          <div className="c1"><svg viewBox="0 0 60 40"><rect x="6" y="22" width="8" height="14" fill="var(--b2)" /><rect x="18" y="12" width="8" height="24" fill="var(--b3)" /><rect x="30" y="18" width="8" height="18" fill="var(--b2)" /><rect x="42" y="6" width="8" height="30" fill="var(--b4)" /></svg></div>
          <div className="c2"><svg viewBox="0 0 60 40"><polyline points="4,32 14,26 24,28 34,16 44,18 56,6" fill="none" stroke="var(--accent)" strokeWidth="2.5" /></svg></div>
          <div className="c3"><svg viewBox="0 0 60 40"><path d="M4 36 C 18 36, 22 4, 30 4 S 42 36, 56 36" fill="var(--b1)" stroke="var(--b3)" strokeWidth="2" /></svg></div>
          <div className="c4"><svg viewBox="0 0 60 40"><circle cx="30" cy="20" r="15" fill="var(--b1)" /><path d="M30 20 L30 5 A15 15 0 0 1 44 25 Z" fill="var(--b4)" /></svg></div>
        </div>

        <div className="obj mcard" aria-label="Model card">
          <div className="ring"><span>92%</span></div>
          <div className="k">fraud scoring</div>
          <div className="t">precision at AWS</div>
        </div>

        <a className="obj folder" href="#explore" aria-label="Projects folder">
          <div className="tab" />
          <div className="paper" />
          <div className="front">notebooks</div>
        </a>

        <div className="obj stamp" aria-label="Location stamp">
          <div>
            <svg viewBox="0 0 80 30" preserveAspectRatio="none"><path d="M0 30 V18 H8 V10 H14 V18 H22 V6 H28 V18 H36 V12 H44 V2 H50 V14 H58 V18 H66 V8 H72 V18 H80 V30 Z" fill="rgba(255,255,255,.55)" /></svg>
            <span>DALLAS · TX</span>
          </div>
        </div>

        <div className="obj sticky">
          <div className="tape" />
          currently: credit risk models &amp; LLM tools @ JPMorgan Chase
        </div>

        <div className="obj photo">
          <div className="tape" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/ai-in-finance-summit.jpg" alt="Harkirat speaking at the AI in Finance Summit in Chicago" />
        </div>
      </div>
    </header>
  );
}
