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

Whenever creating, drafting, or editing any article under `content/articles/` (excluding `_template.md`), you **MUST** automatically follow `.agent/rules/editorial-guidelines.md` and the authoritative repository policies in `src/app/guidelines/page.tsx` (`/guidelines`), `src/config/taxonomy.ts`, and `content/articles/_template.md`:

- **Core principles:** NPOV, Verifiability, No Original Research, low notability threshold (any topic qualifies), and `verificationStatus: "AI-Drafted"` for AI-written articles (**never** `Human-Verified` without human review).
- **Citations:** Inline numbered references after punctuation in body sections (`sentence.[1]`), citation-free 1–3 paragraph lead (`MOS:LEADCITE`) except for quotes/extraordinary claims, live-verified reliable sources with full frontmatter metadata (`title`, `url`, `publisher`, `date`), and **no raw external URLs in body text**.
- **Wikilinks:** `[[Article Title]]` on first meaningful mention only (`MOS:OVERLINK`), check for duplicate slugs/titles first (`npm run next-topics -- <N>`), and cap new red links at **3 per article**.
- **Structure, tone & metadata:** Bold canonical title in the opening definition, clean `##`/`###` hierarchy, plain third-person prose with no puffery/weasel words, body-verified infobox facts, and valid taxonomy (1 domain + 1 subcategory from `src/config/taxonomy.ts`, 3–6 tags).
- **Mandatory validation gate:** Run `npm run check:content` and `npm run check:citations` and confirm **zero errors** before committing.
