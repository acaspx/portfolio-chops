# Anton Castro · Portfolio

The source for [studioacas.com](https://studioacas.com): the portfolio of Anton Castro, Design Engineer. Designed and built by hand in Next.js, Tailwind CSS and Motion.

## What's in it

- **An index-style homepage.** A tile-mosaic nameplate, then quiet rows of work, side projects and experience. The right-hand column carries the result, not the date. Rows share one sliding hover highlight, and the work rows show a preview beside the list (an image, or a silent clip for Custoria).
- **Case studies in a sheet over the homepage.** A case never takes over the screen. It opens in a sheet that grows from the row you clicked, scrolls from anywhere on screen, and closes back to where you were. "Next" swaps the case inside the same sheet. A direct link or refresh of `/work/<slug>` renders the homepage with that case's sheet already open.
- **Four case studies:** State Affairs, Augmedix, Rocket and Custoria. Each opens on a product screen with its title and stats in the first view, followed by a short "How it's built".
- **Interactive pieces built for the cases:** the State Affairs agent stack and legislative ladder, the Custoria share-permissions demo, a scroll-driven vault walkthrough, and CSS iPhone mocks in two finishes.
- **A floating bottom nav** with a sliding active indicator and a magnetic hover, plus an About overlay, a Work overlay and a profile card.

Every animation respects `prefers-reduced-motion`.

## Stack

- Next.js 15 (App Router, parallel and intercepting routes), React 19, TypeScript (strict)
- Tailwind CSS 4, with tokens in `app/globals.css` under `@theme`
- Motion (`motion/react`) for springs, layout and presence animations
- Fonts: Geist and Geist Mono (body and labels), Fraunces (serif accents); Special Elite and Allura for two small moments

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build; it must pass before every push
```

`next/font` downloads the Google fonts at build time, so the build needs network access. The site deploys on Vercel from `main`.

## Structure

```
app/
  page.tsx                       Homepage: nameplate, lede, Work / What's more? / Experience
  layout.tsx                     Nav, footer, cursor, and the case sheet around the @modal slot
  template.tsx                   Route fade (skipped for case URLs)
  work/[slug]/page.tsx           A direct /work/<slug> visit: renders the homepage underneath
  @modal/(.)work/[slug]/page.tsx A case opened from the site (intercepted route)
  @modal/work/[slug]/page.tsx    A case reached by a direct link or refresh
components/
  cases/                         The four case studies, plus index.ts (slug -> content, metadata)
  CaseSheet.tsx                  The sheet: open/close motion, scroll lock, focus, in-place "Next"
  CaseStudy.tsx                  Case primitives: CaseLayout, CaseLead, Section, CaseImage, HowBuilt, NextCase
  CaseLink.tsx, CaseVideo.tsx    Case-to-case links; silent looping clips
  PhoneFrame.tsx                 CSS iPhone chrome (dark or silver) and the PhoneShowcase grid/fan
  IndexSection.tsx               Homepage rows, hover previews, phone galleries
  BottomNav.tsx                  Floating nav, sliding indicator, magnetic hover
  ...                            AgentStack, LegislativeLadder, ShareDemo, VaultProcess, CaptureJourney, etc.
hooks/use-fluid-hover.ts         Shared hover highlight (after Fluid Functionalism)
lib/projects.ts                  Homepage rows: labels, results, previews
lib/springs.ts                   Motion tokens
lib/case-origin.ts, route-fade.ts  Sheet helpers
```

## Credits

The fluid hover highlight and motion tokens are adapted from [Fluid Functionalism](https://www.fluidfunctionalism.com) by @micka_design. The nav's magnetic hover is after [aaronli.co](https://www.aaronli.co).
