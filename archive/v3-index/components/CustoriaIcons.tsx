import type { ReactNode } from "react";

/**
 * The Custoria step icons, shared by CaptureJourney (the six cards) and VaultProcess
 * (the scroll-driven phone). One 24px line set, 1.5 stroke. The tile's colour says
 * whose step it is: accent for the owner, violet for the AI.
 */

export type Actor = "you" | "ai";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
    {children}
  </svg>
);

export const icons = {
  capture: (
    <Svg>
      <path {...stroke} d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2L8 5h8l1.5 2h2A1.5 1.5 0 0 1 21 8.5v9A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5z" />
      <circle {...stroke} cx="12" cy="12.5" r="3.2" />
    </Svg>
  ),
  review: (
    <Svg>
      <path {...stroke} d="M4 8.5 12 4l8 4.5-8 4.5z" />
      <path {...stroke} d="M4 12.5 12 17l8-4.5" />
      <path {...stroke} d="M4 16.5 12 21l8-4.5" />
    </Svg>
  ),
  analyze: (
    <Svg>
      <path {...stroke} d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" />
      <path {...stroke} d="M18 14l.9 2.1L21 17l-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
    </Svg>
  ),
  identify: (
    <Svg>
      <path {...stroke} d="M4 4h7l9 9-7 7-9-9z" />
      <circle {...stroke} cx="8.5" cy="8.5" r="1.4" />
    </Svg>
  ),
  confirm: (
    <Svg>
      <path {...stroke} d="M12 3l2.3 1.7 2.8-.3 1 2.6 2.3 1.6-.6 2.8.6 2.8-2.3 1.6-1 2.6-2.8-.3L12 21l-2.3-1.7-2.8.3-1-2.6L3.6 15.4l.6-2.8-.6-2.8 2.3-1.6 1-2.6 2.8.3z" />
      <path {...stroke} d="M9 12.2l2 2 4-4.2" />
    </Svg>
  ),
  vault: (
    <Svg>
      <rect {...stroke} x="4" y="10" width="16" height="11" rx="2" />
      <path {...stroke} d="M8 10V7a4 4 0 0 1 8 0v3" />
      <path {...stroke} d="M12 14.5v2.5" />
    </Svg>
  ),
  share: (
    <Svg>
      <path {...stroke} d="M12 15V4" />
      <path {...stroke} d="M8 7.5 12 3.5l4 4" />
      <path {...stroke} d="M8 10.5H6.5A1.5 1.5 0 0 0 5 12v7.5A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V12a1.5 1.5 0 0 0-1.5-1.5H16" />
    </Svg>
  ),
} satisfies Record<string, ReactNode>;

export const actorTone = (actor: Actor) =>
  actor === "ai" ? "bg-violet/10 text-violet" : "bg-accent/10 text-accent";

/** The tinted 44px tile an icon sits in. */
export function IconTile({ actor, children }: { actor: Actor; children: ReactNode }) {
  return (
    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[10px] ${actorTone(actor)}`}>
      {children}
    </span>
  );
}
