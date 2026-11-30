import Reveal from "@/components/Reveal";
import type { ReactNode } from "react";

/**
 * Custoria capture-to-vault user journey, drawn from the shipped iOS flow.
 * Pure CSS/SVG, no client JS. The icon tile's colour says whose step it is:
 * accent for the owner, violet for the AI (legend in the caption).
 */

type Actor = "you" | "ai";

type Step = {
  n: string;
  actor: Actor;
  title: string;
  what: string;
  icon: ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const Icon = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
    {children}
  </svg>
);

const steps: Step[] = [
  {
    n: "01",
    actor: "you",
    title: "Capture",
    what: "3–5 photos from different angles.",
    icon: (
      <Icon>
        <path {...stroke} d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2L8 5h8l1.5 2h2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
        <circle {...stroke} cx="12" cy="12.5" r="3.2" />
      </Icon>
    ),
  },
  {
    n: "02",
    actor: "you",
    title: "Review",
    what: "The app checks it has enough to analyze.",
    icon: (
      <Icon>
        <path {...stroke} d="M4 8.5 12 4l8 4.5-8 4.5z" />
        <path {...stroke} d="M4 12.5 12 17l8-4.5" />
        <path {...stroke} d="M4 16.5 12 21l8-4.5" />
      </Icon>
    ),
  },
  {
    n: "03",
    actor: "ai",
    title: "Analyze",
    what: "Gemini Flash reads the photos and prices the item.",
    icon: (
      <Icon>
        <path {...stroke} d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" />
        <path {...stroke} d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
      </Icon>
    ),
  },
  {
    n: "04",
    actor: "ai",
    title: "Identify",
    what: "Name, brand, year, condition, and value, as editable fields.",
    icon: (
      <Icon>
        <path {...stroke} d="M4 4h7l9 9-7 7-9-9z" />
        <circle {...stroke} cx="8.5" cy="8.5" r="1.4" />
      </Icon>
    ),
  },
  {
    n: "05",
    actor: "ai",
    title: "Confirm",
    what: "Shows 92% confidence. The owner edits, then saves.",
    icon: (
      <Icon>
        <path {...stroke} d="M12 3l2.3 1.7 2.8-.3 1 2.6 2.3 1.6-.6 2.8.6 2.8-2.3 1.6-1 2.6-2.8-.3L12 21l-2.3-1.7-2.8.3-1-2.6L3.6 15.4l.6-2.8-.6-2.8 2.3-1.6 1-2.6 2.8.3z" />
        <path {...stroke} d="M9 12.2l2 2 4-4.2" />
      </Icon>
    ),
  },
  {
    n: "06",
    actor: "you",
    title: "Vault",
    what: "Saved. The vault total updates to $215.",
    icon: (
      <Icon>
        <rect {...stroke} x="4" y="10" width="16" height="11" rx="2" />
        <path {...stroke} d="M8 10V7a4 4 0 0 1 8 0v3" />
        <path {...stroke} d="M12 14.5v2.5" />
      </Icon>
    ),
  },
];

const tone = (actor: Actor) => (actor === "ai" ? "bg-violet/10 text-violet" : "bg-accent/10 text-accent");

export default function CaptureJourney() {
  return (
    <Reveal>
      <figure className="my-10">
        <ol className="grid gap-3 sm:grid-cols-3">
          {steps.map((s) => (
            // Phones: a compact row (icon beside text). sm and up: a card (icon above).
            <li
              key={s.n}
              className="relative flex items-start gap-4 rounded-xl border border-line bg-ink/[0.02] p-4 sm:block sm:p-5"
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[10px] ${tone(s.actor)}`}>
                {s.icon}
              </span>
              <span className="absolute right-4 top-4 font-mono text-[11px] text-muted sm:right-5 sm:top-5">{s.n}</span>
              <div className="pr-6 sm:mt-4 sm:pr-0">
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
