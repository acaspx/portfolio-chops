"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { icons, IconTile, type Actor } from "@/components/CustoriaIcons";
import { PhoneChrome, PhoneFrame } from "@/components/PhoneFrame";

/**
 * Custoria's six-step vault flow as a scroll-driven section. On wide screens
 * the whole stage is sticky: the phone holds still and the step text sits
 * beside it, and scrolling simply CROSSFADES both to the step in focus (no
 * text sliding up past the phone). Invisible full-height triggers behind the
 * stage give the scroll its distance; an IntersectionObserver band across the
 * viewport's middle picks the active step. Below lg it degrades to a plain
 * stacked list. Screens are 600x1301 (9:19.5), shown in the same iPhone chrome as
 * the rest of the case, and swap on pure opacity with no layout shift.
 */

type Step = { n: string; actor: Actor; icon: ReactNode; title: string; body: string; src: string; alt: string };

const STEPS: Step[] = [
  {
    n: "01",
    actor: "you",
    icon: icons.capture,
    title: "Capture",
    body: "Scan with photos, video, or a 3D scan, or add from a barcode, the library, or a receipt.",
    src: "/work/cu4-add.jpg",
    alt: "Add Item: Scan Item with Photo, Video and 3D Scan modes, Scan Barcode, Library, and Scan Receipt",
  },
  {
    n: "02",
    actor: "ai",
    icon: icons.analyze,
    title: "Analyze",
    body: "One tap sends the photos to Gemini Flash.",
    src: "/work/cu-analyze.png",
    alt: "Photos captured, ready to analyze with AI",
  },
  {
    n: "03",
    actor: "ai",
    icon: icons.identify,
    title: "Identify",
    body: "The AI names and prices the item and tags it: here, a $120 vintage citrine ring.",
    src: "/work/cu4-passport.jpg",
    alt: "Vault record for a vintage sterling silver vermeil citrine ring: key facts with a $120 estimated value, the Jewelry category, tags, and authentication not yet certified",
  },
  {
    n: "04",
    actor: "you",
    icon: icons.vault,
    title: "Vault",
    body: "Collections sort everything by category, with smart groups for high-value, recent, and vintage items.",
    src: "/work/cu4-collections.jpg",
    alt: "Collections: $870 across 4 items in 2 categories, Electronics and Jewelry, with smart collections for high-value, recently added, and vintage items",
  },
  {
    n: "05",
    actor: "you",
    icon: icons.share,
    title: "Share",
    body: "Pick the fields, how long the link lasts, and whether your name is on it.",
    src: "/work/cu-share.png",
    alt: "Ownership and sharing controls for an item",
  },
  {
    n: "06",
    actor: "you",
    icon: icons.confirm,
    title: "Prove",
    body: "Every Item Passport carries its supporting documents, a Custoria ID, and a record hash.",
    src: "/work/cu4-record.jpg",
    alt: "Item Passport: supporting document photos and a digital record with Custoria ID, record hash, created and updated dates, and blockchain status",
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;
// Scroll distance per step, in vh. Higher = slower step changes.
const STEP_VH = 72;

export default function VaultProcess() {
  const [active, setActive] = useState(0);
  const triggerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const els = triggerRefs.current.filter(Boolean) as HTMLDivElement[];
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = els.indexOf(entry.target as HTMLDivElement);
          if (i !== -1) setActive(i);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <figure className="my-12">
      {/* Wide screens: sticky stage, scroll crossfades phone + text together */}
      <div
        className="relative hidden lg:block"
        style={{ height: `${STEPS.length * STEP_VH + 28}vh` }}
      >
        {/* Invisible scroll triggers behind the stage */}
        <div aria-hidden className="absolute inset-0">
          {STEPS.map((s, i) => (
            <div
              key={s.n}
              ref={(el) => {
                triggerRefs.current[i] = el;
              }}
              style={{ height: `${STEP_VH}vh` }}
            />
          ))}
        </div>

        <div className="sticky top-24 flex h-[calc(100vh-8rem)] items-center">
          <div className="grid w-full grid-cols-[minmax(0,300px)_minmax(0,1fr)] items-center gap-12">
            {/* Phone: holds still, screen crossfades */}
            <div>
              <div className="phone-canvas overflow-hidden rounded-2xl px-5 pb-4 pt-6">
                {/* The same iPhone chrome as the rest of the case; the screens
                    cross-fade inside it. */}
                <PhoneChrome className="max-w-[240px]">
                  {STEPS.map((s, i) => (
                    <motion.img
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      aria-hidden={i !== active}
                      initial={false}
                      animate={{ opacity: i === active ? 1 : 0 }}
                      transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
                      className="absolute inset-0 h-full w-full object-cover object-top"
                    />
                  ))}
                </PhoneChrome>
                {/* Progress meter */}
                <div className="mt-6 flex gap-1" aria-hidden>
                  {STEPS.map((s, i) => (
                    <span
                      key={s.n}
                      className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${
                        i <= active ? "bg-accent" : "bg-line"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Text: fixed in place, crossfades between steps */}
            <div className="relative h-56 max-w-[24rem]">
              {STEPS.map((s, i) => (
                <motion.div
                  key={s.n}
                  aria-hidden={i !== active}
                  initial={false}
                  animate={{ opacity: i === active ? 1 : 0 }}
                  transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}
                  className={`absolute inset-0 flex flex-col justify-center ${
                    i === active ? "" : "pointer-events-none"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <IconTile actor={s.actor}>{s.icon}</IconTile>
                    <h3 className="text-2xl font-medium tracking-tight">{s.title}</h3>
                  </div>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Phones and below: plain stacked list */}
      <ol className="space-y-10 lg:hidden">
        {STEPS.map((s) => (
          <li key={s.n}>
            <div className="phone-canvas overflow-hidden rounded-2xl px-4 py-6">
              <PhoneFrame src={s.src} alt={s.alt} className="max-w-[220px]" />
            </div>
            <div className="mt-4 flex items-center gap-3">
              <IconTile actor={s.actor}>{s.icon}</IconTile>
              <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.body}</p>
          </li>
        ))}
      </ol>

      <figcaption className="mt-8 text-center font-mono text-xs text-muted">
        Live on iOS: capture to vault, and the proof that travels with it.
      </figcaption>
    </figure>
  );
}
