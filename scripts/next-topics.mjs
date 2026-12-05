#!/usr/bin/env node
/**
 * Scans content/articles/*.md(x) to identify the most-referenced "red links"
 * (internal links pointing to encyclopedia pages that do not exist yet),
 * along with the current existing article count.
 *
 * Usage:
 *   npm run next-topics           # prints top 5 red links (default)
 *   npm run next-topics -- 10     # prints top 10 red links
 */

import {
  ARTICLES_DIR,
  extractAllInternalLinks,
  loadArticleIndex,
} from "./lib/article-utils.mjs";

const DEFAULT_LIMIT = 5;

function printUsage() {
  console.log("Usage: npm run next-topics -- [N]");
  console.log(`  N   Number of top red links to display (positive integer, default: ${DEFAULT_LIMIT})`);
}

function parseLimitArg(argv) {
  const args = argv.slice(2);
  if (args.length === 0) {
    return DEFAULT_LIMIT;
  }

  if (args.includes("--help") || args.includes("-h")) {
    printUsage();
    process.exit(0);
  }

  const raw = args[0];
  if (!/^\d+$/.test(raw)) {
    console.error(`Error: Expected a positive integer for <N>, got "${raw}".`);
    printUsage();
    process.exit(1);
  }

  const limit = Number.parseInt(raw, 10);
  if (!Number.isSafeInteger(limit) || limit < 1) {
    console.error(`Error: <N> must be at least 1, got "${raw}".`);
    printUsage();
    process.exit(1);
  }

  return limit;
}

function pickCanonicalTitle(titleCounts, slug) {
  const entries = Array.from(titleCounts.entries());
  entries.sort(([titleA, countA], [titleB, countB]) => {
    if (countB !== countA) return countB - countA;

    // Prefer human-readable capitalized titles over raw slugs on ties
    const aIsSlugLike = titleA === slug;
    const bIsSlugLike = titleB === slug;
    if (aIsSlugLike !== bIsSlugLike) return aIsSlugLike ? 1 : -1;

    const aHasUpper = /[A-Z]/.test(titleA);
    const bHasUpper = /[A-Z]/.test(titleB);
    if (aHasUpper !== bHasUpper) return aHasUpper ? -1 : 1;

    return titleA.localeCompare(titleB);
  });

  return entries[0]?.[0] ?? slug;
}

function main() {
  const limit = parseLimitArg(process.argv);
  const { articles: parsedArticles, existingSlugs, existingTitles } = loadArticleIndex(ARTICLES_DIR);

  /** @type {Map<string, { slug: string, count: number, articles: Set<string>, titleCounts: Map<string, number> }>} */
  const redLinks = new Map();
  let totalRedLinkRefs = 0;

  for (const article of parsedArticles) {
    const links = extractAllInternalLinks(article.data, article.content);

    for (const { targetTitle, targetSlug } of links) {
      if (existingSlugs.has(targetSlug) || existingTitles.has(targetTitle.toLowerCase())) {
        continue;
      }

      totalRedLinkRefs += 1;
      let record = redLinks.get(targetSlug);
      if (!record) {
        record = {
          slug: targetSlug,
          count: 0,
          articles: new Set(),
          titleCounts: new Map(),
        };
        redLinks.set(targetSlug, record);
      }

      record.count += 1;
      record.articles.add(article.slug);
      record.titleCounts.set(targetTitle, (record.titleCounts.get(targetTitle) ?? 0) + 1);
    }
  }

  const ranked = Array.from(redLinks.values())
    .map((entry) => ({
      slug: entry.slug,
      title: pickCanonicalTitle(entry.titleCounts, entry.slug),
      count: entry.count,
      articles: Array.from(entry.articles).sort(),
    }))
    .sort((a, b) => {
      if (b.articles.length !== a.articles.length) return b.articles.length - a.articles.length;
      if (b.count !== a.count) return b.count - a.count;
      return a.title.localeCompare(b.title);
    });

  console.log(`Existing articles: ${parsedArticles.length}`);
  console.log(`Unique red links:  ${ranked.length} (${totalRedLinkRefs} total references)`);

  if (ranked.length === 0) {
    console.log("\nNo red links found — all internal links point to existing articles.");
    return;
  }

  const top = ranked.slice(0, limit);
  const rankWidth = String(top.length).length;

  console.log(`\nTop ${top.length} most-referenced red links:`);
  top.forEach((item, index) => {
    const rank = String(index + 1).padStart(rankWidth, " ");
    const refLabel = item.count === 1 ? "ref" : "refs";
    const articleCount = item.articles.length;
    const articleLabel = articleCount === 1 ? "article" : "articles";
    const previewArticles =
      articleCount <= 3
        ? item.articles.join(", ")
        : `${item.articles.slice(0, 3).join(", ")}, +${articleCount - 3} more`;

    console.log(
      `  ${rank}. ${item.title} (${item.slug}) — ${item.count} ${refLabel} across ${articleCount} ${articleLabel} [${previewArticles}]`
    );
  });
}

main();
