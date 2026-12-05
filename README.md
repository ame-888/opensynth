# OpenSynth

> A solo-authored, read-only, proudly AI-accelerated online encyclopedia built with Next.js App Router and Tailwind CSS—designed for zero-backend static deployment on Vercel and effortless one-file-at-a-time expansion via Git.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fame-888%2Fopensynth)

---

## Key Features

- **Zero Backend, Zero Database:** Every page—homepage, articles, categories, directory, sitemap, and search index—is statically generated at build time from Markdown files in `/content/articles/`.
- **Single-Constant Rebranding:** Rename the entire encyclopedia from `OpenSynth` to anything you want by editing `SITE_TITLE` in `src/config/site.ts`.
- **Proudly AI-Accelerated Provenance:** Every article renders a clean metadata bar beneath its title showing verification status (e.g., `AI-Drafted · Human-Verified`), last-updated date, category, source count, and reading time.
- **Classic Encyclopedia Layout (Light & Dark Mode):**
  - Auto-generated sticky **Table of Contents** on the left (collapsible drawer on mobile) extracted from `H2` / `H3` headings.
  - Structured **Infobox** on the right (stacked cleanly on mobile) with optional image, caption, and flexible key-value facts.
  - **Inline numbered citations** (`[1]`, `[2]`) with interactive hover previews, smooth scrolling, and jump-back links in the References section.
  - **Related articles** matched automatically by category and tags.
- **Instant Client-Side Search:** Accessible from the homepage hero, top navbar, or anywhere via `/` and `Ctrl+K` (`⌘K`), searching across titles, summaries, categories, and tags.
- **Categories & A–Z Directory:** Browse entries by subject (`/categories`, `/category/[name]`) or via an interactive alphabetical index.
- **Reader Feedback Without Public Editing:** Every article includes a **"Report an Error / Suggest a Fix"** button that opens a pre-filled GitHub Issue (or submits to a configurable Formspree / Web3Forms endpoint).

---

## Project Structure

```text
├── content/
│   └── articles/
│       ├── _template.md          # Copy-paste template (ignored by build)
│       ├── crispr-cas9.md        # Sample: Science & Technology
│       ├── eternal-september.md  # Sample: Internet History
│       └── hollow-knight.md      # Sample: Video Games
├── public/
│   └── images/articles/          # Optional local infobox images
└── src/
    ├── app/
    │   ├── page.tsx              # Homepage (search, stats, categories, grid)
    │   ├── article/[slug]/       # Static article pages
    │   ├── categories/           # Categories & A–Z directory
    │   ├── category/[name]/      # Individual category pages
    │   ├── about/                # Editorial manifesto
    │   ├── search-index.json/    # Static JSON search index
    │   ├── sitemap.ts            # Auto-generated XML sitemap
    │   └── robots.ts             # robots.txt
    ├── components/               # UI components (Header, Search, ToC, Infobox, Feedback)
    ├── config/site.ts            # Single-source site title, repo, and feedback config
    └── lib/                      # Markdown parser, content loader, search engine
```

---

## Running Locally

**Prerequisites:** Node.js 20+ and npm.

```bash
# 1. Clone the repository
git clone https://github.com/ame-888/opensynth.git
cd opensynth

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To verify a production static build locally:

```bash
npm run build
npm start
```

---

## Deploying to Vercel (Zero Config)

This repository is pre-configured for zero-friction automatic deployments on Vercel:

1. Log in to [vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import **`ame-888/opensynth`** from your connected GitHub account.
3. Keep all default settings (Vercel automatically detects **Next.js**, runs `npm run build`, and serves every prerendered page from its Edge CDN).
4. *(Optional)* Add an environment variable `NEXT_PUBLIC_SITE_URL` set to your custom domain (e.g., `https://opensynth.org`) for canonical OpenGraph URLs and `sitemap.xml`.
5. Click **Deploy**. Every future `git push` to `main` automatically rebuilds and publishes new or updated articles in seconds.

---

## Renaming the Encyclopedia

Open `src/config/site.ts` and change the top-level constant:

```ts
export const SITE_TITLE = "OpenSynth"; // Change to "Omnipedia", "Aklipedia", etc.
```

This single change updates the navbar, homepage hero, `<title>` tags, OpenGraph metadata, footer, and the About manifesto automatically.

---

## Adding a New Article (Step-by-Step)

1. **Copy the template** inside `/content/articles/`:

   ```bash
   cp content/articles/_template.md content/articles/my-new-topic.md
   ```

   *(Files starting with `_` are automatically ignored during builds.)*

2. **Fill in the frontmatter:**
   - `title`, `slug`, `summary`, `category`, `tags`, `lastUpdated` (`YYYY-MM-DD`), `verificationStatus`
   - `infobox`: Optional `subtitle`, `image` (local `/images/articles/...` path or remote URL), `imageAlt`, `caption`, plus **any arbitrary key-value pairs** (string or list of strings).
   - `references`: Ordered list of sources with `title`, `url`, `date`, and optional `publisher`.

3. **Write the body in Markdown:**
   - Use `##` (H2) and `###` (H3) headings—these automatically build the Table of Contents.
   - Cite references inline with `[1]`, `[2]`, etc. Matching bracketed numbers are automatically turned into linked superscripts with hover previews and reference jump-backs.
   - Standard GitHub-Flavored Markdown tables, lists, blockquotes, and code blocks are supported out of the box.

4. **Commit and push:**

   ```bash
   git add content/articles/my-new-topic.md
   git commit -m "Add article: My New Topic"
   git push
   ```

   Vercel will automatically rebuild and publish the new article at `/article/my-new-topic`, update the total article counter, register any new category, and include it in instant client-side search.

---

## Configuring the Feedback Button

Every article footer renders a **"Report an Error / Suggest a Fix"** button (`src/components/FeedbackButton.tsx`) that automatically captures the article title, slug, live URL, and last-updated date.

### Option A: Pre-Filled GitHub Issues (Default — Zero Setup)

By default, `src/config/site.ts` sets `feedback.mode = "github-issue"` pointing to `ame-888/opensynth`. Clicking the button opens a pre-populated GitHub Issue in a new tab. No API keys or third-party accounts required.

### Option B: Formspree or Web3Forms Modal

To accept corrections without requiring readers to have a GitHub account:

1. In `src/config/site.ts`, change `feedback.mode` to `"form-endpoint"`:

   ```ts
   feedback: {
     mode: "form-endpoint",
     formEndpoint: process.env.NEXT_PUBLIC_FEEDBACK_FORM_ENDPOINT || "",
     web3FormsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
     issueLabels: "article-feedback",
   }
   ```

2. Set the environment variable in `.env.local` and in your Vercel Project Settings:
   - **Formspree:** `NEXT_PUBLIC_FEEDBACK_FORM_ENDPOINT=https://formspree.io/f/your-form-id`
   - **Web3Forms:** `NEXT_PUBLIC_FEEDBACK_FORM_ENDPOINT=https://api.web3forms.com/submit` and `NEXT_PUBLIC_WEB3FORMS_KEY=your-public-access-key`

When enabled, clicking the button opens a clean inline submission modal right on the article page.
