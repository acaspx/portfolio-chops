import Image from "next/image";
import Reveal from "@/components/Reveal";
import MaskReveal from "@/components/MaskReveal";
import FadeImage from "@/components/FadeImage";
import AppStoreBadge from "@/components/AppStoreBadge";
import CaseLink from "@/components/CaseLink";
import { ToolIcons, type ToolName } from "@/components/ToolIcons";
import type { CSSProperties, ReactNode } from "react";

/** Per-case dark, tinted canvas gradients for in-body case images. */
export type CaseTone = "navy" | "indigo" | "charcoal" | "violet" | "custoria" | "sage";
const CANVAS: Record<CaseTone, string> = {
  navy: "#20293f url('/textures/case-navy.jpg') center/cover",
  // State Affairs: a moody sage cloud, recolored from the product's green accent.
  sage: "#16261d url('/textures/case-sage.jpg') center/cover",
  // Augmedix: the same light purple wash used behind the phone mocks, so the
  // in-body case images sit on one calm surface instead of the dark texture.
  indigo:
    "radial-gradient(85% 85% at 85% 12%, rgba(45,45,92,0.11), transparent 60%), linear-gradient(135deg, #efeffb, #e6e7f7 55%, #f1ecf6)",
  charcoal: "#211c19 url('/textures/case-charcoal.jpg') center/cover",
  violet: "#2c2142 url('/textures/case-violet.jpg') center/cover",
  // Custoria: a soft navy-accent cloudy gradient (dark app screens pop on it).
  custoria: "#dfe3ec url('/work/cu-canvas.jpg') center/cover",
};

/** Softer, light per-case gradients for the phone showcases (device frames and
 *  frameless shots read best on a light wash rather than the dark canvas). */
const PHONE_CANVAS: Record<CaseTone, string> = {
  navy: "radial-gradient(85% 85% at 85% 12%, rgba(30,42,68,0.10), transparent 60%), linear-gradient(135deg, #eef1f7, #e7edf6 55%, #efedf5)",
  indigo: "radial-gradient(85% 85% at 85% 12%, rgba(45,45,92,0.11), transparent 60%), linear-gradient(135deg, #efeffb, #e6e7f7 55%, #f1ecf6)",
  charcoal: "radial-gradient(85% 85% at 12% 88%, rgba(120,60,45,0.10), transparent 60%), linear-gradient(135deg, #f4f1ec, #efe8e1 55%, #f3ede9)",
  violet: "radial-gradient(85% 85% at 85% 88%, rgba(120,80,150,0.12), transparent 60%), linear-gradient(135deg, #f3ecfa, #eae1f4 55%, #f6ecf1)",
  custoria: "#dfe3ec url('/work/cu-canvas.jpg') center/cover",
  sage: "radial-gradient(85% 85% at 85% 12%, rgba(40,70,55,0.10), transparent 60%), linear-gradient(135deg, #eef3ee, #e6efe8 55%, #eff3ed)",
};

/** App Store download link + badge, shared by the rail and mobile header. */
function AppStoreLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Download on the App Store"
      className="inline-block transition-transform hover:scale-[1.03] active:scale-[0.98]"
    >
      <AppStoreBadge className="h-10 w-auto" />
    </a>
  );
}

type LiveSite = { href: string; label: string; image?: string };

