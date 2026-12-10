import type { Metadata } from "next";

/**
 * Page titles and descriptions for /work/<slug>. The slugs must match the `slug`
 * of each entry in the `cases` array in lib/board/engine.js.
 */
export const CASE_META: Record<string, Metadata> = {
  "state-affairs": {
    title: "State Affairs · Policy Intelligence AI | Anton Castro",
    description:
      "State Affairs' first AI product: about a dozen agents in three layers that turn legislative data into briefings for policy teams. It helped land Walmart and DoorDash.",
  },
  custoria: {
    title: "Custoria · Founding a Digital Vault | Anton Castro",
    description:
      "Co-founding Custoria: from an MBA Design Strategy thesis to an AI-powered digital vault for valuable possessions, now on the App Store.",
  },
  augmedix: {
    title: "Augmedix · AI Clinical Documentation | Anton Castro",
    description:
      "AI clinical documentation from one product to four: +65% engagement, an agentic model shipped in four months, and a $139M acquisition by Commure.",
  },
  rocket: {
    title: "Rocket · Liv, Conversational AI | Anton Castro",
    description:
      "Founding designer on Liv, Rocket's AI assistant for millions of homeowners: −75% client onboarding time, +22% routing to lending bankers, 94% routing accuracy.",
  },
};

export const CASE_SLUGS = Object.keys(CASE_META);
