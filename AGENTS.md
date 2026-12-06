<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## OpenSynth Editorial Guidelines (Always On)

Whenever creating, drafting, or editing any article under `content/articles/` (excluding `_template.md`), you **MUST** automatically follow `.agent/rules/editorial-guidelines.md` and the authoritative repository policies in `src/app/guidelines/page.tsx` (`/guidelines`), `src/config/taxonomy.ts`, `src/config/classification.ts`, and `content/articles/_template.md`:

- **Article quality is a publication requirement:** Every new article must be a well-rounded, source-grounded encyclopedia entry with enough context and concrete detail to answer the reader’s main questions. Apply the editorial quality review to each article, including entries created from red links and entries written in batches. Passing the automated checks is only one part of that review.
- **Review the finished page:** Give each new article a subject-specific infobox. Include a relevant, credited image when suitable material is available and a review-score box when published scores help explain reception. Check how both render on the article page.
- **Core principles:** NPOV, Verifiability, No Original Research, low notability threshold (any topic qualifies), and clean reader-first presentation (no `"AI-Drafted"` / `"Human-Verified"` warning badges on the website).
- **Human readability:** Write natural, flowing third-person prose for human readers; avoid unnecessary Markdown tables and bullet lists when prose works better; keep `##`/`###` section headings concise (typically 1–3 words in sentence case).
- **Citations:** Inline numbered references after punctuation in body sections (`sentence.[1]`), citation-free 1–3 paragraph lead (`MOS:LEADCITE`) except for quotes/extraordinary claims, live-verified reliable sources with full frontmatter metadata (`title`, `url`, `publisher`, `date`), and **no raw external URLs in body text**.
- **Wikilinks:** `[[Article Title]]` on first meaningful mention only (`MOS:OVERLINK`), check for duplicate slugs/titles first (`npm run next-topics -- <N>`), and cap new red links at **3 per article**.
- **Classification & metadata:** Bold canonical title in the opening definition, body-verified infobox facts, valid taxonomy (1 domain + 1 subcategory from `src/config/taxonomy.ts`, 3–6 tags), plus 1 Quality grade (`Opus`, `Monograph`, `Chronicle`, `Primer`, `Sketch`) and 1 Notability tier (`Cornerstone`, `Landmark`, `Touchstone`, `Cult Classic`, `Deep Cut`, `Curio`) from `src/config/classification.ts`.
- **Mandatory validation gate:** Run `npm run check:content` and `npm run check:citations` and confirm **zero errors** before committing.

## Delivery workflow

After validating a completed repository change, commit the task-scoped files and push the commit to the intended branch before reporting completion. Use main when the user has not specified a different branch. Report any blocker to committing or pushing.
