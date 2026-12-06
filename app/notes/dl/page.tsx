import type { Metadata } from "next";
import NotesIndex from "@/components/NotesIndex";

export const metadata: Metadata = {
  title: "Deep learning material · Harkirat Kaur",
  description: "My interview material on deep learning, from backpropagation and optimizers to CNNs, LSTMs and autoencoders.",
};

export default function Page() {
  return <NotesIndex id="dl" />;
}
