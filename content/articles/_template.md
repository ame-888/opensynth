---
# Copy this file into /content/articles/<your-slug>.md (without a leading underscore).
# Any file whose name starts with "_" is ignored during builds.
# Follow /guidelines before publishing, and run `npm run check:content` and `npm run check:citations` to verify.
# Remember: the solo editor decides what is notable—any topic may be included.
# Cap new red links (wikilinks to unwritten articles) at 3 per article.

title: "Article Title"
slug: "article-slug" # URL becomes /article/article-slug (defaults to filename if omitted)
summary: "A neutral one- or two-sentence overview displayed in search results and directory listings."

# Canonical 2-level Taxonomy (defined in src/config/taxonomy.ts):
# - Science & Nature: Biology & Genetics, Physics & Astronomy, Chemistry, Medicine & Health, Earth & Environment
# - Technology & Computing: Computing & Software, Internet & Web, Artificial Intelligence, Hardware & Electronics, Engineering
# - History & Society: World History, Internet History, Politics & Law, Economics, Social Movements
# - Culture & Media: Video Games, Film & Television, Music, Literature, Visual Arts & Design, Digital Culture
# - People & Biographies: Scientists & Inventors, Artists & Creators, Technologists, Historical Figures
# - Philosophy & Ideas: Philosophy & Ethics, Mathematics & Logic, Linguistics, Psychology
# - Geography & Places: Countries & Regions, Cities & Landmarks, Natural Features
# - Everyday Life & Games: Sports & Recreation, Tabletop & Puzzles, Food & Drink, Architecture & Transport
category: "Science & Nature"
subcategory: "Biology & Genetics"
tags:
  - "Primary Topic"
  - "Subtopic"
  - "Cross-Cutting Theme"
lastUpdated: "2026-12-04" # YYYY-MM-DD
verificationStatus: "AI-Drafted" # Use "AI-Drafted" for AI-written drafts; never set "Human-Verified" without human review (e.g. "AI-Drafted · Editor-Reviewed" or "AI-Drafted · Human-Verified")
featured: false

# Flexible Infobox:
# Prefer canonical imagery (official cover art, real diagrams, historical photos) over generic placeholders.
# Values also support [[Wikilink]] syntax.
infobox:
  subtitle: "Concise classification"
  image: "" # Optional local path (/images/articles/example.jpg) or external URL
  imageAlt: "Factual accessibility description of the image"
  caption: "Concise caption identifying what the image depicts and its source/creator."
  Key Fact 1: "[[Related Topic]]"
  Key Fact 2:
    - "First list value"
    - "Second list value"

# Numbered References:
# Cite inline in the article body using [1], [2], etc. immediately after punctuation (e.g., sentence.[1]).
references:
  - title: "Primary Source Title"
    url: "https://example.org/primary-source"
    date: "2024-05-15"
    publisher: "Publisher or Journal Name"
  - title: "Secondary Reference Title"
    url: "https://example.org/secondary-source"
    date: "2025-01-10"
    publisher: "Publication Name"
---

**Article Title** is a concise, neutral opening definition introducing the subject and linking significant concepts via `[[Related Topic]]` on first mention. Per the Editorial Guidelines, this lead section may remain free of inline citations as long as every claim stated here is repeated and cited in the body sections below.

## Background and Overview

Write in plain, neutral third-person prose. Link key concepts using `[[Concept]]` or `[[Concept|display text]]` on first meaningful mention only (existing articles render as blue links; unwritten entries render as classic Wikipedia red links that turn blue automatically once created). Support every factual claim, date, figure, or attribution in the body with an inline numbered citation immediately after punctuation.[1]

### Key Details

Use `##` for major sections and `###` for subsections so the sticky Contents rail generates cleanly.[1][2]

> "Reserve blockquotes for brief, notable primary quotations with explicit attribution." — Author or Institution, Year.[1]

| Attribute | Description | Notes |
| --- | --- | --- |
| Item one | Clear factual detail | Backed by cited source.[1] |
| Item two | Clear factual detail | Backed by cited source.[2] |

## Impact and Legacy

Summarize verifiable influence, reception, or ongoing developments neutrally.[2]
