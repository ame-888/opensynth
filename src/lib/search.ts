import type { SearchIndexItem } from "@/types/article";

export interface SearchResult {
  item: SearchIndexItem;
  score: number;
  matchedFields: Array<
    "title" | "category" | "subcategory" | "quality" | "notability" | "tags" | "summary"
  >;
}

/**
 * Fast, zero-dependency weighted client-side search across
 * article titles, categories, subcategories, quality/notability tiers, tags, and summaries.
 */
export function searchArticles(items: SearchIndexItem[], rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const tokens = query.split(/\s+/).filter(Boolean);
  const results: SearchResult[] = [];

  for (const item of items) {
    const titleLower = item.title.toLowerCase();
    const categoryLower = item.category.toLowerCase();
    const subcategoryLower = (item.subcategory ?? "").toLowerCase();
    const qualityLower = item.quality.toLowerCase();
    const notabilityLower = item.notability.toLowerCase();
    const summaryLower = item.summary.toLowerCase();
    const tagsLower = item.tags.map((t) => t.toLowerCase());

    let score = 0;
    let allTokensMatched = true;
    const fields = new Set<
      "title" | "category" | "subcategory" | "quality" | "notability" | "tags" | "summary"
    >();

    // Full phrase bonus
    if (titleLower === query) {
      score += 120;
      fields.add("title");
    } else if (titleLower.startsWith(query)) {
      score += 80;
      fields.add("title");
    } else if (titleLower.includes(query)) {
      score += 55;
      fields.add("title");
    }

    if (categoryLower === query) {
      score += 45;
      fields.add("category");
    } else if (categoryLower.includes(query)) {
      score += 28;
      fields.add("category");
    }

    if (subcategoryLower && subcategoryLower === query) {
      score += 45;
      fields.add("subcategory");
    } else if (subcategoryLower && subcategoryLower.includes(query)) {
      score += 28;
      fields.add("subcategory");
    }

    if (qualityLower === query) {
      score += 44;
      fields.add("quality");
    } else if (qualityLower.includes(query)) {
      score += 24;
      fields.add("quality");
    }

    if (notabilityLower === query) {
      score += 44;
      fields.add("notability");
    } else if (notabilityLower.includes(query)) {
      score += 24;
      fields.add("notability");
    }

    if (tagsLower.some((tag) => tag === query)) {
      score += 42;
      fields.add("tags");
    } else if (tagsLower.some((tag) => tag.includes(query))) {
      score += 26;
      fields.add("tags");
    }

    if (summaryLower.includes(query)) {
      score += 18;
      fields.add("summary");
    }

    for (const token of tokens) {
      let tokenScore = 0;

      if (titleLower.includes(token)) {
        tokenScore += titleLower.startsWith(token) ? 32 : 22;
        fields.add("title");
      }
      if (categoryLower.includes(token)) {
        tokenScore += 14;
        fields.add("category");
      }
      if (subcategoryLower && subcategoryLower.includes(token)) {
        tokenScore += 16;
        fields.add("subcategory");
      }
      if (qualityLower.includes(token)) {
        tokenScore += 18;
        fields.add("quality");
      }
      if (notabilityLower.includes(token)) {
        tokenScore += 18;
        fields.add("notability");
      }
      if (tagsLower.some((tag) => tag.includes(token))) {
        tokenScore += 16;
        fields.add("tags");
      }
      if (summaryLower.includes(token)) {
        tokenScore += 8;
        fields.add("summary");
      }

      if (tokenScore === 0) {
        allTokensMatched = false;
        break;
      }
      score += tokenScore;
    }

    if (allTokensMatched && score > 0) {
      results.push({
        item,
        score,
        matchedFields: Array.from(fields),
      });
    }
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.title.localeCompare(b.item.title);
  });

  return results;
}
