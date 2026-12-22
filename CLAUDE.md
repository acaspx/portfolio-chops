# Anton Castro · Portfolio

Personal portfolio for Anton Castro, Design Engineer (San Francisco), live at studioacas.com.
Career goal: Senior/Staff Design Engineer and AI product design roles now; design leadership within 3 years.

## Repo

Remote: `github.com/acaspx/portfolio-chops`, the only repo for the portfolio code. Do NOT push portfolio code to `acaspx/CLabs`.
Anton runs git himself: hand him the commands. Bump the version with `npm version patch --no-git-tag-version`. Never run `npm audit fix --force`. `package.json` has an override that makes Next use the project's patched `postcss` instead of its own pinned copy; remove the override when moving to Next 16.

## Stack

Next.js 15 (App Router) · React 19 · TypeScript strict · plain CSS for the board (`app/board.css`) · Tailwind CSS 4 for the 404 page and tokens (`app/globals.css`) · three.js (pinned to 0.149.0; the bridge's lighting depends on it).

- `npm run dev` / `npm run build`. The production build must always pass.
- Fonts: Geist + Geist Mono via `next/font/google` (needs network at build), Commit Mono self-hosted from `public/fonts` (Fraunces is gone). The Michelangelus font must never be served.

## How the site works

The whole site is one board of tiles. Tiles peek on hover (CSS) and open into a sheet on click.

- `components/Board.tsx` is the markup, rendered on the server from the root layout. It lives in the layout so it never remounts.
- `lib/board/engine.js` is the behaviour, mounted once from `Board`. It is plain DOM code: the sheet (it grows from the clicked tile), the scrolling case stories, the menu, the LED nameplate, the film, the carousel and the 3D bridge. three.js is imported only when the SF tile is about to be used.
- `app/board.css` holds every style. Its class names are short and global (`.cell`, `.m`, `.lab`); do not reuse them elsewhere, and do not name a board class after a Tailwind utility (`.grid` once broke the 404 page).
- Each point inside a case step has a two-tone glyph (`GLYPH` in the engine: Phosphor Icons, duotone weight, MIT). Its line and tint take the case's two icon colours, `--i1` and `--i2`, set beside the gradients in `board.css`. Pick a glyph that names the thing, and add its two paths to `GLYPH` when a new point needs one. The AI practice uses dot-grid marks instead (`DOT` in the engine: 15 by 15 bitmaps drawn for this site).
- Case content is the `cases` array in the engine: one step per picture, each with a kicker, a headline, one line, and either points or numbers. The first step of each case also carries the details list. A step can point to a source: `link: [label, url]` adds a text link, and `M.card(key, url, alt)` makes the picture open the same page. Only link to pages Anton has named.
- While the page is idle the work tiles take turns opening (class `.demo`, same look as hover but the other tiles barely dim). Any pointer move, key or scroll hands the board back; it resumes after five quiet seconds. Desktop only, and off under reduced motion.
- The What's more card has a "My AI process" button. It makes the card taller and shows the write-up (`PROCESS` in the engine) beneath the three projects, which keep their full size and scroll with it. Each area has a dot-grid mark, a label and one line; there are no numbers and no "In practice" lines. It is written as a general practice in the present tense, and every line must be true of work already shipped.
- The About card has a small "+ Info" pill under the headline (its plus turns to a cross while open). It grows the card and opens the bio (`BIO` in the engine), which scrolls on its own. A word written as `[Word|key]` shows a small card from `TIPS` (a picture from the `A` map, a name and one line) that trails the pointer; on touch a tap shows it. The bio is the one place written in the third person, with a dry, personal tone; it still follows the content rules below (facts Anton has given, nothing invented).
- On phones there is no hover, so scroll does its job: the tile nearest the middle of the screen gets `.focus` (work tiles open and close with it) and `.seen` (the GitHub grid, the bridge and the experience rows play once and stay). Tiles have fixed heights on phones so nothing shifts while scrolling. The bridge is the drawn version there; three.js never loads on a phone.
- `/work/<slug>` is the board with that card open. `app/work/[slug]/page.tsx` only supplies metadata and the 404; the engine reads the address, and uses `history.pushState` when a card opens and `history.back()` when it closes.
- The nameplate is one canvas (`#led`) in both themes: coloured lights in dark, and in Paper a grey dot screen set into the tile like a small device, with ink dots for the name and a soft blob under the pointer. The name keeps the same two stacked lines in both.
- Project cards use the same three-bloom pattern in both themes. Dark uses each product's colours on a dark base. Paper uses the same product's colours made light: the main colour unchanged, a tint of it as the base, and the product's second colour pale as the glow. Do not swap in colours that are not from the product. In Paper the figure at the bottom of a tile is ink at rest and white when the media covers it, a fixed patch of the main colour sits under the white label because the bloom follows the pointer, and phones fade unfocused tiles less (0.92) so labels stay readable.
- State Affairs' agent layers (`M.layers`) are three square tiles in a row: an animated wireframe cube and one word inside, the phrase under each. The cubes are `CUBE` in the engine, redrawn from the old site's `StackIcons`: one shared shell, one moving part each (rays for Shape, a circling pulse for Reason, a falling pulse and a lit floor for Ground), nothing rotates, motion pauses off-step and rests finished under reduced motion. Dark uses opaque paper tiles with ink; Paper uses dark glass tiles with white.
- In Paper the card panes are light, so anything set straight on a pane must not be white: the pull quote sits on a pale veil in ink. Check every step of every card in Paper after changing pane colours.
- Pictures in a card: `hydrate` gives every picture its address when the card opens, the landing step first. A layer whose picture has not arrived gets `.wait` (frames hidden, the four-dot mark turning); a picture that fails is retried once, then the layer gets `.fail` and says so. `warm(i)` fetches a case ahead of time: all of it when its tile is pointed at, focused or touched, and the first two pictures of every case once the board is idle (not for visitors with data saver on). Never leave a pane able to sit empty.
- Browser frames in a card run off the pane's right edge by default (a close crop of the screen). `M.browser(key, true)` adds `.whole`: the full screen fits inside the pane, centred. State Affairs' Outcome step uses it for the 50 State View (`sa-privacy.jpg`), cut from `portfolio-review/sa-360-chat.png` without the chat panel (crop starts at x 402) and lightly sharpened. Keep such pictures under twice the width they are drawn at on a Retina screen, or Chrome softens them.
- One decision per case: a step with the kicker "The call" and a `call` list of three rows, always "Instead of", "It cost", "It led to", one line each, drawn as a plain `.pts` list. Only facts Anton has confirmed go in it. With a `call` list and a figure on the same step, keep the paragraph to two lines or the figure runs under the page controls. Custoria has one; the other three cases are waiting on his answers.
- A step can carry `by: [label, [names]]`: a labelled row of the same company chips the first step uses (State Affairs' Outcome: "Adopted by"). A figure straight after it is ruled off as its own section.
- About card: the links are a row of marks (`.iconrow`): LinkedIn, GitHub, email, a dot, then ChatGPT and Claude, which open those apps with one question about Anton typed in (`ASK`). LinkedIn (`public/board/in-bug.png`) and ChatGPT (`CHATGPT`) come from official files Anton supplied; never redraw them. No résumé link here: the board's Résumé button is the way to it. The colophon (Technology rows only; no typography section) always shows and has no control of its own; "+ Bio" / "− Bio" is the only thing that opens, and the bio opens above the colophon in the same scroller (`#ascroll`). Every colophon line must be true of the repo: update the versions when they change, and add a row only for something the site really uses.
- Type: Geist and Geist Mono (next/font), plus Commit Mono, self-hosted from `public/fonts` under the SIL Open Font License (licence text beside the files): bold italic for the one accent word ("trust"), italic for pull quotes. Fraunces is no longer used anywhere; the 404 page's serif is the system one.
- Idle cost: the nameplate canvas draws at about 30 frames a second, at full rate only under the pointer, and stops entirely while a card is open or it is off screen (`wakeLed` restarts it). The tile gradients drift every other frame unless a pointer is on a tile. Keep both; an always-on full-rate loop here costs a fifth of a core.
- The card is a modal dialog: it takes focus itself when it opens, has an `aria-label` per card, and everything behind it (`#main`, menu button, menu, theme switch) is `inert` until it closes. Space turns the page only from the card itself; on a focused button or link it presses that control. Opening a card while another is still closing cancels the first one's clean-up (`closeT`), which used to hide the new card and leave the blur on.
- Email me and Résumé are glass in both themes: frosted white glass for Email me in dark, and clear glass for both in Paper (bright rim and top highlight, a hairline and a soft shadow so it holds on the white page). In Paper, under the pointer both go frosted black glass with white text, the mirror of dark mode's light fill: the dark tint is the sixth inset shadow in the list, clear at rest, so it fades in (a gradient cannot); keep the resting and hover shadow lists the same length and order. With reduced transparency they fall back to solid paper.
- `lib/github.ts` reads the public contributions page once a day. If that fails the tile becomes a plain link. Never hard-code activity data.
- Images and the film are in `public/board`, referenced by key from the `A` map at the top of the engine.
- The earlier index-style site is kept in `archive/v3-index`, a runnable copy of the `v3-index` tag with its own `package.json` and images. It is a record for reference and screen recording: do not edit it, import from it, or let the build see it (`tsconfig.json` excludes it, `app/globals.css` has `@source not`, `.vercelignore` keeps it out of deploys). `archive/README.md` lists the commit for each earlier stage of the site.
- To add a case: add its tile to `WORK` in `Board.tsx`, its entry to `cases` in the engine (with a `slug`), a gradient class in `board.css`, its images to `public/board` and the `A` map, and its slug to `lib/board/meta.ts` and `app/sitemap.ts`.

## Content rules (credibility)

1. **Canonical facts only.** Never invent metrics, dates or titles; never reuse a metric across companies; never extend a date range. Dates are years only (e.g. "2023 – 2024").
   - Custoria Labs (title: Founding Design Engineer; Anton co-founded it): 2025 – Present. 2× more accurate records, ~90% less loss-and-risk exposure, +300 users to date (Dec 2026; it was ~150 in the first 90 days, so do not pair the 300 with "in 90 days"). iOS, B2C. Tools: Swift, SwiftUI, Xcode, GitHub CI/CD, Figma, Claude, Codex.
   - State Affairs (Senior Product Designer): 2026 (role ended Oct 2026). Used by DoorDash, Walmart, eBay, Mastercard and McDonald's; first enterprise contracts; $70M Series C. Stack: React, TypeScript. Web and mobile, B2B.
   - Augmedix: 2023 – 2024. +65% engagement in a year; 1→4 products; agentic AI shipped in 4 months; $139M acquisition by Commure (2024); pilot to 3,000+ clinicians across HCA, Sutter Health and UCSF in twelve months; the first ambient documentation product for emergency medicine. Stack: Figma, Storybook, shadcn/ui, Vellum, Google Med-PaLM. Web and iPhone, B2B.
   - Rocket: 2022 – 2023. −75% client onboarding time, +22% routing to lending bankers, 94% routing accuracy, +40% engagement, ~38% onboarding drop-off before Liv. Stack: Figma, Voiceflow, IBM Watson, Mixpanel (research and metrics). Web and mobile, B2B.
2. Confirm client names are cleared before they go live. Tools and models named at employers are limited to the Stack lists above, which Anton approved in Dec 2026; do not add others.
   - Titles match the résumé (`public/resume.pdf`). Change both together or neither.
3. Voice: first person, active, plain, concise. No em dashes in prose. Cut slogans and "X, not Y" endings; captions label, they don't repeat the paragraph.

## Visual and motion rules

- Few, precise moves: ease-out curves, scale from ~0.96 (never 0), exits faster than entrances. Transform and opacity only, with one exception: a tile's hover growth animates width and height on a contained, absolutely positioned element so its contents can reflow.
- Every animation respects `prefers-reduced-motion`. Keep focus states and semantic HTML.
- Small muted labels must keep at least 4.5:1 contrast against their tile in both themes.
- Phone captures go in the `.phone > .rail > .screen` frame (titanium rail, thin bezel, island). Crop any capture with baked margins or shadows to the screen first.
- Board images go in `public/board`; exports go to `source-images/` (gitignored).

## Verifying

Run the type check and a production build. Everything in `app/`, `components/` and `lib/` is live code: if a file stops being imported, delete it rather than leaving it beside the board. For visual checks, render the site in a headless browser at 1440×900 and 390×844 and look at: the board at rest, each tile's hover, a case card (first view, scrolling a step, next case, close), a direct `/work/<slug>` link, the menu, Paper mode, and a missing URL for the 404.
