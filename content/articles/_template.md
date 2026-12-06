---
# Copy this file into /content/articles/<your-slug>.md (without a leading underscore).
# Any file whose name starts with "_" is ignored during builds.
# Follow /guidelines before publishing, and run `npm run check:content` and `npm run check:citations` to verify.
# Remember: write for human readers in smooth prose, keep headings concise, and avoid unnecessary tables or bullet lists.
# Before publication, review coverage, sourcing, and the rendered infobox, image, and any review scores.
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

# Classification (defined in src/config/classification.ts):
# - quality (5 grades, highest to lowest): Opus | Monograph | Chronicle | Primer | Sketch
# - notability (6 tiers, broadest to narrowest): Cornerstone | Landmark | Touchstone | Cult Classic | Deep Cut | Curio
quality: "Chronicle"
notability: "Touchstone"

tags:
  - "Primary Topic"
  - "Subtopic"
  - "Cross-Cutting Theme"
lastUpdated: "2026-12-05" # YYYY-MM-DD
featured: false

# Flexible Infobox:
# Prefer canonical imagery (official cover art, real diagrams, historical photos) over generic placeholders.
# Values also support [[Wikilink]] syntax.
infobox:
  subtitle: "Concise classification"
  image: "" # Optional local path (/images/articles/example.jpg) or external URL
  imageAlt: "Factual accessibility description of the image"
  caption: "Concise caption identifying what the image depicts."
  imageCredit: "" # Creator or publisher and applicable license
  imageSource: "" # URL of the original image or its documentation
  Key Fact 1: "[[Related Topic]]"
  Key Fact 2:
    - "First list value"
    - "Second list value"
  # Add reviewScores when published ratings help explain reception.
  # reviewScores:
  #   - outlet: "Publication (edition, if relevant)"
  #     score: "8/10"
  #     reference: 2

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

## History

Write for human readers in plain, flowing third-person prose rather than bullet lists or attribute tables. Link key concepts using `[[Concept]]` or `[[Concept|display text]]` on first meaningful mention only, and back every factual claim, date, figure, or attribution in the body with an inline numbered citation immediately after punctuation.[1]

### Key developments

Use concise `##` section headings and `###` subsection headings (typically one to three words in sentence case) so readers can scan the table of contents effortlessly.[1][2]

## Legacy

Summarize verifiable influence, reception, or ongoing developments neutrally in connected paragraphs.[2]
