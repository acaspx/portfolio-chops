import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/app/page";
import { CASES, CASE_SLUGS } from "@/components/cases";

/**
 * A direct visit or refresh of /work/<slug>. Case studies only ever open in the
 * sheet over the homepage, so this renders the homepage, and the case itself renders
 * into the sheet from the matching @modal route (app/@modal/work/[slug]). The two
 * routes have to share the same shape ([slug]) for the slot to match.
 */
export function generateStaticParams() {
  return CASE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return CASES[slug]?.metadata ?? {};
}

export default async function CaseUrl({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!CASES[slug]) notFound();
  return <Home />;
}
