# Anton Castro · Portfolio

The source for [studioacas.com](https://studioacas.com): the portfolio of Anton Castro, Design Engineer. Designed and built in Next.js.

## What's in it

- **The whole site is one board.** A small cluster of tiles steps down the page from left to right: a nameplate, four pieces of work, side projects, experience, GitHub, the time in San Francisco, résumé and email. Each tile is quiet at rest, grows out of its place on hover to show more, and opens into a larger card on click.
- **Case studies live inside their cards.** State Affairs, Custoria, Augmedix and Rocket each open on a headline, one number and a short list of facts. Scrolling moves through the story one picture at a time, and the arrow steps to the next case in the same card. `/work/<slug>` opens the board with that card already open, and back and forward follow along.
- **A nameplate made of lights.** In dark mode the name is spelled on a wall of small lights drawn on a canvas; in Paper mode the same grid becomes a soft grey screen set into the tile, with the name in ink dots and a dark blob that follows the pointer.
- **How I build with AI.** The side-projects card opens into a short write-up of the process: rules in the repo, a contract agents can read, evals as proof, and checks in a real browser.
- **Small working pieces:** the Custoria 3D-scan film, a drag-to-spin 3D Golden Gate Bridge in the San Francisco tile with lights that come on after dark there, a live year of GitHub activity, a slow carousel of side projects, and a menu that lists every card.

Every animation respects `prefers-reduced-motion`.

## Stack

- Next.js 15 (App Router), React 19, TypeScript (strict)
- Plain CSS for the board (`app/board.css`); Tailwind CSS 4 remains for the 404 page and tokens in `app/globals.css`
- A small vanilla engine for the board's behaviour (`lib/board/engine.js`), mounted once from a React component
- three.js for the bridge, loaded only when the San Francisco tile is about to be used
- Fonts: Geist and Geist Mono (text and labels), Commit Mono (the accent word and pull quotes, self-hosted in `public/fonts`)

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
  layout.tsx                 Fonts, metadata, and the board itself (it never remounts)
  page.tsx                   The homepage: nothing to add, the layout renders the board
  work/[slug]/page.tsx       /work/<slug>: page title and 404 only; the engine opens the card
  board.css                  Every style for the board, the cards and the sheet
components/
  Board.tsx                  The board's markup, rendered on the server
lib/
  board/engine.js            Behaviour: sheet, case stories, menu, nameplate, film, carousel, bridge
  board/meta.ts              Page titles and descriptions for /work/<slug>
  github.ts                  Reads a year of GitHub activity, refreshed daily; falls back to a plain link
public/board/                Images and the film used by the board
archive/
  README.md                  How to run earlier versions, and the commit for each stage of the year
  v3-index/                  The previous index-style site, complete and runnable on its own
```

`archive/` is a record. It is not built, type-checked or deployed with the site.

## Credits

The idea of a personal site as a grid of live widgets owes a debt to [dousanmiao.com](https://dousanmiao.com). In the earlier site (`archive/v3-index`), the fluid hover highlight and motion tokens were adapted from [Fluid Functionalism](https://www.fluidfunctionalism.com) by @micka_design.
