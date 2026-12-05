// Career timeline shown in the "Career progression" chart.
// end: null means the current role. stage picks the bar colour and legend group.
export type Role = { role: string; org: string; start: string; end: string | null; stage: number };

export const roles: Role[] = [
  { role: "M.S. Business Analytics", org: "UT Dallas", start: "2018-08", end: "2020-05", stage: 0 },
  { role: "Business Intelligence Engineer I", org: "Amazon Web Services", start: "2020-11", end: "2022-12", stage: 1 },
  { role: "Analytics Manager, Data Science", org: "Amazon Web Services", start: "2022-12", end: "2025-08", stage: 2 },
  { role: "Quantitative Research, VP", org: "JPMorgan Chase", start: "2025-08", end: null, stage: 3 },
];

export const stages = ["Education", "Analytics engineering", "Data science leadership", "Quant research"];
