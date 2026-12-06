import type { Metadata } from "next";
import NotePage from "@/components/NotePage";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Statistics material · Harkirat Kaur",
  description: "My interview material on statistics: probability, distributions, hypothesis tests, regression assumptions, sampling and time series.",
};

export default function Page() {
  // Opening the material lands on its first topic, in the reading view.
  return <NotePage id="stats" slug={getNotes("stats")[0].slug} />;
}
