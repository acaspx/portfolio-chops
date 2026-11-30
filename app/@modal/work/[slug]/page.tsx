import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CASES, CASE_SLUGS } from "@/components/cases";

/**
 * A direct visit or refresh of /work/<slug>: the homepage renders underneath
 * (app/work/<slug>/page.tsx) and the case renders here, into the sheet.
 */
export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return CASES[slug]?.metadata ?? {};
}

export default async function DirectCase({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASES[slug];
  if (!c) notFound();
  return <c.Content />;
}