/** "Visit the live product" link with an optional preview thumbnail. */
function LiveSiteLink({ site }: { site: LiveSite }) {
  return (
    <div>
      <p className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-muted">
        Live product
      </p>
      <a href={site.href} target="_blank" rel="noopener noreferrer" className="group block">
        {site.image && (
          <div className="overflow-hidden rounded-lg border border-line bg-ink/[0.03]">
            <Image
              src={site.image}
              alt=""
              width={640}
              height={400}
              sizes="(max-width: 768px) 90vw, 320px"
              // Remote previews (a company's own share image) come from hosts
              // the image optimizer isn't configured for, so it refuses them
              // and the card shows a broken image. Serve those as-is.
              unoptimized={site.image.startsWith("http")}
              className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <span className="link-line mt-2.5 inline-block text-sm">{site.label} ↗</span>
      </a>
    </div>
  );
}

/** Inline highlight for the numbers and outcomes recruiters scan for. */
export function Hi({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-accent">{children}</span>;
}

/**
 * Real case study image (file must exist in public/). Defaults to a 16:9 box;
 * pass the image's real width/height for any non-16:9 export so it renders at
 * its natural aspect instead of being squished.
 */
export function CaseImage({
  src,
  alt,
  caption,
  width = 1920,
  height = 1080,
  plain = false,
  href,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  /** The case's opening screen: load it right away, not when scrolled to. */
  priority?: boolean;
  /** Makes the image a link out (e.g. a news preview opening the article). */
  href?: string;
  /** Transparent-background art: no card chrome (ring/shadow), sits directly on the canvas. */
  plain?: boolean;
}) {
  const image = (
        <FadeImage
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          sizes="(max-width: 832px) 100vw, 768px"
          className={
            plain
              ? "relative z-[1] h-auto w-full"
              : "relative z-[1] h-auto w-full rounded-lg shadow-2xl ring-1 ring-black/25"
          }
        />
  );
  return (
    <figure className="my-6">
      <div className="case-canvas overflow-hidden rounded-2xl p-4 sm:p-8">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="block transition-transform duration-300 hover:scale-[1.01]"
          >
            {image}
          </a>
        ) : (
          image
        )}
      </div>
      <figcaption className="mt-2.5 font-mono text-xs text-muted">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="link-line hover:text-ink">
            {caption} ↗
          </a>
        ) : (
          caption
        )}
      </figcaption>
    </figure>
  );
}

type Meta = { label: string; value: string };

