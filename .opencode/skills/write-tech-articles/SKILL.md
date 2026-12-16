---
name: write-tech-articles
description: >-
  Use when writing a long-form technical or scientific article for a Next.js site from
  supplied sources (PDF, PPTX, notes, images). Covers extracting and fact-checking source
  material, flagging inaccuracies, structuring beginner-friendly explanations, building
  interactive React "lab" components, converting illustrations to optimized WebP with
  honest captions, adding the article to listings, QA-ing the result, and recording
  sources and editorial notes. Also use when adding an interactive explainer or deep dive
  to an existing blog or portfolio.
---

# Writing interactive technical articles

A repeatable workflow for turning supplied documents (PDF/PPTX + images) into a polished,
accurate, interactive article on a Next.js site. Derived from building
"The Riemann Hypothesis: The Mystery Hidden in Prime Numbers" in Animephiliac.

## 1. Inspect the project before writing anything

- Find the site root (`package.json`, `src/app`, `src/components`), design tokens
  (`globals.css`, Tailwind theme), and existing article plumbing:
  listing page, `[slug]` page, data file (e.g. `src/data/articles.ts`), sitemap.
- Read `AGENTS.md` and any framework-specific agent rules. **If the repo uses a newer
  Next.js, read the relevant docs in `node_modules/next/dist/docs/` before coding** —
  APIs and conventions may differ from what you remember.
- Note how existing pages compose `Header`, `Footer`, `Section`, `Container`, light/muted
  section variants, and the fixed-header offset (anchors need `scroll-mt-*`; heroes need
  top padding such as `pt-28`).
- List scripts in `package.json` (`lint`, `typecheck`, `build`) and plan to run all three.

## 2. Extract the source material

- Put temporary outputs outside the repo or delete them at the end. Typical tools:
  - PDF text: `pypdf` (`PdfReader`) or `pdftotext`.
  - PPTX text **and speaker notes**: `python-pptx` (iterate slides, shapes, and
    `slide.notes_slide.notes_text_frame`).
  - Images: extract from PDF pages (`pypdf` page.images) or the PPTX/media folder.
- On Windows bash set `PYTHONIOENCODING=utf-8` so Unicode (ζ, ½, ×, Greek) prints cleanly.
- Make a contact sheet of all images (Pillow grid + index labels) and inspect every one.
  AI-generated illustrations often contain **garbled equations or labels** — note which
  are usable and which must be skipped, and never rely on text inside an illustration for
  mathematical claims.

## 3. Verify facts and fix the sources

- Treat supplied documents as a narrative guide, not gospel. For every date, name,
  theorem, formula, constant, and number, verify against primary/expert sources
  (institute pages, arXiv papers, official announcements, textbooks) and keep the URLs.
- **Check the current status of any "open problem" claim.** If the sources predate a
  major development, keep the historical framing but add a clearly dated status callout
  near the top and a dedicated closing section. State precisely what is established vs.
  still pending (e.g. machine-checked proof vs. peer review vs. prize evaluation), and
  avoid saying "proven" unqualified when review is incomplete.
- Record source inaccuracies you correct in an **Editor's notes** block: imprecise naming,
  outdated status, garbled slide claims, invented product names, etc. Preserve accuracy
  without silently inheriting errors.
- Verify every number rendered by an interactive: compute constants/reference values with
  a trusted library (Python `mpmath`, `sympy`, or direct computation) and compare against
  the TypeScript implementation.

## 4. Plan the article as a narrative

- Outline chapters in a natural beginner progression: concrete hook → why it matters →
  historical characters → core definitions → worked examples → the big claim → status and
  caveats → takeaways.
- Write for a curious beginner: define every symbol on first use, separate "average" from
  "exact", include "what it does **not** claim" callouts for common myths, and use plain
  analogies (orchestra, map coordinates) before formulas.
- Avoid unverifiable claims, clickbait framings, or promises of results the sources do not
  support. Do not add unrelated flourishes the sources never mention.
- Give the page a single logical structure:
  1. dark hero (title, lede, meta, primary hero image with "Conceptual illustration" tag,
     in-page table of contents),
  2. dated status callout with a link to the update chapter,
  3. numbered chapters alternating light/muted backgrounds, each with a heading,
     prose, interactive labs and figures,
  4. timeline, takeaways, gallery/editor's notes, references, "Continue reading".
- Make figure captions honest: label AI-generated or conceptual art and say explicitly
  what it is not (e.g. "not a numerically plotted surface"). Choose captions that
  describe what is actually visible.

## 5. Architecture on Next.js

- Add one record to the article data file so listings, sitemap and "Continue reading"
  include it. Keep `body` fields as short fallback text; the custom slug page renders the
  full article component.
- Branch in `src/app/articles/[slug]/page.tsx` by slug to render the custom article
  component (receiving `article` and `otherArticles`), while keeping the generic template
  for everything else.
- Structure:
  - `src/data/<topic>.ts` — zeros/constants/datasets, timeline, references, slug.
  - `src/lib/math/<topic>.ts` — pure, framework-free utilities with unit-checkable math.
  - `src/components/articles/<topic>/` — `LabPanel`, `StatCard`, `Figure`,
    `ReadingProgress`, decorative hero, one file per interactive lab, and the main server
    component.
- Keep the article shell and prose in a **server component**; mark only interactive labs
  with `"use client"`. Import client labs from the server article normally.
