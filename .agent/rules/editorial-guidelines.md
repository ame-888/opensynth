# OpenSynth Editorial Guidelines (Always On)

This rule **ALWAYS applies** whenever creating, drafting, updating, or reviewing encyclopedia articles in `content/articles/` (excluding `_template.md`). You must follow these rules automatically in every manual edit, chat session, and automation without waiting to be asked.

## Authoritative Policy Sources

Treat these repository files as the authoritative source of truth and consult them whenever needed:

- **Full Editorial Guidelines (`/guidelines`):** `src/app/guidelines/page.tsx`
- **Canonical 2-Level Category Taxonomy:** `src/config/taxonomy.ts`
- **Canonical Quality & Notability Scales:** `src/config/classification.ts`
- **Article Frontmatter & Structure Template:** `content/articles/_template.md`

---

## 1. Core Principles

- **Neutral Point of View (NPOV):** Describe subjects fairly, proportionately, and without bias. Summarize notable perspectives neutrally rather than arguing a personal thesis.
- **Verifiability:** Every factual claim, date, figure, mechanism, attribution, and quotation must be verifiable from published sources listed in `references`.
- **No Original Research:** Synthesize documented public knowledge only. Never fabricate facts, statistics, quotes, URLs, or reference metadata.
- **Low Notability Threshold:** The solo editor decides what is worth documenting—any topic qualifies regardless of Wikipedia-style notability debates. Topic freedom never relaxes writing, neutrality, or sourcing standards.
- **Clean Reader Presentation:** Do **not** add `"AI-Drafted"`, `"Human-Verified"`, or similar AI warning banners or badges to the website UI.

---

## Required Article Quality

Every new article must be ready to read as a standalone encyclopedia entry. This applies to every subject, including red links, niche topics, and articles written in batches.

- **Cover the subject:** Identify the questions a reader needs answered, then research the subject before drafting. Cover its essential context and distinguishing details. Use the relevant history, examples, evidence, or reception where these explain the subject. Let the subject and available evidence determine the length and headings.
- **Check what each source supports:** Verify material claims and reference metadata against the sources themselves. Seek authoritative and independent coverage where available. Attribute a creator’s, company’s, or institution’s account when it is the only basis for a claim. Distinguish reported findings from interpretation and explain consequential uncertainty.
- **Review each entry before publication:** Read the whole article as a reader unfamiliar with the subject. Confirm that the lead reflects the body, each section adds something specific, and the sources support the details. Remove repetition and generic filler. Resolve substantive gaps with research and revision before considering the entry finished.
- Review the rendered page as part of the editorial review. Give each new entry a subject-specific infobox with useful facts verified in the body. Use authentic photographs, official artwork, or explanatory figures where they aid understanding. Supply descriptive alt text, a factual caption, and an image credit with a source link and applicable license. Where published ratings are part of the subject’s reception, include a review-score box with named outlets or aggregators, the original rating scales, relevant platforms or editions, and matching references.
- **Publish only after both reviews:** The per-article editorial review and the automated checks are both required. Publication quality depends on the article’s coverage, accuracy, and prose.

## 2. Human Readability First

- **Write for Human Readers:** Articles are written to be read comfortably by humans from start to finish. Prioritize natural, well-paced third-person prose over rigid templates or repetitive phrasing.
- **Prose Over Tables and Bullet Lists:** Avoid creating Markdown tables and bulleted or numbered lists when the information reads better as flowing paragraphs. Reserve tables and lists strictly for genuinely dense tabular or comparative data that prose would obscure.
- **Concise Section & Subsection Headings:** Keep `##` and `###` headings short, crisp, and scannable—ideally 1–3 words in clean sentence case (e.g., `## Development`, `## Gameplay`, `## Reception`, `### Combat`). Avoid verbose compound titles like `## Development and Post-Launch Expansions` or `## Themes, Content Warnings, and Reception`.

---

## 3. Citations & Sources

- **Inline Numbered Body Citations:** Place inline numbered citations immediately after punctuation in body sections (`sentence.[1]` or `sentence.[1][2]`). Never leave factual body sections unsourced.
- **Citation-Free Lead (`MOS:LEADCITE`):** Keep the opening lead to **1–3 concise paragraphs** summarizing the article without inline citations, provided every claim in the lead is restated and cited in the body sections below.
  - *Exceptions:* Include inline citations directly in the lead for verbatim quotations or extraordinary/controversial claims requiring immediate attribution.
