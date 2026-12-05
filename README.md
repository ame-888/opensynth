# OpenSynth

> A solo-authored, read-only, proudly AI-accelerated online encyclopedia inspired by Wikipedia—built with Next.js App Router and Tailwind CSS for zero-backend static deployment on Vercel and effortless Git-based expansion.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fame-888%2Fopensynth)

---

## Key Features

- **Wikipedia-Inspired Design (Light & Dark Mode):** Clean, rectilinear Vector-inspired layout—pure white light theme (`#ffffff`) and dark slate mode (`#101418`), `#f8f9fa` infoboxes and wikitables, classic `#3366cc` blue links, and `#ba0000` red links for unwritten articles.
- **Zero Backend, Zero Database:** Every route—Main Page, articles, categories, guidelines, `/missing` redlink landing page, sitemap, and search index—prerenders statically at build time from `/content/articles/`.
- **Single-Constant Rebranding:** Rename the entire encyclopedia by changing `SITE_TITLE` in `src/config/site.ts`.
- **Internal `[[Wikilink]]` Hyperlinks (Blue & Red Links):** Write `[[Article Title]]` or `[[Article Title|display text]]` in article prose or infobox rows. Published articles render as blue links; unwritten topics render as classic Wikipedia red links that automatically turn blue as soon as you add their Markdown file.
- **Wikipedia-Inspired Editorial Guidelines (`/guidelines`):** Documents inline citation rules, citation-free leads supported by the body, anti-overlinking discipline, neutral prose, canonical imagery, and **solo editorial discretion over notability** (no deletion committees—the editor alone decides what gets included).
- **Scalable 2-Level Category System (`src/config/taxonomy.ts`):** Eight non-overlapping domains with curated subcategories and subcategory filtering on category pages.
- **Instant Client-Side Search:** Accessible from the Main Page, top navbar, or anywhere via `/` and `Ctrl+K` (`⌘K`).
- **Reader Feedback Without Public Editing:** Pre-filled GitHub Issue button (or configurable Formspree/Web3Forms modal) capturing article title and URL.
- **Automated Editorial Validation (`npm run check:content`):** Checks frontmatter completeness, taxonomy placement, citation-to-reference integrity, and duplicate wikilink overlinking.

---

## Category Taxonomy

Defined in `src/config/taxonomy.ts`:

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
│   └── images/articles/          # Canonical infobox images (cover art, diagrams, photos)
├── scripts/
│   └── check-articles.mjs        # Automated taxonomy, citation & wikilink validator
└── src/
    ├── app/
    │   ├── page.tsx              # Wikipedia-style Main Page
    │   ├── article/[slug]/       # Static article pages
    │   ├── categories/           # 8-domain Category Tree & A–Z Index
    │   ├── category/[name]/      # Category:<Name> pages with subcategory filtering
    │   ├── guidelines/           # Editorial Guidelines & Style Manual
    │   ├── missing/              # Redlink landing page for unwritten topics
    │   ├── about/                # Editorial manifesto & status legend
    │   ├── search-index.json/    # Static JSON search index
    │   └── sitemap.ts            # Auto-generated XML sitemap
    ├── components/               # Wikipedia-inspired UI components
    ├── config/
    │   ├── site.ts               # Single SITE_TITLE constant & feedback settings
    │   └── taxonomy.ts           # Canonical 8-domain category taxonomy
    └── lib/                      # Markdown/wikilink parser, loader, search engine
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
npm run check:content   # Validate frontmatter, taxonomy, citations, and wikilinks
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

---

## Adding a New Article (Step-by-Step)

1. Copy the template inside `/content/articles/`:

   ```bash
   cp content/articles/_template.md content/articles/my-topic.md
   ```

2. Set `category` and `subcategory` from `src/config/taxonomy.ts`, add canonical imagery and facts in `infobox`, and list numbered `references`.
3. Write the entry following `/guidelines`:
   - Keep the lead concise and citation-free when every claim is substantiated in the body below.
   - Support every factual claim in the body with inline references (`[1]`, `[2]`).
   - Connect related subjects using `[[Wikilink]]` or `[[Target|display text]]` on first meaningful mention.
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
