import type { Metadata } from "next";
import NotePage from "@/components/NotePage";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Machine learning material · Harkirat Kaur",
  description: "My interview material on core machine learning concepts, from linear regression to putting a model in production.",
};

export default function Page() {
  // Opening the material lands on its first topic, in the reading view.
  return <NotePage id="ml" slug={getNotes("ml")[0].slug} />;
}
