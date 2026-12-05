"use client";

import { useEffect, useState } from "react";
import { roles, stages } from "@/data/career";

const colors = ["var(--b1)", "var(--b2)", "var(--b3)", "var(--b4)"];
const lightText = [true, false, false, false];
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const toM = (s: string) => {
  const [y, m] = s.split("-").map(Number);
  return y * 12 + (m - 1);
};
const md = (s: string) => {
  const [y, m] = s.split("-");
  return `${MON[Number(m) - 1]} ${y}`;
};
const fmt = (m: number) => {
  const y = Math.floor(m / 12);
  const mo = m % 12;
  return (y ? `${y} yr${mo ? " " : ""}` : "") + (mo ? `${mo} mo` : "");
};
const monthNow = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth() + 1;
};

export default function CareerChart() {
  // Durations of the current role grow over time, so "now" is read in the browser.
  const [nowM, setNowM] = useState<number>(() => monthNow());
  useEffect(() => setNowM(monthNow()), []);

  const rows = roles.map((r) => {
    const s = toM(r.start);
    const e = r.end ? toM(r.end) : nowM;
    return { ...r, s, e, m: e - s };
  });

  const y0 = Math.floor(Math.min(...rows.map((r) => r.s)) / 12);
  const y1 = Math.ceil(Math.max(...rows.map((r) => r.e)) / 12);
  const span = (y1 - y0) * 12;
  const pct = (m: number) => ((m - y0 * 12) / span) * 100;

  const work = rows.filter((r) => r.stage > 0);
  const total = work[work.length - 1].e - work[0].s;
  const longest = work.reduce((a, b) => (b.m > a.m ? b : a));
  const yrPct = `${100 / (y1 - y0)}%`;
  const years = Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i);

  return (
    <div className="chart">
      <div className="summary">
        <div><b>{fmt(total)}</b><span>in industry</span></div>
        <div><b>$100M+</b><span>business value</span></div>
        <div><b>{fmt(longest.m)}</b><span>longest · {longest.role}</span></div>
      </div>

      <div className="rows">
        {rows.map((r) => {
          const left = pct(r.s);
          const width = pct(r.e) - left;
          const inside = width > 16;
          const durClass = inside ? "dur" : left + width > 75 ? "dur outl" : "dur out";
          return (
            <div className="row" key={r.role}>
              <div className="who">
                <div className="r">{r.role}</div>
                <div className="c">
                  {r.org} · {md(r.start)} – {r.end ? md(r.end) : "now"}
                </div>
              </div>
              <div className="track" style={{ ["--yr" as string]: yrPct }}>
                <div
                  className={`barx${lightText[r.stage] ? " light" : ""}${r.end ? "" : " now"}`}
                  style={{ left: `${left}%`, width: `${width}%`, background: colors[r.stage] }}
                  title={`${r.role}: ${fmt(r.m)}`}
                >
                  <span className={durClass}>{fmt(r.m)}</span>
                </div>
              </div>
            </div>
          );
        })}
        <div className="axis">
          <div className="lbl" />
          <div className="ticks">
            {years.map((y) => (
              <span key={y} style={{ left: `${((y - y0) / (y1 - y0)) * 100}%` }}>{y}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="legend">
        {stages.map((s, i) => (
          <span key={s}><i style={{ background: colors[i] }} />{s}</span>
        ))}
        <span><i style={{ background: "var(--accent)", borderRadius: "50%" }} />Current role</span>
      </div>
    </div>
  );
}
