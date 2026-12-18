"use client";

import { useEffect, useState } from "react";
import { roles } from "@/data/career";

// Same list-tile style as the Projects section: icon, role, duration on the right, org and dates below.
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ORG_COLOR: Record<string, string> = {
  "UT Dallas": "#c75b12",
  "Amazon Web Services": "#232f3e",
  "JPMorgan Chase": "#7a4a2a",
};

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
  return (y ? `${y} yr${y > 1 ? "s" : ""}${mo ? " " : ""}` : "") + (mo ? `${mo} mo` : "");
};
const monthNow = () => {
  const d = new Date();
  return d.getFullYear() * 12 + d.getMonth() + 1;
};

export default function Career() {
  // The current role's duration grows over time, so "now" is read in the browser.
  const [nowM, setNowM] = useState<number>(() => monthNow());
  useEffect(() => setNowM(monthNow()), []);

  // Most recent first, like a resume.
  const rows = [...roles].reverse();

  return (
    <div className="ds-list career-list">
      <ul>
        {rows.map((r) => {
          const m = (r.end ? toM(r.end) : nowM) - toM(r.start);
          const edu = r.stage === 0;
          return (
            <li key={r.role}>
              <a href="/resume">
                <span className="ds-top">
                  <span className="ds-ic" style={{ background: ORG_COLOR[r.org] ?? "var(--b3)" }} aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      {edu
                        ? <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></>
                        : <><rect x="3" y="7" width="18" height="13" rx="1.5" /><path d="M9 7V5h6v2M3 13h18" /></>}
                    </svg>
                  </span>
                  <b>{r.role}</b>
                  <small>{r.end ? fmt(m) : <><i className="now-dot" aria-hidden="true" />Current</>}</small>
                </span>
                <span className="ds-desc">
                  {r.org} · {md(r.start)} – {r.end ? md(r.end) : "now"}{r.end ? "" : ` · ${fmt(m)}`}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
