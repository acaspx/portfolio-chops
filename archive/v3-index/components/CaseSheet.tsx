"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { takeCaseOrigin } from "@/lib/case-origin";
import { skipRouteFade } from "@/lib/route-fade";

/**
 * The one place case studies are shown: a sheet over the homepage. Lives in the root
 * layout around the @modal slot, so it stays mounted for the whole visit and only
 * the case inside it changes. It is open whenever the URL is /work/<slug>:
 *  - clicked from the site: the intercepting route (app/@modal/(.)work) fills it and
 *    the homepage underneath keeps its scroll;
 *  - a direct link or refresh: app/work/<slug> renders the homepage underneath and
 *    app/@modal/work fills the sheet. No case study ever takes the whole screen.
 *
 * Scrolling: the overlay is the scroll container and covers the viewport, so the
 * case scrolls from anywhere on screen, backdrop included. The page underneath is
 * locked.
 *
 * Closing (home button, Escape, a click on the backdrop): the sheet animates out,
 * then goes back in history if it was opened from the site, or replaces the URL
 * with "/" if the visit started on the case.
 *
 * Next case: the container stays put. The current case fades and lifts out, the
 * scroll resets while nothing is visible, then the next case settles in. History is
 * replaced, so closing still returns to where you started.
 *
 * Motion (Emil Kowalski's rules for UI motion):
 *  - Grows from the clicked row (transform-origin), starting at 0.96, never 0.
 *  - Strong ease-out (fast start, soft landing); exits quicker than entrances.
 *  - Content swaps move a few pixels; the container is the constant.
 *  - Only transform and opacity animate. Reduced motion: plain fades.
 */

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const ENTER = 0.42;
const EXIT = 0.2;

type SheetApi = { goTo: (href: string) => void };
const Sheet = createContext<SheetApi | null>(null);
/** The open sheet, or null outside it. */
export const useSheet = () => useContext(Sheet);

const isCasePath = (p: string) => p.startsWith("/work/");

export default function CaseSheet({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isCase = isCasePath(pathname);
  const slug = isCase ? pathname.split("/")[2] : "";
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [closing, setClosing] = useState(false);
  // The case being swapped out on "Next", cleared when the new route lands.
  const [leavingTo, setLeavingTo] = useState<string | null>(null);
  const show = isCase && !closing;

  // Was the open case reached from the site (history can go back to it), or did
  // the visit start on the case (closing has to replace the URL with "/")?
  const prevPath = useRef<string | null>(null);
  const fromSite = useRef(false);
  // True once a case has been swapped in place: from then on cases animate in.
  const swapped = useRef(false);
  const closingRef = useRef(false);

  const scrollerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => setMounted(true), []);

  // Track where the sheet was opened from, and reset when it closes.
  useEffect(() => {
    const prev = prevPath.current;
    if (isCase && (prev === null || !isCasePath(prev))) fromSite.current = prev !== null;
    if (!isCase) {
      setClosing(false);
      setLeavingTo(null);
      swapped.current = false;
      closingRef.current = false;
    }
    prevPath.current = pathname;
  }, [pathname, isCase]);

  // Grow from the row that was clicked, measured before the first paint.
  useLayoutEffect(() => {
    if (!show || !mounted) return;
    const o = takeCaseOrigin();
    const panel = panelRef.current;
    if (!panel || !o) return;
    const r = panel.getBoundingClientRect();
    panel.style.transformOrigin = `${o.x - r.left}px ${Math.min(o.y - r.top, window.innerHeight)}px`;
  }, [show, mounted]);

  // While open: lock the page underneath (keeping the scrollbar's width so nothing
  // shifts), move focus into the sheet, and give it back on the way out.
  useEffect(() => {
    if (!isCase || !mounted) return;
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
  }, [isCase, mounted]);

  // The next case has landed: start it at the top, before it's painted.
  useLayoutEffect(() => {
    if (!swapped.current) return;
    scrollerRef.current?.scrollTo({ top: 0, behavior: "instant" });
    setLeavingTo(null);
  }, [pathname]);

  const close = useCallback(() => {
    closingRef.current = true;
    setClosing(true);
  }, []);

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
    if (!show) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [show, close]);

  const onExitComplete = () => {
    // Only after our own close (the back button closes by changing the URL itself).
    if (!closingRef.current) return;
    if (fromSite.current) router.back();
    else {
      skipRouteFade();
      router.replace("/", { scroll: false });
    }
  };

  const contentEnter = reduce ? { opacity: 0 } : { opacity: 0, y: 16 };
  const contentLeave = reduce ? { opacity: 0 } : { opacity: 0, y: -10 };

  const sheet = (
    <AnimatePresence onExitComplete={onExitComplete}>
      {show && (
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
                {/* Sticky bar: close, back to the homepage. */}
                <div className="sticky top-0 z-20 flex items-center border-b border-line bg-paper/85 px-4 py-3 backdrop-blur-md sm:px-6">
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
                </div>

                {/* The case. Keyed by route: a swapped-in case mounts fresh and
                    settles in; the first one rides in with the panel instead. */}
                <motion.div
                  key={slug}
                  className="pb-10"
                  initial={swapped.current ? contentEnter : false}
                  animate={leavingTo ? contentLeave : { opacity: 1, y: 0 }}
                  transition={
                    leavingTo
                      ? { duration: reduce ? 0.12 : 0.18, ease: EASE_OUT }
                      : { duration: reduce ? 0.15 : 0.36, ease: EASE_OUT }
                  }
                  onAnimationComplete={() => {
                    // Out of sight: now swap the route. Replaced, not pushed.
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
    </AnimatePresence>
  );

  // Rendered in place (the root layout, outside the route template), not in a
  // portal, so a direct visit gets the case in the server HTML too.
  return sheet;
}
