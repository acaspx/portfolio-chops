import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";
import { icons, IconTile, type Actor } from "@/components/CustoriaIcons";

/**
 * Custoria capture-to-vault user journey, drawn from the shipped iOS flow.
 * Pure CSS/SVG, no client JS. The icon tile's colour says whose step it is:
 * accent for the owner, violet for the AI (legend in the caption).
 */

type Step = { actor: Actor; title: string; what: string; icon: ReactNode };

const steps: Step[] = [
  { actor: "you", title: "Capture", what: "3–5 photos from different angles.", icon: icons.capture },
  { actor: "you", title: "Review", what: "The app checks it has enough to analyze.", icon: icons.review },
  { actor: "ai", title: "Analyze", what: "Gemini Flash reads the photos and prices the item.", icon: icons.analyze },
  { actor: "ai", title: "Identify", what: "Name, brand, year, condition, and value, as editable fields.", icon: icons.identify },
  { actor: "ai", title: "Confirm", what: "Shows 92% confidence. The owner edits, then saves.", icon: icons.confirm },
  { actor: "you", title: "Vault", what: "Saved. The vault total updates to $215.", icon: icons.vault },
];

export default function CaptureJourney() {
  return (
    <Reveal>
      <figure className="my-10">
        <ol className="grid gap-3 sm:grid-cols-3">
          {steps.map((s) => (
            // Phones: a compact row (icon beside text). sm and up: a card (icon above).
            <li
              key={s.title}
              className="flex items-start gap-4 rounded-xl border border-line bg-ink/[0.02] p-4 sm:block sm:p-5"
            >
              <IconTile actor={s.actor}>{s.icon}</IconTile>
              <div className="sm:mt-4">
                <h3 className="text-base font-medium tracking-tight">{s.title}</h3>
                <p className="mt-1 text-sm leading-snug text-ink/70">{s.what}</p>
              </div>
            </li>
          ))}
        </ol>
        <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
          <span>From the shipped iOS app. Example: a $180 Heath Ceramics clock.</span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="h-2 w-2 rounded-[3px] bg-accent/60" /> owner
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className="h-2 w-2 rounded-[3px] bg-violet/60" /> AI
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}
