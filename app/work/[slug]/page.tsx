import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASE_META, CASE_SLUGS } from "@/lib/board/meta";

/**
 * /work/<slug> is the board with that case's card open. The board is rendered by the
 * root layout and its engine opens the card from the address, so this route only
 * supplies the page title and description, and a 404 for slugs that don't exist.
 */
export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return CASE_META[slug] ?? {};
}

export default async function CaseUrl({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!CASE_META[slug]) notFound();
  return null;
}
