import type { Metadata } from "next";
import NotesIndex from "@/components/NotesIndex";

export const metadata: Metadata = {
  title: "Machine learning notes · Harkirat Kaur",
  description: "My interview notes on core machine learning concepts, from linear regression to putting a model in production.",
};

export default function Page() {
  return <NotesIndex id="ml" />;
}
