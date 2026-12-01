"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";

/**
 * iPhone 16 Pro-style device mock, drawn in CSS: a titanium rim, black glass bezel,
 * Dynamic Island, side buttons, and a soft glass glare. Built for full-screen iPhone
 * captures (1179x2556 and the like are 9:19.5, so nothing gets cropped). Falls back
 * to a labeled slot if the file doesn't exist yet.
 *
 * Everything is sized in container-query units (cqw = 1% of the phone's width), so
 * the proportions hold whether the phone renders at 300px or 150px.
 */
export function PhoneFrame({
  src,
  alt,
  island = true,
  className = "",
}: {
  src: string;
  alt: string;
  /** Dynamic Island over the capture's status bar, where the real one sits. */
  island?: boolean;
  className?: string;
}) {
  const [missing, setMissing] = useState(false);
  return (
    <div
      className={`relative mx-auto w-full max-w-[300px] ${className}`}
      style={{ containerType: "inline-size" }}
    >
      {/* Side buttons: action + volume on the left, side button on the right. */}
      {[
        { side: "left", top: "17%", h: "5%" },
        { side: "left", top: "25%", h: "9%" },
        { side: "left", top: "36%", h: "9%" },
        { side: "right", top: "28%", h: "13%" },
      ].map((b, i) => (
        <span
          key={i}
          aria-hidden
          className="absolute rounded-full"
          style={{
            [b.side]: "-0.9cqw",
            top: b.top,
            height: b.h,
            width: "1.6cqw",
            background: "linear-gradient(90deg, #2a2a2c, #6b6b70 50%, #2a2a2c)",
          }}
        />
      ))}

      {/* Titanium rim */}
      <div
        className="relative"
        style={{
          borderRadius: "17cqw",
          padding: "1.15cqw",
          background: "linear-gradient(145deg, #77777c 0%, #3a3a3d 18%, #1f1f21 50%, #3a3a3d 82%, #6d6d72 100%)",
          boxShadow:
            "0 1.5cqw 3cqw -1cqw rgba(10,10,12,0.35), 0 10cqw 18cqw -8cqw rgba(10,10,12,0.55), inset 0 0 0 0.3cqw rgba(255,255,255,0.06)",
        }}
      >
        {/* Black glass bezel */}
        <div className="relative bg-black" style={{ borderRadius: "15.9cqw", padding: "2.6cqw" }}>
          {/* Screen */}
          <div
            className="relative aspect-[9/19.5] w-full overflow-hidden bg-ink"
            style={{ borderRadius: "13.3cqw" }}
          >
            {missing ? (
              <div className="grid h-full place-items-center px-4 text-center">
                <span className="font-mono text-[10px] text-paper/60">{src.split("/").pop()}</span>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="h-full w-full object-cover object-top"
                onError={() => setMissing(true)}
              />
            )}
            {island && (
              <div
                aria-hidden
                className="absolute left-1/2 -translate-x-1/2 rounded-full bg-black"
                style={{ top: "3.1cqw", height: "8.6cqw", width: "29.5cqw" }}
              />
            )}
            {/* Glass glare: a faint diagonal sheen, top left. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(118deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0) 32%)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * White/silver device frame that hugs the capture's NATURAL aspect: the bezel
 * wraps the screen instead of cropping it into a rigid 19.5:9, so captures
 * with baked status bars render pixel-accurate. No Dynamic Island (the capture
 * already carries its own status bar).
 */
export function PhoneFrameLight({ src, alt }: { src: string; alt: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div
      className="relative mx-auto w-full max-w-[260px] transition-transform duration-300 ease-out will-change-transform hover:-translate-y-1.5"
      style={{ containerType: "inline-size" }}
    >
      <div
        className="relative overflow-hidden shadow-[0_14px_36px_-12px_rgba(22,20,15,0.28)] ring-1 ring-black/[0.08]"
        style={{
          borderRadius: "15.5cqw",
          padding: "3cqw",
          background: "linear-gradient(160deg, #ffffff 0%, #f2f0ec 55%, #e7e4de 100%)",
        }}
      >
        {/* Inner bezel edge highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/80"
          style={{ borderRadius: "15.5cqw" }}
        />
        <div
          className="relative w-full overflow-hidden bg-ink/[0.04] ring-1 ring-black/[0.10]"
          style={{ borderRadius: "12.5cqw" }}
        >
          {missing ? (
            <div className="grid aspect-[9/19] place-items-center px-4 text-center">
              <span className="font-mono text-[10px] text-muted">{src.split("/").pop()}</span>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="block h-auto w-full"
              onError={() => setMissing(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Frameless screen: for assets that are already full-device screen captures
 * (their own status bar baked in). Just a rounded, bordered "screen" so we
 * don't double up the chrome or crop a non-19.5:9 capture.
 */
export function PhoneShot({ src, alt }: { src: string; alt: string }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-[240px] overflow-hidden rounded-[1.9rem] border border-line bg-ink/[0.03] shadow-xl ring-1 ring-black/5 transition-transform duration-300 ease-out will-change-transform hover:-translate-y-1.5">
      {missing ? (
        <div className="grid aspect-[9/19] place-items-center px-4 text-center">
          <span className="font-mono text-[10px] text-muted">{src.split("/").pop()}</span>
        </div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="block h-auto w-full"
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}

/** Grid of phones (frameless by default: rounded screen, no device bezel, shown
 *  at the capture's natural aspect), each with its own step label + descriptor.
 *  `frame="light"` wraps each screen in the white device bezel instead. */
export function PhoneShowcase({
  phones,
  caption,
  framed = false,
  frame = "dark",
  island = true,
  layout = "grid",
}: {
  phones: { src: string; alt: string; step: string; note: string }[];
  caption?: string;
  framed?: boolean;
  /** Bezel style when framed: dark iPhone mock (9:19.5) or light natural-aspect. */
  frame?: "dark" | "light";
  /** Dynamic Island on the dark frame; off for captures with a baked status bar. */
  island?: boolean;
  /** "fan": on wide screens the phones overlap in one row, outer ones tilted back,
   *  with their labels in a row underneath. Below lg it falls back to the grid. */
  layout?: "grid" | "fan";
}) {
  const fan = layout === "fan";
  return (
    <Reveal>
      <figure className="my-12">
        <div className="phone-canvas overflow-hidden rounded-2xl p-5 sm:p-9">
          {/* Three phones sit in a row; four go two by two, then one row when there's room. */}
          {fan && <PhoneFan phones={phones} island={island} />}
          <div
            className={`grid grid-cols-2 items-start gap-x-5 gap-y-9 ${
              phones.length === 4
                ? "lg:grid-cols-4 lg:gap-x-4"
                : // three on a phone: two side by side, the third centred below
                  "sm:grid-cols-3 max-sm:[&>*:last-child:nth-child(odd)]:col-span-2 max-sm:[&>*:last-child:nth-child(odd)]:mx-auto max-sm:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.625rem)]"
            } ${fan ? "lg:hidden" : ""}`}
          >
            {phones.map((p) => (
              <div key={p.src} className="flex flex-col">
                {framed ? (
                  frame === "light" ? (
                    <PhoneFrameLight src={p.src} alt={p.alt} />
                  ) : (
                    <PhoneFrame
                      src={p.src}
                      alt={p.alt}
                      island={island}
                      className="transition-transform duration-300 ease-out hover:-translate-y-1.5"
                    />
                  )
                ) : (
                  <PhoneShot src={p.src} alt={p.alt} />
                )}
              <p className="mt-3.5 text-center font-mono text-[11px] uppercase tracking-widest text-accent">
                {p.step}
              </p>
              <p className="mx-auto mt-1 max-w-[210px] text-center text-[13px] leading-snug text-muted">
                {p.note}
              </p>
            </div>
            ))}
          </div>
        </div>
        {caption && (
          <figcaption className="mt-6 text-center font-mono text-xs text-muted">{caption}</figcaption>
        )}
      </figure>
    </Reveal>
  );
}

/**
 * Wide-screen composition for PhoneShowcase layout="fan": the phones overlap in one
 * row like a product shot, the inner two forward and level, the outer two set back,
 * lower and tilted outward. Labels sit in a matching row underneath so they never
 * collide with the overlap.
 */
function PhoneFan({
  phones,
  island,
}: {
  phones: { src: string; alt: string; step: string; note: string }[];
  island: boolean;
}) {
  const n = phones.length;
  // The inner phones sit side by side with a sliver of space, so neither covers the
  // other's screen; only the outer two tuck behind them.
  const pose = (i: number) => {
    const outer = i === 0 || i === n - 1;
    const tilt = i === 0 ? -5 : i === n - 1 ? 5 : 0;
    const margin = i === 0 ? "0 -4% 0 0" : i === n - 1 ? "0 0 0 -4%" : "0 0.6%";
    return {
      z: outer ? 10 : 20,
      width: outer ? "26%" : "28%",
      margin,
      transform: `translateY(${outer ? "7%" : "0"}) rotate(${tilt}deg)`,
    };
  };
  return (
    <div className="hidden lg:block">
      <div className="flex items-start justify-center px-2 pb-6 pt-2">
        {phones.map((p, i) => {
          const { z, width, margin, transform } = pose(i);
          return (
            <div key={p.src} className="relative" style={{ width, margin, zIndex: z, transform }}>
              <PhoneFrame src={p.src} alt={p.alt} island={island} />
            </div>
          );
        })}
      </div>
      <div className="mt-6 grid gap-x-4" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {phones.map((p) => (
          <div key={p.src}>
            <p className="text-center font-mono text-[11px] uppercase tracking-widest text-accent">{p.step}</p>
            <p className="mx-auto mt-1 max-w-[190px] text-center text-[13px] leading-snug text-muted">{p.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Row of frameless phones with one shared caption - the mobile showcase. */
export function PhoneRow({
  phones,
  caption,
}: {
  phones: { src: string; alt: string }[];
  caption: string;
}) {
  return (
    <Reveal>
      <figure className="my-10">
        <div
          className={`grid items-start gap-6 sm:gap-8 ${
            phones.length === 1
              ? "grid-cols-1"
              : phones.length === 2
                ? "grid-cols-2"
                : "grid-cols-2 sm:grid-cols-3"
          }`}
        >
          {phones.map((p) => (
            <PhoneShot key={p.src} src={p.src} alt={p.alt} />
          ))}
        </div>
        <figcaption className="mt-4 text-center font-mono text-xs text-muted">
          {caption}
        </figcaption>
      </figure>
    </Reveal>
  );
}
