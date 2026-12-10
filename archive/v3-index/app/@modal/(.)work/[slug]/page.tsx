import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, CASE_SLUGS } from "@/components/cases";

/**
 * A case opened from the site (client-side): the homepage stays mounted underneath,
 * scroll and all, and the case renders into the sheet in the root layout.
 * The same content also renders from ../../work/[slug] on a direct visit or refresh.
 */
export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return CASES[slug]?.metadata ?? {};
}

export default async function InterceptedCase({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASES[slug];
  if (!c) notFound();
  return <c.Content />;
}