- **Live-Verified Reliable Sources:** Prefer primary sources, peer-reviewed papers, official specifications/announcements, and established journalism. Every URL must be live-verified to return HTTP 2xx/3xx.
- **Full Frontmatter Reference Metadata:** Every entry in frontmatter `references` MUST include all four fields:
  - `title` (non-empty source title)
  - `url` (valid live `http://` or `https://` URL)
  - `publisher` (publication, journal, or institution)
  - `date` (publication date, e.g., `YYYY-MM-DD`)
- **Strict Numbering Match:** Inline citation numbers `[1]..[N]` and frontmatter `references` must match 1-to-1 with no missing, out-of-range, or uncited entries.
- **No Raw External URLs in Body Text:** Never place bare `http(s)://...` URLs or external Markdown hyperlinks (`[text](https://...)`) in article prose. All external links belong in frontmatter `references` via inline `[N]` citations.

---

## 4. Wikilinks & Topic Hygiene

- **First Meaningful Mention Only (`MOS:OVERLINK`):** Use `[[Article Title]]` or `[[Article Title|display text]]` to link significant concepts, people, works, and technical terms on their **first relevant mention only**. Do not repeat the same wikilink throughout the prose, and do not link everyday words or bare calendar years.
- **Check for Duplicates First:** Before creating any new article, check existing files in `content/articles/` (both slugs and titles) to avoid duplicates. Use `npm run next-topics -- <N>` to view the existing article count and top-referenced red-link backlog.
- **Cap New Red Links at 3 per Article:** Link freely to existing published articles (blue links), but introduce **at most 3 new red links** (unique internal links to unwritten articles) per new article or per edit to an existing article.

---

## 5. Structure, Tone & Classification Metadata

- **Opening Definition:** Begin with a direct sentence defining the subject and **bolding its canonical title** (and common alternate names) on first mention (e.g., `**Topic Name** is ...` or `***Work Title*** is ...`).
- **Clean Section Hierarchy:** Use `##` (H2) for major sections and `###` (H3) for subsections. Do not use `#` (H1) in Markdown body, skip heading levels, or write fragmented single-sentence sections.
- **Encyclopedic Prose & Neutral Tone:** Write in plain, dispassionate third-person voice. Avoid first/second person ("I", "we", "you"), promotional puffery ("revolutionary masterpiece"), and weasel words ("many critics say"). Replace vague claims with concrete cited facts or specifically attributed commentary, and keep date formats, spelling, and units consistent.
- **Body-Verified Infobox Facts:** Every fact listed in frontmatter `infobox` must reflect details verified and cited in the article body. Prefer canonical visuals (official cover art, real diagrams, historical photos) paired with factual `imageAlt` and `caption` fields.
- **Valid Taxonomy & Classification:** Assign every article:
  - Exactly **1 primary domain** (`category`) from `src/config/taxonomy.ts`
  - Exactly **1 matching subcategory** (`subcategory`) listed under that domain in `src/config/taxonomy.ts`
  - Exactly **1 Quality grade** (`quality`) from `src/config/classification.ts`: `Opus`, `Monograph`, `Chronicle`, `Primer`, or `Sketch`
  - Exactly **1 Notability tier** (`notability`) from `src/config/classification.ts`: `Cornerstone`, `Landmark`, `Touchstone`, `Cult Classic`, `Deep Cut`, or `Curio`
  - **3–6 cross-cutting `tags`**
  - Valid `title`, `slug` (matching filename), `summary`, and `lastUpdated` (`YYYY-MM-DD`).

---

## 6. Mandatory Pre-Commit Validation Gate

Before committing, pushing, or finishing any creation or edit under `content/articles/`, you **MUST** run both validation scripts and confirm **zero errors**:

```bash
npm run check:content
npm run check:citations
```

- `npm run check:content` validates frontmatter completeness, duplicate slugs/titles, canonical taxonomy + quality/notability classification + tags, reference metadata, citation-to-reference mapping, raw external URL prohibition, heading hierarchy & conciseness, and wikilink balance across all articles.
- `npm run check:citations` validates changed/new article files for bidirectional citation numbering match, full frontmatter source metadata (`title`, `url`, `publisher`, `date`), max 3 new red links, and live HTTP 2xx/3xx reachability for every reference URL.

Do **not** commit or consider an article complete until both commands pass with exit code `0` and zero errors.
