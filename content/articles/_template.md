---
# Copy this file into /content/articles/<your-slug>.md (without a leading underscore).
# Any file whose name starts with "_" is ignored during the build.

title: "Article Title"
slug: "article-slug" # URL becomes /article/article-slug (defaults to filename if omitted)
summary: "A crisp one- or two-sentence encyclopedic overview displayed in search results, cards, and beneath the headline."
category: "Science & Technology" # Automatically creates /category/science-and-technology
tags:
  - "Primary Topic"
  - "Subtopic"
  - "Related Field"
lastUpdated: "2026-12-04" # YYYY-MM-DD format
verificationStatus: "AI-Drafted · Human-Verified" # e.g. "AI-Drafted · Human-Verified", "AI-Drafted · Editor-Reviewed", or "AI-Synthesized · Living Draft"
featured: false

# Flexible Infobox:
# - Optional metadata keys: title, subtitle, image, imageAlt, caption
# - Every other key-value pair renders automatically as a row in declaration order.
# - Values can be a single string or a YAML list of strings.
infobox:
  subtitle: "Short classification or descriptor"
  image: "" # Optional local path (/images/articles/example.jpg) or external URL
  imageAlt: "Concise accessibility description of the image"
  caption: "Optional italic caption shown beneath the infobox image."
  Key Fact 1: "Single value"
  Key Fact 2:
    - "First list value"
    - "Second list value"
  Year: "2026"

# Numbered references:
# Cite these inline anywhere in the article body using,[1],[2] etc.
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

Write an authoritative opening paragraph introducing the subject in plain, encyclopedic prose. Cite key facts inline using bracketed numbers like [1] and,[2] which automatically become linked superscripts with hover previews.

## Overview

Use level-2 headings (`##`) for major sections. Every `##` and `###` heading is automatically extracted into the sticky Table of Contents on desktop and the collapsible drawer on mobile.

### Key Concepts

Use level-3 headings (`###`) for subsections beneath major topics.[1]

> Use blockquotes sparingly for notable historical quotations or concise editorial definitions.

| Column A | Column B | Notes |
| --- | --- | --- |
| Item one | Detail one | Supported automatically via GFM tables [2] |
| Item two | Detail two | Horizontally scrollable on mobile screens |

## Significance and Legacy

Conclude with enduring impact, open questions, or modern relevance.[1][2]
