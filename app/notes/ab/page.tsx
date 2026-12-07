import type { Metadata } from "next";
import NotePage from "@/components/NotePage";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "A/B testing material · Harkirat Kaur",
  description: "My interview material on A/B testing: metrics, hypotheses, sample size, randomization and threats to validity.",
};

export default function Page() {
  // Opening the material lands on its first topic, in the reading view.
  return <NotePage id="ab" slug={getNotes("ab")[0].slug} />;
}