- Labs follow a consistent dark "lab panel" pattern: eyebrow, title, description,
  interactive body, accessible footer note explaining assumptions and data sources.
  Add scoped helpers/animations in `globals.css` with a short prefix (`rh-*`) rather than
  polluting global styles, and make sure reduced-motion rules cover new animations.

## 6. Interactive labs — quality bar

- Every interactive must be driven by real, correct math (sieve, zeta partial sums,
  explicit formula, zero counts) computed in the browser or from verified constants.
- Use semantic controls: real `<button>`s with `aria-pressed`, labels bound to inputs,
  `aria-live="polite"` status text, meaningful `aria-label` on charts, and visible
  `focus-visible` rings. Do not leave data interactions reachable only by mouse (e.g.
  provide a number input if a tile grid uses `tabIndex={-1}`).
- Support keyboard and pointer; use pointer capture for drag-panning.
- Respect `prefers-reduced-motion`: skip auto-play and animations, but keep the
  interactive fully usable.
- Auto-start animations only once when the lab scrolls into view
  (`IntersectionObserver` + a `useRef` guard; avoid state-update loops and calling state
  setters inside state updaters). Handle completion state cleanly (e.g. show **Replay**
  when complete, even if a late observer sets `playing`).
- **Responsive SVG charts**: draw with a `viewBox`, let width be fluid
  (`w-full h-auto`), and when many data points exist ensure x-axis labels never collide
  (space ticks by pixel width, e.g. every N bars for a minimum label gap, or rotate them).
  Keep a `minWidth` style for horizontally scrollable charts. Watch clipped labels at
  the right edge of the viewBox.
- Wrap dense math in `overflow-x-auto` and test small viewports. Avoid horizontal page
  overflow at 390 px; keep stat cards readable.

## 7. Images → WebP

- Re-encode usable illustrations into `public/images/articles/<topic>/` with semantic
  kebab-case names. Prefer Pillow: convert to RGB, resize if oversized (e.g. max width
  1400–1600 px for full-width art), save `quality≈82–86`, `method=6`. Keep the script
  under `scripts/` for reproducibility and never modify the source files in `new_data/`.
- Use `next/image` through a `Figure` component with explicit dimensions, `sizes`
  matching layout (e.g. `(min-width: 1024px) 768px, 100vw` for prose figures, `33vw` for
  three-column gallery), and meaningful `alt` text.
- Only include images you have actually inspected and that are relevant. If only some
  are usable, use those in the article and note omissions in Editor's notes. Do not
  present AI-generated scenes as photos or real exhibits.

## 8. QA loop

- Run `npm run lint`, `npm run typecheck`, `npm run build` until clean. Fix real issues
  rather than suppressing lint warnings; don't remove helpers that are still referenced.
- Start the production server (`npm run start -- -p <port>`) and drive real Chrome
  headless over the DevTools protocol (a small Python `websocket-client` script works
  well) to:
  - check title, headings, anchors and section IDs;
  - click each lab control and assert the visible result changes;
  - scroll the whole page slowly so lazy images load, then confirm every `<img>` has
    `complete && naturalWidth > 0` and no failed network requests;
  - check console errors and horizontal overflow at desktop and ~390 px mobile;
  - capture full-viewport screenshots of each lab and inspect them visually for clipped
    labels, overlapping axis ticks, empty charts, contrast and layout problems.
- Fix visual defects and re-check. Clean up temp extraction files, QA scripts and browser
  profiles from the repository. Leave the user's `new_data/` untouched.

## 9. Close out

- References list: link primary sources and expert explainers actually consulted, with a
  short note each, `target="_blank"` and `rel="noopener noreferrer"`.
- Editor's notes: list any corrected or flagged source inaccuracies and image selection
  decisions.
- If the user plans a follow-up article on a sub-topic (e.g. a new proof), keep that
  section compact and explicitly say a separate article will cover it in depth.

## 10. Publish to GitHub automatically

Once lint, typecheck, build and visual QA all pass, commit and push without waiting to
be asked again:

1. Inspect the repo state: `git status --short`, `git remote -v`,
   `git branch --show-current`, `git log --oneline -3`. Confirm the remote points at the
   intended GitHub repo and the branch is the one to publish (usually `main`).
2. Stage **only** the files belonging to the work, explicitly by path (or a scoped
   directory) — e.g. `git add .opencode animephiliac/src animephiliac/public/images/articles animephiliac/scripts`.
   Never use a blind `git add -A` when the workspace contains user-supplied source
   folders (`new_data/`, PDFs, PPTX, raw images), secrets, or temp/QA files. Leave those
   untracked and mention them in the final summary.
3. Re-check `git status --short` and `git diff --cached --stat` to make sure nothing
   unwanted (temp extracts, screenshots, `.next`, `node_modules`, browser profiles) is
   staged.
4. Commit with a clear conventional message, e.g.
   `git commit -m "feat(articles): add interactive Riemann Hypothesis deep dive"` — mention
   the skill update in the same commit or a second one.
5. Push the current branch: `git push origin <branch>`. If the SSH alias/key or upstream
   is not configured, try `git push -u origin <branch>` once, then report the exact error
   instead of guessing credentials. If the push is rejected because the remote has newer
   commits, run `git fetch origin`, inspect `git log --oneline --graph --all` and
   `git show --stat origin/<branch>`, then `git rebase origin/<branch>` (or merge) and
   push again. Never force-push or rewrite shared history.
6. Report the commit hash and the remote branch/URL in the final response. If push fails,
   leave the commit in place and clearly state what the user must run or configure.
