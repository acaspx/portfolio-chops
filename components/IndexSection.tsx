"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import CaseGateLink from "@/components/CaseGateLink";
import { FluidHoverHighlight } from "@/components/FluidHoverHighlight";
import { useFluidHover, useRegisterFluidHoverItem } from "@/hooks/use-fluid-hover";
import { spring } from "@/lib/springs";
import { setCaseOrigin } from "@/lib/case-origin";

export type IndexItem = {
  label: string;
  /** Right column. Carries the outcome, not a date: in a list this is the proof. */
  meta: string;
  href?: string;
  external?: boolean;
  locked?: boolean;
  /** Shown beside the column on hover. Omit for rows with nothing to show. An animated
   *  SVG plays as-is (served unoptimized); give `still` for reduced motion. */
  img?: string;
  /** A still frame of an animated `img`, shown instead when motion is reduced. */
  still?: string;
  /** A short silent clip that plays in the hover preview instead of `img` (which
   *  stays as the poster, and as the preview under reduced motion). */
  video?: string;
  alt?: string;
  /** Company logo icons (slugs in /public/logos) shown before the label. */
  logos?: string[];
  /** Below lg: one line under the title, and a swipeable row of images. */
  desc?: string;
  gallery?: { src: string; alt: string; still?: string }[];
};

/** Which file to show: the still under reduced motion, when there is one. */
const pick = (src: string, still: string | undefined, reduce: boolean | null) => (reduce && still ? still : src);
/** next/image won't optimize SVG, and an animated one must reach the browser untouched. */
const isSvg = (src: string) => src.endsWith(".svg");

/**
 * Silent looping clip for the hover preview. Muted is set as a property too: React
 * can miss the attribute, and without it browsers block the autoplay.
 */
