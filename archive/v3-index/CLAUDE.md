# Anton Castro · Portfolio

Personal portfolio for Anton Castro, Design Engineer (San Francisco), live at studioacas.com.
Career goal: Senior/Staff Design Engineer and AI product design roles now; design leadership within 3 years.

## Repo

Remote: `github.com/acaspx/portfolio-chops`, the only repo for the portfolio code. Do NOT push portfolio code to `acaspx/CLabs`.
Anton runs git himself: hand him the commands. Bump the version with `npm version patch --no-git-tag-version`. Never run `npm audit fix --force`.

## Stack

Next.js 15 (App Router) · React 19 · Tailwind CSS 4 (`@theme` tokens in `app/globals.css`) · Motion (`motion/react`) · TypeScript strict.

- `npm run dev` / `npm run build`. The production build must always pass.
- Fonts: Geist + Geist Mono via `next/font/google` (needs network at build), Fraunces via @fontsource; Special Elite (Manifesto) and Allura (About). The Michelangelus font must never be served.

## How the case studies work

Case studies only ever open in a sheet over the homepage, never as a full page.

- `components/cases/<Case>.tsx` holds each case's content and metadata; `components/cases/index.ts` maps slug to content.
- `app/layout.tsx` wraps the `@modal` slot in `components/CaseSheet.tsx`, which stays mounted for the whole visit and is open whenever the URL is `/work/<slug>`.
- Clicked from the site: `app/@modal/(.)work/[slug]` (intercepting route) fills the sheet and the homepage keeps its scroll.
- Direct link or refresh: `app/work/[slug]/page.tsx` renders the homepage and `app/@modal/work/[slug]` fills the sheet. The two routes must keep the same `[slug]` shape for the slot to match.
- Links between cases use `CaseLink`, which asks the sheet to swap content in place (history is replaced, so closing returns home).
- Homepage links to cases record their origin (`lib/case-origin.ts`) so the sheet grows from the clicked row.
- To add a case: add the content file, register it in `components/cases/index.ts`, add its row in `lib/projects.ts`, and its entry in the `NextCase` map in `CaseStudy.tsx`.

## Content rules (credibility)

1. **Canonical facts only.** Never invent metrics, dates or titles; never reuse a metric across companies; never extend a date range. Dates are years only (e.g. "2023 – 2024").
   - Custoria Labs (co-founder, Founding Design Engineer): 2025 – Present. 2× more accurate records, ~90% less loss-and-risk exposure, ~150 users in 90 days.
   - State Affairs: 2026 (role ended Oct 2026). First enterprise contracts (Walmart, DoorDash, trade associations); $70M Series C.
   - Augmedix: 2023 – 2024. +65% engagement in a year; 1→4 products; agentic AI shipped in 4 months; $139M acquisition by Commure (2024).
   - Rocket: 2022 – 2023. −75% client onboarding time, +22% routing to lending bankers, 94% routing accuracy.
2. Confirm client names are cleared before they go live. No model-stack disclosure at employers (Custoria is Anton's own company).
3. Voice: first person, active, plain, concise. No em dashes in prose. Cut slogans and "X, not Y" endings; captions label, they don't repeat the paragraph.

## Visual and motion rules

- Few, precise moves; Emil Kowalski's rules: ease-out curves, scale from ~0.96 (never 0), exits faster than entrances, transform and opacity only.
- Springs and tokens live in `lib/springs.ts`; shared hover in `hooks/use-fluid-hover.ts`.
- Every animation respects `prefers-reduced-motion`. Keep focus states and semantic HTML.
- Phone captures go in `PhoneFrame` (`PhoneChrome`, dark or silver finish; 9:19.5 screens). Crop any capture with baked margins or shadows to the screen first.
- Images in `public/work`; exports go to `source-images/` (gitignored).

## Verifying

Run the type check and a production build. For visual checks, render pages in a headless browser at 1440×900 and 390×844 and look at the case first view, the sheet open/close, and the homepage hover.