/** Vertical details list used in the sticky rail and the mobile header block. */
function DetailsList({ meta }: { meta: Meta[] }) {
  return (
    <dl className="space-y-5">
      {meta.map((m) => (
        <div key={m.label}>
          <dt className="font-mono text-[11px] uppercase tracking-widest text-muted">
            {m.label}
          </dt>
          <dd className="mt-1.5 text-sm leading-snug text-ink/90">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * Two-column case body: scrolling content on the left, a persistent details
 * rail on the right that sticks through the whole read. Below lg the rail
 * collapses into a static block beneath the title. Each case opens on a product
 * screen right after its lead, so title, stats and product share the first view.
 */
export function CaseLayout({
  company,
  title,
  meta,
  appStore,
  liveSite,
  tone = "navy",
  children,
}: {
  company: string;
  title: string;
  meta: Meta[];
  appStore?: string;
  liveSite?: LiveSite;
  tone?: CaseTone;
  children: ReactNode;
}) {
  return (
    <div
      className="mx-auto max-w-5xl px-4 sm:px-6 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14"
      style={
        {
          "--case-canvas": CANVAS[tone],
          "--phone-canvas": PHONE_CANVAS[tone],
        } as CSSProperties
      }
    >
      {/* Main scrolling column */}
      <div className="min-w-0">
        <header className="pt-10 pb-7">
          <MaskReveal>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">{company}</p>
          </MaskReveal>
          <MaskReveal className="mt-4" delay={0.08}>
            <h1 className="max-w-[46rem] text-4xl sm:text-5xl font-medium tracking-tight leading-[1.12]">
              {title}
            </h1>
          </MaskReveal>
          {/* Mobile-only details, folded into one line under the title so the hook,
              stats and opening product screen still reach the first view. */}
          <details className="group mt-6 border-y border-line lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between py-3 font-mono text-[11px] uppercase tracking-widest text-muted [&::-webkit-details-marker]:hidden">
              Role, timeline &amp; scope
              <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4 transition-transform duration-200 ease-out group-open:rotate-180">
                <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <div className="pb-6 pt-2">
            <DetailsList meta={meta} />
            {appStore && (
              <div className="mt-7">
                <AppStoreLink href={appStore} />
              </div>
            )}
            {liveSite && (
              <div className="mt-7">
                <LiveSiteLink site={liveSite} />
              </div>
            )}
            </div>
          </details>
        </header>
        {children}
      </div>

      {/* Persistent details rail (lg+) */}
      <aside className="hidden lg:block pt-10">
        <div className="sticky top-28 border-l border-line pl-6">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-widest text-accent">
            Details
          </p>
          <DetailsList meta={meta} />
          {appStore && (
            <div className="mt-8">
              <AppStoreLink href={appStore} />
            </div>
          )}
          {liveSite && (
            <div className="mt-8">
              <LiveSiteLink site={liveSite} />
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

/**
 * Case opener built for the 10-second skim: one hook sentence stating
 * outcome + stakes, then a row of 3 big scannable stats. Sits at the top of
 * the case, above the first section.
 */
export function CaseLead({
  hook,
  stats,
}: {
  hook: string;
  stats: { value: string; label: string }[];
}) {
  return (
    <div className="max-w-[44rem] border-b border-line pb-9">
      <MaskReveal>
        <p className="text-xl font-medium leading-snug tracking-tight text-ink/90 sm:text-2xl">
          {hook}
        </p>
      </MaskReveal>
      {/* Three across at every width: stacked on a phone they pushed the opening
          product screen out of the first view. */}
      <Reveal delay={0.15} className="mt-7 grid grid-cols-3 gap-x-4 sm:flex sm:flex-wrap sm:gap-x-10 sm:gap-y-5">
        {stats.map((s) => (
          <div key={s.label} className="min-w-0">
            <div className="text-[1.6rem] font-medium leading-none tracking-tight text-accent sm:text-[2.5rem]">
              {s.value}
            </div>
            <div className="mt-1.5 max-w-[12rem] font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px] sm:tracking-widest">
              {s.label}
            </div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

/**
 * "How it's built": the 10-second answer to "did he build it, and with what?"
 * Sits right under the opening screen. Rows without facts are left
 * out rather than padded; `clip` takes a short screen recording when there is one.
 */
export function HowBuilt({
  built,
  stack,
  clip,
}: {
  built: ReactNode;
  /** Tools, shown as app icons. */
  stack?: ToolName[];
  clip?: { src: string; poster: string; label: string };
}) {
  const rows: { k: string; v: ReactNode }[] = [
    { k: "I built", v: built },
    ...(stack?.length ? [{ k: "Stack", v: <ToolIcons tools={stack} /> }] : []),
  ];
  return (
    <Reveal>
      <section aria-label="How it's built" className="my-8 max-w-[44rem] rounded-xl bg-ink/[0.02] p-5 sm:p-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-accent">How it&apos;s built</p>
        <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-[6rem_minmax(0,1fr)]">
          {rows.map((r) => (
            <div key={r.k} className="contents">
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted sm:pt-[3px]">{r.k}</dt>
              <dd className="-mt-2 text-[15px] leading-relaxed text-ink/85 sm:mt-0">{r.v}</dd>
            </div>
          ))}
        </dl>
        {clip && (
          <video
            src={clip.src}
            poster={clip.poster}
            aria-label={clip.label}
            className="mt-5 w-full rounded-lg ring-1 ring-ink/10"
            autoPlay
            muted
            loop
            playsInline
          />
        )}
      </section>
    </Reveal>
  );
}

export function Section({
  id,
  kicker,
  title,
  children,
}: {
  id?: string;
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-10 scroll-mt-28">
      <div className="max-w-[44rem]">
        {/* Headers rise in behind a mask; body copy stays present for scanning. */}
        <MaskReveal>
          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">{kicker}</p>
        </MaskReveal>
        <MaskReveal className="mt-3" delay={0.07}>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">{title}</h2>
        </MaskReveal>
        <div className="mt-5 space-y-5 text-[17px] leading-relaxed text-ink/85">{children}</div>
      </div>
    </section>
  );
}

/** Scannable key-points list: accent-dot bullets for distilling a section. */
export function KeyPoints({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Visible placeholder for content/images only Anton can supply. */
export function Todo({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-accent/50 bg-accent/5 px-5 py-4 font-mono text-sm text-accent">
      TODO - {children}
    </div>
  );
}

export function ImageSlot({ caption }: { caption: string }) {
  return (
    <figure className="my-6">
      <div className="aspect-[16/10] w-full rounded-lg border border-dashed border-line bg-ink/[0.03] grid place-items-center">
        <span className="font-mono text-xs text-muted px-6 text-center">
          image slot - {caption}
        </span>
      </div>
      <figcaption className="mt-2 font-mono text-xs text-muted">{caption}</figcaption>
    </figure>
  );
}

/**
 * Every case, keyed by slug, so a NextCase call site only names where it goes.
 * Keeps the preview's title, meta, art and canvas from drifting out of sync
 * with the case page they point at.
 */
const CASES: Record<
  string,
  {
    title: string;
    company: string;
    src: string;
    alt: string;
    tone: CaseTone;
    /** Art already composed on the case canvas (no card edge or shadow around it). */
    plain?: boolean;
  }
> = {
  "state-affairs": {
    title: "From a chatbot that answers to an agent that does the job",
    company: "State Affairs",
    src: "/work/sa-360-overview.png",
    alt: "A generated 360° View: a briefing, an active-states map, and insight cards",
    tone: "sage",
  },
  augmedix: {
    title: "Scaling AI clinical documentation from one product to four",
    company: "Augmedix",
    src: "/work/ax-hca-pilot.jpg",
    alt: "Two HCA emergency clinicians reviewing an AI-drafted note on Augmedix Go ED",
    tone: "indigo",
  },
  rocket: {
    title: "Designing Liv, Rocket's conversational AI",
    company: "Rocket",
    src: "/work/rk-parity.png",
    alt: "Rocket onboarding as a web form and as a conversation with Liv",
    tone: "charcoal",
  },
  custoria: {
    title: "Founding Custoria: a digital vault for what people value most",
    company: "Custoria Labs",
    // Transparent background, so the phones sit straight on the case canvas.
    src: "/work/cu-preview-v2-clear.png",
    alt: "The latest Custoria iOS app: the 3D Object Scan, an item record for a citrine ring, and My Vault",
    tone: "custoria",
    plain: true,
  },
};

/**
 * End-of-case preview of the next case: a dark title band over the case's own
 * canvas and hero art, the whole block one link.
 */
/** Canvases light enough that the preview text has to flip to ink. */
const LIGHT_TONES = new Set<CaseTone>(["indigo", "custoria"]);

export function NextCase({ slug }: { slug: keyof typeof CASES }) {
  const c = CASES[slug];
  const light = LIGHT_TONES.has(c.tone);
  const muted = light ? "text-muted" : "text-paper/50";

  return (
    <section className="mt-16 border-t border-line">
      <CaseLink href={`/work/${slug}`} className="group block">
        <div
          className={`overflow-hidden px-6 py-9 sm:px-10 sm:py-11 ${
            light ? "text-ink" : "text-paper"
          }`}
          style={{ background: CANVAS[c.tone] }}
        >
          <div className="mx-auto max-w-5xl">
            <p className={`font-mono text-[11px] uppercase tracking-widest ${muted}`}>Next</p>
            <h2 className="mt-2 max-w-3xl text-2xl font-medium tracking-tight text-balance sm:text-[2rem] sm:leading-[1.15]">
              {c.title}
              <span
                aria-hidden
                className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-2"
              >
                &rarr;
              </span>
            </h2>
            <p className={`mt-2.5 font-mono text-[11px] uppercase tracking-widest ${muted}`}>
              {c.company}
            </p>
            <FadeImage
              src={c.src}
              alt={c.alt}
              width={1920}
              height={1080}
              sizes="(max-width: 704px) 100vw, 672px"
              className={`mx-auto mt-8 h-auto w-full max-w-2xl transition-transform duration-500 ease-out group-hover:scale-[1.012] sm:mt-9 ${
                c.plain ? "" : "rounded-lg shadow-2xl ring-1 ring-black/25"
              }`}
            />
          </div>
        </div>
      </CaseLink>
    </section>
  );
}
