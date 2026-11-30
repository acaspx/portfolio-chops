"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { takeCaseOrigin } from "@/lib/case-origin";

/**
 * A case study opened over the page it was clicked from, instead of a full-page
 * takeover. Rendered by the layout of the intercepting route app/@modal/(.)work, so
 * the sheet itself stays mounted while the case inside it changes. A direct visit or
 * refresh of /work/<slug> still gets the full page.
 *
 * Scrolling: the overlay itself is the scroll container and covers the viewport, so
 * the wheel or a swipe scrolls the case from anywhere on screen, backdrop included.
 * The page underneath is locked and keeps its scroll position.
 *
 * Closing: the home button, Escape, or a click on the backdrop. The sheet animates
 * out first and only then steps the history back.
 *
 * Next case: the container stays put. The current case fades and lifts out, the
 * scroll resets while nothing is visible, then the next case settles in from below.
 * History is replaced, not pushed, so closing always returns to where you started.
 *
 * Motion (Emil Kowalski's rules for UI motion):
 *  - Grows from where it was opened: transform-origin is the clicked row.
 *  - Starts at 0.96 scale, never 0: a small, believable change.
 *  - Strong ease-out (fast start, soft landing); exits are quicker than entrances.
 *  - Content swaps move a few pixels, not the whole panel: the container is the
 *    constant, only what's in it changes.
 *  - Only transform and opacity animate. Reduced motion: plain fades.
 */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const ENTER = 0.42;
const EXIT = 0.2;

type SheetApi = { goTo: (href: string) => void };
const Sheet = createContext<SheetApi | null>(null);
/** The open sheet, or null outside it. */
export const useSheet = () => useContext(Sheet);

export default function CaseSheet({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const slug = pathname.split("/")[2] ?? "";
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  // The case being swapped out: set on "Next", cleared when the new route lands.
  const [leavingTo, setLeavingTo] = useState<string | null>(null);
  // Becomes true on the first "Next": from then on each new case animates in.
  const swapped = useRef(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  // Grow from the row that was clicked, measured before the first paint.
  useLayoutEffect(() => {
    if (!mounted) return;
    const o = takeCaseOrigin();
    const panel = panelRef.current;
    if (!panel || !o) return;
    const r = panel.getBoundingClientRect();
    panel.style.transformOrigin = `${o.x - r.left}px ${Math.min(o.y - r.top, window.innerHeight)}px`;
  }, [mounted]);

  // Lock the page underneath (keeping the scrollbar's width so nothing shifts),
  // move focus into the sheet, and give it back on the way out.
  useEffect(() => {
    if (!mounted) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const gap = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, pad: document.body.style.paddingRight };
    html.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      html.style.overflow = prev.overflow;
      document.body.style.paddingRight = prev.pad;
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [mounted]);

  // The next case has landed: start it at the top, before it's painted.
  useLayoutEffect(() => {
    if (!swapped.current) return;
    scrollerRef.current?.scrollTo({ top: 0, behavior: "instant" });
    setLeavingTo(null);
  }, [pathname]);

  const close = useCallback(() => setOpen(false), []);

  const goTo = useCallback(
    (href: string) => {
      if (href === pathname || leavingTo) return;
      router.prefetch(href);
      swapped.current = true;
      setLeavingTo(href);
    },
    [pathname, leavingTo, router],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  if (!mounted) return null;

  const contentEnter = reduce ? { opacity: 0 } : { opacity: 0, y: 16 };
  const contentLeave = reduce ? { opacity: 0 } : { opacity: 0, y: -10 };

  // Portalled to <body> so no ancestor (the route template's fade, a transform)
  // can affect the fixed overlay.
  return createPortal(
    <AnimatePresence onExitComplete={() => router.back()}>
      {open && (
        <Sheet.Provider key="sheet" value={{ goTo }}>
          {/* Backdrop: cheap dim, no blur, so the open animation stays smooth. */}
          <motion.div
            key="backdrop"
            aria-hidden
            className="fixed inset-0 z-[60] bg-ink/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: EXIT, ease: EASE_OUT } }}
            transition={{ duration: reduce ? 0.15 : 0.3, ease: EASE_OUT }}
          />

          {/* The scroller: full-viewport, so scrolling works from anywhere. A click
              that lands on it (not on the panel) is a click outside: close. */}
          <div
            key="scroller"
            ref={scrollerRef}
            className="fixed inset-0 z-[61] overflow-y-auto overscroll-contain"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              className="min-h-full px-0 pt-3 sm:px-6 sm:pb-10 sm:pt-10"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <motion.div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label="Case study"
                className="relative mx-auto min-h-[calc(100vh-0.75rem)] max-w-6xl overflow-clip rounded-t-[20px] bg-paper shadow-[0_30px_80px_-20px_rgba(22,20,15,0.45),0_0_0_1px_rgba(22,20,15,0.06)] sm:min-h-[calc(100vh-5rem)] sm:rounded-[20px]"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduce
                    ? { opacity: 0, transition: { duration: 0.15 } }
                    : { opacity: 0, scale: 0.97, transition: { duration: EXIT, ease: EASE_OUT } }
                }
                transition={reduce ? { duration: 0.15 } : { duration: ENTER, ease: EASE_OUT, opacity: { duration: 0.2 } }}
              >
                {/* Sticky bar: close (home) left, open as a full page right. */}
                <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper/85 px-4 py-3 backdrop-blur-md sm:px-6">
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={close}
                    aria-label="Close case study and return home"
                    className="grid h-9 w-9 place-items-center rounded-[10px] border border-line text-ink/70 transition-[color,transform] duration-150 ease-out hover:text-ink active:scale-[0.96]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
                      <path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <a
                    href={`/work/${slug}`}
                    aria-label="Open as a full page"
                    className="grid h-9 w-9 place-items-center rounded-[10px] border border-line text-ink/70 transition-[color,transform] duration-150 ease-out hover:text-ink active:scale-[0.96]"
                  >
                    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
                      <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>

                {/* The case. Keyed by route: a new case mounts fresh and settles in;
                    the first one rides in with the panel instead. */}
                <motion.div
                  key={pathname}
                  className="pb-10"
                  initial={swapped.current ? contentEnter : false}
                  animate={leavingTo ? contentLeave : { opacity: 1, y: 0 }}
                  transition={
                    leavingTo
                      ? { duration: reduce ? 0.12 : 0.18, ease: EASE_OUT }
                      : { duration: reduce ? 0.15 : 0.36, ease: EASE_OUT }
                  }
                  onAnimationComplete={() => {
                    // Out of sight: now swap the route. History is replaced so
                    // closing still lands on the page the sheet was opened from.
                    if (leavingTo) router.replace(leavingTo, { scroll: false });
                  }}
                >
                  {children}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </Sheet.Provider>
      )}
    </AnimatePresence>,
    document.body,
  );
}
