---
# Copy this file into /content/articles/<your-slug>.md (without a leading underscore).
# Any file whose name starts with "_" is ignored during builds.
# Follow /guidelines before publishing, and run `npm run check:content` to verify.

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
verificationStatus: "AI-Drafted · Human-Verified" # or "AI-Drafted · Editor-Reviewed" / "AI-Synthesized · Living Draft"
featured: false

# Flexible Infobox:
# Only include canonical facts already verified and cited in the article body.
infobox:
  subtitle: "Concise classification"
  image: "" # Optional local path (/images/articles/example.jpg) or external URL
  imageAlt: "Factual accessibility description of the image"
  caption: "Concise caption stating whether the image is a photograph or an editorial illustration."
  Key Fact 1: "Single value"
  Key Fact 2:
    - "First list value"
    - "Second list value"

# Numbered References:
# Cite inline in the article body using [1], [2], etc. right after punctuation (e.g., sentence.[1]).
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

**Article Title** is a concise, neutral opening definition explaining what the subject is and why it is notable. Per the Editorial Guidelines, this lead section may remain free of inline citations as long as every fact stated here is repeated and cited in the body sections below.

## Background and Overview

Write in plain, neutral third-person prose and avoid excessive inline hyperlinks. Support every factual claim, date, figure, or attribution in the body with an inline numbered citation immediately after punctuation.[1]

### Key Details

Use `##` for major sections and `###` for subsections so the Table of Contents generates cleanly.[1][2]

> "Reserve blockquotes for brief, notable primary quotations with explicit attribution." — Author or Institution, Year.[1]

| Attribute | Description | Notes |
| --- | --- | --- |
| Item one | Clear factual detail | Backed by cited source.[1] |
| Item two | Clear factual detail | Backed by cited source.[2] |

## Impact and Legacy

Summarize verifiable influence, reception, or ongoing developments neutrally.[2]
