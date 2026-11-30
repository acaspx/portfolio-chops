import type { Metadata } from "next";
import type { JSX } from "react";
import StateAffairs, { metadata as saMeta } from "./StateAffairs";
import Augmedix, { metadata as axMeta } from "./Augmedix";
import Rocket, { metadata as rkMeta } from "./Rocket";
import Custoria, { metadata as cuMeta } from "./Custoria";

/**
 * Every case study, keyed by its URL slug. Case studies only ever render inside
 * the sheet over the homepage (components/CaseSheet), never as a full page.
 */
export const CASES: Record<string, { Content: () => JSX.Element; metadata: Metadata }> = {
  "state-affairs": { Content: StateAffairs, metadata: saMeta },
  augmedix: { Content: Augmedix, metadata: axMeta },
  rocket: { Content: Rocket, metadata: rkMeta },
  custoria: { Content: Custoria, metadata: cuMeta },
};

export const CASE_SLUGS = Object.keys(CASES);
