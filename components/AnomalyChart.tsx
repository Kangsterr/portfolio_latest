// Redrawn from Harkirat's AWS usage anomaly detection chart (weekly usage, WoW%, flagged anomalies).
export default function AnomalyChart() {
  return (
    <svg viewBox="0 0 170 130" role="img" aria-label="Weekly usage and week-over-week change with flagged anomalies, 2021 to 2023">
        <line x1="12.9" y1="24" x2="12.9" y2="118" stroke="var(--line)" strokeWidth=".6"/><line x1="44.7" y1="24" x2="44.7" y2="118" stroke="var(--line)" strokeWidth=".6"/><line x1="76.4" y1="24" x2="76.4" y2="118" stroke="var(--line)" strokeWidth=".6"/><line x1="108.2" y1="24" x2="108.2" y2="118" stroke="var(--line)" strokeWidth=".6"/><line x1="140.0" y1="24" x2="140.0" y2="118" stroke="var(--line)" strokeWidth=".6"/>
        <polyline points="8.0,60.2 10.4,64.1 12.9,62.8 15.3,66.7 16.6,39.1 17.8,62.8 25.1,62.8 30.0,61.5 34.9,64.1 37.3,61.5 39.8,62.8 42.2,33.9 43.4,49.7 45.9,48.3 48.3,62.8 50.8,89.1 52.0,94.3 54.4,69.4 56.9,56.2 61.8,62.8 66.7,56.2 69.1,68.1 71.6,60.2 76.4,68.1 78.9,58.9 81.3,69.4 83.8,60.2 88.7,61.5 93.6,60.2 96.0,62.8 98.4,56.2 100.9,65.4 103.3,56.2 105.8,69.4 108.2,62.8 110.7,79.9 113.1,66.7 115.6,75.9 116.8,60.2 119.2,73.3 120.4,53.6 121.7,75.9 124.1,29.9 126.6,58.9 127.8,115.4 129.0,104.9 130.2,65.4 132.7,69.4 137.6,62.8 140.0,70.7 144.9,64.1 149.8,65.4 154.7,62.8 159.6,60.2 162.0,56.2" fill="none" stroke="#2f8a3a" strokeWidth="1" strokeLinejoin="round" opacity=".85"/>
        <polyline points="8.0,77.4 12.9,78.4 15.3,80.4 16.6,70.5 22.7,70.0 27.6,70.5 32.4,68.5 37.3,68.0 39.8,66.6 42.2,51.7 44.7,33.9 47.1,30.0 49.6,41.8 52.0,63.6 54.4,69.5 59.3,63.6 61.8,61.6 64.2,55.7 66.7,59.6 69.1,60.6 71.6,63.6 76.4,60.6 78.9,65.6 83.8,64.6 88.7,63.6 93.6,64.6 96.0,61.6 98.4,59.6 100.9,59.6 105.8,59.6 110.7,61.6 113.1,69.5 115.6,78.4 118.0,78.4 120.4,83.4 121.7,80.4 124.1,84.4 125.3,85.4 126.6,73.5 127.8,65.6 129.0,62.6 130.2,90.3 131.4,105.1 135.1,108.1 140.0,111.1 144.9,113.1 149.8,114.0 154.7,114.0 159.6,113.1 162.0,112.1" fill="none" stroke="#1f3fd8" strokeWidth="1.6" strokeLinejoin="round"/>
        <circle cx="44.7" cy="32.9" r="2.6" fill="#e5484d"/><circle cx="120.4" cy="83.4" r="2.6" fill="#e5484d"/><circle cx="126.6" cy="73.5" r="2.6" fill="#e5484d"/><circle cx="130.2" cy="90.3" r="2.6" fill="#e5484d"/><circle cx="131.4" cy="105.1" r="2.6" fill="#e5484d"/>
        <text x="8" y="14" fontFamily="Geist Mono, monospace" fontSize="8" fill="#1f3fd8">usage</text>
        <text x="38" y="14" fontFamily="Geist Mono, monospace" fontSize="8" fill="#2f8a3a">wow%</text>
        <text x="66" y="14" fontFamily="Geist Mono, monospace" fontSize="8" fill="#e5484d">● anomaly</text>
        <text x="8" y="127" fontFamily="Geist Mono, monospace" fontSize="6.5" fill="var(--muted)">2021-10</text>
        <text x="134" y="127" fontFamily="Geist Mono, monospace" fontSize="6.5" fill="var(--muted)">2023-09</text>
      </svg>
  );
}