function PreviewVideo({ src, poster }: { src: string; poster: string }) {
  return (
    <video
      ref={(el) => {
        if (!el) return;
        el.muted = true;
        el.play().catch(() => {});
      }}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

/** The item's link, whichever kind it is: gated case, page, external, or none. */
function ItemLink({
  it,
  className,
  children,
}: {
  it: IndexItem;
  className: string;
  children: ReactNode;
}) {
  if (it.locked && it.href)
    return (
      <CaseGateLink
        href={it.href}
        locked
        ariaLabel={`Unlock the ${it.label} case study`}
        className={`${className} text-left`}
      >
        {children}
      </CaseGateLink>
    );
  if (it.href)
    return (
      <Link
        href={it.href}
        {...(it.external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : // Case studies open in a sheet over this page (app/@modal): it grows from
            // this row, and the page keeps its scroll position underneath.
            { scroll: false, onClick: (e: React.MouseEvent<HTMLAnchorElement>) => setCaseOrigin(e.currentTarget) })}
        className={className}
      >
        {children}
      </Link>
    );
  return <div className={className}>{children}</div>;
}

/**
 * A horizontal row of large image cards that bleeds to the screen edge, with a
 * thin progress track underneath standing in for the hidden native scrollbar
 * (which iOS only shows mid-scroll, so nobody would know there is more).
 */
function Gallery({ images, label }: { images: { src: string; alt: string; still?: string }[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [bar, setBar] = useState({ w: 1, x: 0 });
  const single = images.length === 1;

  useEffect(() => {
    const el = ref.current;
    if (!el || single) return;
    let raf = 0;
    const measure = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const w = Math.min(1, el.clientWidth / el.scrollWidth);
      setBar({ w, x: max > 0 ? (el.scrollLeft / max) * (1 - w) : 0 });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    el.addEventListener("scroll", on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      el.removeEventListener("scroll", on);
    };
  }, [single]);

  return (
    <div className="mt-4">
      <div
        ref={ref}
        role={single ? undefined : "region"}
        aria-label={single ? undefined : `${label} images`}
        tabIndex={single ? undefined : 0}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((im) => (
          <div
            key={im.src}
            className={`relative aspect-[16/11] shrink-0 snap-start overflow-hidden rounded-[14px] bg-white ring-1 ring-ink/[0.07] ${
              single ? "w-full" : "w-[82%]"
            }`}
          >
            <Image
              src={pick(im.src, im.still, reduce)}
              alt={im.alt}
              fill
              unoptimized={isSvg(pick(im.src, im.still, reduce))}
              sizes={single ? "100vw" : "82vw"}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      {!single && (
        <div aria-hidden className="mt-3 h-[3px] overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-ink/35"
            style={{ width: `${bar.w * 100}%`, transform: `translateX(${(bar.x / bar.w) * 100}%)` }}
          />
        </div>
      )}
    </div>
  );
}

/** One row of the desktop list, registered with the list's fluid hover. */
function Row({
  it,
  index,
  registerItem,
  onFocus,
  onBlur,
}: {
  it: IndexItem;
  index: number;
  registerItem: (index: number, element: HTMLElement | null) => void;
  onFocus: () => void;
  onBlur: () => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  useRegisterFluidHoverItem(registerItem, index, ref);
  return (
    // Bleeds a little past the column on each side, so the highlight has room around
    // the text while the text stays aligned with the section label. Above the
    // highlight (z-10), which is positioned and would otherwise paint over it.
    <li ref={ref} className="relative z-10 -mx-2.5 px-2.5" onFocus={onFocus} onBlur={onBlur}>
      <ItemLink
        it={it}
        // rows with logo icons centre on the icon; text-only rows stay baseline-aligned
        className={`flex w-full ${it.logos ? "items-center" : "items-baseline"} justify-between gap-2 py-[7px] text-[15px] transition-colors ${
          it.href ? "hover:text-accent" : ""
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {it.logos && (
            // app-icon style squircles; two companies sit side by side
            <span className="flex shrink-0 gap-1">
              {it.logos.map((slug) => (
                <Image
                  key={slug}
                  src={`/logos/${slug}.png`}
                  alt=""
                  width={40}
                  height={40}
                  sizes="20px"
                  className="size-5 rounded-[5px] bg-white object-contain ring-1 ring-ink/10"
                />
              ))}
            </span>
          )}
          <span className="truncate">{it.label}</span>
        </span>
        <span className="shrink-0 pl-6 text-right font-mono text-[12px] text-muted">{it.meta}</span>
      </ItemLink>
    </li>
  );
}

/**
 * Dense index section: a quiet label over rows of label-left, meta-right.
 *
 * At lg and up, the hover preview lives in the dead space beside the narrow
 * column rather than inside it, so the list keeps its density and the work is
 * still one gesture away. Keyboard focus drives it too, not just pointer.
 *
 * Below lg there is no margin to park a preview in and no hover to trigger it,
 * so sections whose items carry a gallery switch to a showcase: title, one
 * line, and a swipeable row of large images per item.
 */
export default function IndexSection({
  title,
  items,
  className = "",
}: {
  title: string;
  items: IndexItem[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLUListElement>(null);
  // One source of truth for "which row": the fluid hover's lit row. The pointer sets it
  // through the list's handlers, keyboard focus through setActiveIndex, and the preview
  // in the margin follows the same index, so highlight and image always agree.
  const hover = useFluidHover(listRef);
  const active = hover.activeIndex;
  const showcase = items.some((it) => it.gallery?.length);

  const shown = active !== null ? items[active] : null;
  const top = active !== null ? (hover.itemRects[active]?.top ?? 0) : 0;

  return (
    <section className={`mt-12 first:mt-0 ${className}`}>
      <h2 className="font-mono text-[11px] uppercase tracking-widest text-muted">{title}</h2>

      {showcase && (
        <div className="mt-5 space-y-12 lg:hidden">
          {items.map((it) => (
            <article key={it.label}>
              <ItemLink
                it={it}
                className="inline-block text-[18px] tracking-tight underline decoration-ink/20 decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent"
              >
                {it.label}
              </ItemLink>
              {it.desc && (
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{it.desc}</p>
              )}
              {it.gallery && <Gallery images={it.gallery} label={it.label} />}
            </article>
          ))}
        </div>
      )}

      <ul
        ref={listRef}
        className={`relative mt-3 ${showcase ? "hidden lg:block" : ""}`}
        {...hover.handlers}
      >
        {/* the fluid hover: one soft fill that glides from row to row */}
        <FluidHoverHighlight hover={hover} className="rounded-[7px] bg-ink/[0.045]" />

        {items.map((it, i) => (
          <Row
            key={it.label}
            it={it}
            index={i}
            registerItem={hover.registerItem}
            onFocus={() => hover.setActiveIndex(i)}
            onBlur={() => hover.setActiveIndex(null)}
          />
        ))}

        {/* Preview, parked in the margin beside the column. It travels with the
            highlight (same row, same moment) and cross-fades its image, instead of
            popping out and back in for every row. */}
        <AnimatePresence>
          {shown?.img && (
            <motion.div
              key="preview"
              aria-hidden
              initial={reduce ? { opacity: 0, y: top - 44 } : { opacity: 0, x: -8, scale: 0.98, y: top - 44 }}
              animate={{ opacity: 1, x: 0, scale: 1, y: top - 44 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -8, scale: 0.98 }}
              transition={reduce ? { duration: 0.12 } : { ...spring.moderate, opacity: { duration: 0.14 } }}
              className="pointer-events-none absolute left-full top-0 ml-12 hidden w-[17rem] lg:block"
            >
              <div className="relative rounded-[7px] bg-white p-[6px] shadow-[0_14px_30px_-10px_rgba(22,20,15,0.3)] ring-1 ring-ink/[0.06]">
                <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[3px]">
                  <AnimatePresence initial={false}>
                    <motion.div
                      key={shown.video && !reduce ? shown.video : pick(shown.img, shown.still, reduce)}
                      className="absolute inset-0"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16 }}
                    >
                      {shown.video && !reduce ? (
                        <PreviewVideo src={shown.video} poster={shown.img} />
                      ) : (
                        <Image
                          src={pick(shown.img, shown.still, reduce)}
                          alt={shown.alt ?? ""}
                          fill
                          unoptimized={isSvg(pick(shown.img, shown.still, reduce))}
                          sizes="260px"
                          className="object-cover object-top"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </ul>
    </section>
  );
}
