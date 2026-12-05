# OpenSynth

> A solo-authored, read-only, proudly AI-accelerated online encyclopedia built with Next.js App Router and Tailwind CSS—designed for zero-backend static deployment on Vercel, Wikipedia-inspired editorial discipline, and structured long-term expansion via Git.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fame-888%2Fopensynth)

---

## Key Features

- **Zero Backend, Zero Database:** Every route—homepage, articles, category taxonomy, editorial guidelines, sitemap, and search index—prerenders statically at build time from Markdown files in `/content/articles/`.
- **Single-Constant Rebranding:** Rename the entire encyclopedia by changing `SITE_TITLE` in `src/config/site.ts`.
- **Wikipedia-Inspired Editorial Guidelines (`/guidelines`):** Clearly documented, top-level standards covering neutral tone, inline body citations, citation-free leads supported by the body, anti-overlinking discipline, infobox accuracy, and transparent AI provenance.
- **Scalable 2-Level Category System (`src/config/taxonomy.ts`):** Every article files cleanly under one of eight non-overlapping top-level domains plus one focused subcategory and cross-cutting tags, preventing category sprawl as the encyclopedia grows.
- **Clean, Minimalist Encyclopedia UI (Light & Dark Mode):**
  - Distraction-free reading layout with sticky desktop / collapsible mobile **Table of Contents** (`H2` / `H3`).
  - Structured **Infobox** card on the right (stacked cleanly on mobile) with optional image, caption, and flexible key-value rows.
  - **Inline numbered citations** (`[1]`, `[2]`) with hover previews, smooth jump scrolling, and reference back-links.
  - **Instant client-side search** accessible from the homepage, top navbar, or anywhere via `/` and `Ctrl+K` (`⌘K`).
  - **Reader feedback without public editing:** Pre-filled GitHub Issue button (or configurable Formspree/Web3Forms modal) capturing article title and URL.
- **Automated Editorial Validation (`npm run check:content`):** Checks frontmatter completeness, canonical category/subcategory placement, citation-to-reference integrity, and excessive external linking before you push.

---

## Category Taxonomy

Defined once in `src/config/taxonomy.ts`:

| Domain | Subcategories |
| --- | --- |
| **Science & Nature** | Biology & Genetics, Physics & Astronomy, Chemistry, Medicine & Health, Earth & Environment |
| **Technology & Computing** | Computing & Software, Internet & Web, Artificial Intelligence, Hardware & Electronics, Engineering |
| **History & Society** | World History, Internet History, Politics & Law, Economics, Social Movements |
| **Culture & Media** | Video Games, Film & Television, Music, Literature, Visual Arts & Design, Digital Culture |
| **People & Biographies** | Scientists & Inventors, Artists & Creators, Technologists, Historical Figures |
| **Philosophy & Ideas** | Philosophy & Ethics, Mathematics & Logic, Linguistics, Psychology |
| **Geography & Places** | Countries & Regions, Cities & Landmarks, Natural Features |
| **Everyday Life & Games** | Sports & Recreation, Tabletop & Puzzles, Food & Drink, Architecture & Transport |

---

## Project Structure

```text
├── content/
│   └── articles/
│       ├── _template.md          # Copy-paste template (ignored by build)
│       ├── crispr-cas9.md        # Science & Nature / Biology & Genetics
│       ├── eternal-september.md  # History & Society / Internet History
│       └── hollow-knight.md      # Culture & Media / Video Games
├── public/
│   └── images/articles/          # Optional local infobox illustrations
├── scripts/
│   └── check-articles.mjs        # Automated taxonomy & citation validator
└── src/
    ├── app/
    │   ├── page.tsx              # Clean minimalist homepage
    │   ├── article/[slug]/       # Static article pages
    │   ├── categories/           # 8-domain Category Tree & A–Z Index
    │   ├── category/[name]/      # Domain page with subcategory filtering
    │   ├── guidelines/           # Wikipedia-inspired Editorial Guidelines
    │   ├── about/                # Editorial manifesto & status legend
    │   ├── search-index.json/    # Static JSON search index
    │   └── sitemap.ts            # Auto-generated XML sitemap
    ├── components/               # Minimal UI components
    ├── config/
    │   ├── site.ts               # Single SITE_TITLE constant & feedback settings
    │   └── taxonomy.ts           # Canonical 8-domain category taxonomy
    └── lib/                      # Markdown parser, loader, search engine
```

---

## Running Locally

**Prerequisites:** Node.js 20+ and npm.

```bash
git clone https://github.com/ame-888/opensynth.git
cd opensynth
npm install
npm run dev
```

Useful scripts:

```bash
npm run check:content   # Validate frontmatter, taxonomy, citations, and link hygiene
npm run lint            # Run ESLint
npm run build           # Verify full static production build
npm start               # Serve production build locally
```

---

## Deploying to Vercel (Zero Config)

1. Log in to [vercel.com](https://vercel.com) and choose **Add New → Project**.
2. Import **`ame-888/opensynth`** from GitHub.
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.
4. *(Optional)* Set `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables when connecting a custom domain.

Every push to `main` automatically rebuilds and publishes static pages globally.

---

## Adding a New Article (Step-by-Step)

1. Copy the template inside `/content/articles/`:

   ```bash
   cp content/articles/_template.md content/articles/my-topic.md
   ```

2. Set `category` and `subcategory` from the canonical taxonomy in `src/config/taxonomy.ts`, fill in `infobox` facts, and add numbered `references`.
3. Write the article following `/guidelines`:
   - Keep the lead concise and citation-free if every claim is substantiated in the body below.
   - Support every factual claim in the body with inline references (`[1]`, `[2]`).
   - Avoid excessive hyperlinks in prose.
4. Validate and push:

   ```bash
   npm run check:content
   git add content/articles/my-topic.md
   git commit -m "Add article: My Topic"
   git push
   ```

---

## Configuring the Feedback Button

Every article footer renders a **"Report an Error / Suggest a Fix"** button (`src/components/FeedbackButton.tsx`) that captures the article title, slug, live URL, and last-updated date.

- **Default (`github-issue`):** Opens a pre-filled GitHub Issue on `ame-888/opensynth` with zero extra setup.
- **Optional Form Endpoint (`form-endpoint`):** In `src/config/site.ts`, set `feedback.mode` to `"form-endpoint"` and configure `NEXT_PUBLIC_FEEDBACK_FORM_ENDPOINT` (Formspree or Web3Forms, plus `NEXT_PUBLIC_WEB3FORMS_KEY` if using Web3Forms).
