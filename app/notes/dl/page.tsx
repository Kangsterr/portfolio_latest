import type { Metadata } from "next";
import NotePage from "@/components/NotePage";
import { getNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Deep learning material · Harkirat Kaur",
  description: "My interview material on deep learning, from backpropagation and optimizers to CNNs, LSTMs and autoencoders.",
};

export default function Page() {
  // Opening the material lands on its first topic, in the reading view.
  return <NotePage id="dl" slug={getNotes("dl")[0].slug} />;
}
