import type { Metadata } from "next";
import NotePage from "@/components/NotePage";
import { getNote, getNotes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes("ml").map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote("ml", (await params).slug);
  return note ? { title: `${note.title} · ML material · Harkirat Kaur`, description: note.summary } : {};
}

export default async function Page({ params }: Props) {
  return <NotePage id="ml" slug={(await params).slug} />;
}
