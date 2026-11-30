import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StateAffairs, { metadata as saMeta } from "@/app/work/state-affairs/page";
import Augmedix, { metadata as axMeta } from "@/app/work/augmedix/page";
import Rocket, { metadata as rkMeta } from "@/app/work/rocket/page";
import Custoria, { metadata as cuMeta } from "@/app/work/custoria/page";

/**
 * Intercepts a client-side visit to /work/<slug> and shows the case in a sheet over
 * the current page. The full page under app/work/<slug> is untouched, and is what a
 * direct visit, refresh, or shared link gets.
 */
const CASES: Record<string, { Page: () => React.JSX.Element; meta: Metadata }> = {
  "state-affairs": { Page: StateAffairs, meta: saMeta },
  augmedix: { Page: Augmedix, meta: axMeta },
  rocket: { Page: Rocket, meta: rkMeta },
  custoria: { Page: Custoria, meta: cuMeta },
};

export function generateStaticParams() {
  return Object.keys(CASES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return CASES[slug]?.meta ?? {};
}

export default async function CaseSheetPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = CASES[slug];
  if (!c) notFound();
  // The sheet around it lives in ../layout.tsx, so it persists between cases.
  return <c.Page />;
}
