# Archive

Earlier versions of the portfolio, kept so they can be run and recorded. Nothing in this folder is built, type-checked, scanned by Tailwind or deployed with the live site (`tsconfig.json`, `app/globals.css` and `.vercelignore` each exclude it).

## v3-index

The index-style site that was live until 9 December 2026: floating nav, mosaic nameplate, and long-form case studies opening in a sheet. It is an exact copy of the `v3-index` tag (commit `c0373ef`), with its own `package.json`, lockfile and images, so it runs on its own:

```bash
cd archive/v3-index
npm install
npm run dev -- -p 3001      # http://localhost:3001
```

Next prints a "multiple lockfiles" warning because the folder sits inside another project; it is harmless. Its `node_modules` and `.next` are ignored by its own `.gitignore`. Do not edit it; it is a record.

## The rest of the year

Every earlier state is in git. These are the last commits of each stage, described from the commit log:

| When (2026) | The site at that point | Commit |
| --- | --- | --- |
| 10 Jun | First version: home, State Affairs and Augmedix case studies | `d963801` |
| Jun | Card landing, asterisk mark and cursor, Fraunces name, pixel-heart footer | `aec2a18` |
| Jul to Aug | Floating nav pill, textured case canvases, build-loop diagram in the hero | `0ee4ce1` |
| Early Oct | Bottom nav and profile card, sticker work cards | `ca74397` |
| Oct | Index format, subway mosaic nameplate, About card deck, manifesto card | `818f342` |
| Nov to 1 Dec | White index, case studies in a sheet, Custoria film | `c0373ef` (tag `v3-index`, the folder above) |
| 9 Dec on | The board | `main` |

To run any of them without touching the working copy, check it out beside the repo:

```bash
git worktree add ../portfolio-jun aec2a18
cd ../portfolio-jun && npm install && npm run dev -- -p 3002
# when finished
cd - && git worktree remove ../portfolio-jun
```

Only `v3-index` has been re-run since it was archived. An older stage may need a small fix to start, for example a service it called that no longer answers.
