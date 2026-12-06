import type { Metadata } from "next";
import NotesIndex from "@/components/NotesIndex";

export const metadata: Metadata = {
  title: "Machine learning material · Harkirat Kaur",
  description: "My interview material on core machine learning concepts, from linear regression to putting a model in production.",
};

export default function Page() {
  return <NotesIndex id="ml" />;
}
