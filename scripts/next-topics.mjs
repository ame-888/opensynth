#!/usr/bin/env node
/**
 * Scans content/articles/*.md(x) to identify the most-referenced "red links"
 * (internal links pointing to encyclopedia pages that do not exist yet).
 *
 * Usage:
 *   npm run next-topics           # prints top 5 red links (default)
 *   npm run next-topics -- 10     # prints top 10 red links
 */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const DEFAULT_LIMIT = 5;

const RESERVED_INFOBOX_KEYS = new Set([
  "title",
  "subtitle",
  "image",
  "imageAlt",
  "caption",
  "fields",
  "facts",
]);

function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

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

function collectArticleFiles(dir, prefix = "") {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.name.startsWith("_") || entry.name.startsWith(".")) continue;
    const relPath = prefix ? path.join(prefix, entry.name) : entry.name;
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...collectArticleFiles(fullPath, relPath));
    } else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
      files.push({ relPath, fullPath });
    }
  }

  return files.sort((a, b) => a.relPath.localeCompare(b.relPath));
}

function stripCodeAndComments(markdown) {
  return (
    markdown
      // Remove fenced code blocks (``` or ~~~)
      .replace(/^[ \t]{0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]{0,3}\1[ \t]*$/gm, "")
      // Remove HTML comments
      .replace(/<!--[\s\S]*?-->/g, "")
      // Remove inline code spans (supporting multi-backtick spans)
      .replace(/(`+)([\s\S]*?)\1/g, "")
  );
}

function normalizeStringArray(value) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof value === "string" && value.trim()) {
    return [value.trim()];
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return [String(value)];
  }
  return [];
}

function extractInfoboxValues(rawInfobox) {
  if (!rawInfobox || typeof rawInfobox !== "object" || Array.isArray(rawInfobox)) {
    return [];
  }

  const values = [];
  const explicitFields = rawInfobox.fields ?? rawInfobox.facts;

  if (Array.isArray(explicitFields)) {
    for (const entry of explicitFields) {
      if (entry && typeof entry === "object") {
        values.push(...normalizeStringArray(entry.value ?? entry.values));
      }
    }
  } else if (explicitFields && typeof explicitFields === "object") {
    for (const value of Object.values(explicitFields)) {
      values.push(...normalizeStringArray(value));
    }
  }

  for (const [key, value] of Object.entries(rawInfobox)) {
    if (RESERVED_INFOBOX_KEYS.has(key)) continue;
    values.push(...normalizeStringArray(value));
  }

  return values;
}

function extractWikilinks(text) {
  const results = [];
  const regex = /\[\[([^[\]|]+?)(?:\|[^[\]]+?)?\]\]/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    // Strip optional section fragment (e.g. [[Topic#Section]])
    const targetTitle = match[1].split("#")[0].trim();
    const targetSlug = slugify(targetTitle);
    if (!targetTitle || !targetSlug) continue;
    results.push({ targetTitle, targetSlug });
  }

  return results;
}

function parseInternalHref(rawHref, fallbackLabel = "") {
  const href = rawHref.trim();
  if (!href || href.startsWith("#")) return null;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) return null;

  try {
    const parsed = new URL(href, "https://opensynth.local");
    const pathname = decodeURIComponent(parsed.pathname);

    // /missing?topic=<Topic>
    if (pathname === "/missing") {
      const topic = parsed.searchParams.get("topic")?.trim();
      if (!topic) return null;
      const targetSlug = slugify(topic);
      return targetSlug ? { targetTitle: topic, targetSlug } : null;
    }

    // /article/<slug> or /articles/<slug>
    const articleMatch = /^\/articles?\/([^/]+)\/?$/i.exec(pathname);
    if (articleMatch) {
      const rawSlug = articleMatch[1].replace(/\.(md|mdx)$/i, "");
      const targetSlug = slugify(rawSlug);
      if (!targetSlug) return null;
      const cleanLabel = fallbackLabel.trim();
      return {
        targetTitle: cleanLabel || rawSlug,
        targetSlug,
      };
    }

    // Relative markdown/MDX file link (e.g. ./some-topic.md or some-topic.mdx)
    if (!href.startsWith("/") && /\.(md|mdx)$/i.test(pathname)) {
      const base = path.basename(pathname).replace(/\.(md|mdx)$/i, "");
      if (base.startsWith("_") || base.startsWith(".")) return null;
      const targetSlug = slugify(base);
      if (!targetSlug) return null;
      const cleanLabel = fallbackLabel.trim();
      return {
        targetTitle: cleanLabel || base,
        targetSlug,
      };
    }
  } catch {
    return null;
  }

  return null;
}

function extractInternalLinksFromBody(markdown) {
  const stripped = stripCodeAndComments(markdown);
  const links = [];

  // 1. [[Wikilink]] and [[Wikilink|Display]]
  links.push(...extractWikilinks(stripped));

  // 2. Standard Markdown internal links [label](href), ignoring images ![alt](src)
  const mdLinkRegex = /(?<!\!)\[([^\]]*)\]\(([^)\s]+)(?:\s+["'][^"']*["'])?\)/g;
  let match;
  while ((match = mdLinkRegex.exec(stripped)) !== null) {
    const label = match[1];
    const href = match[2];
    const parsed = parseInternalHref(href, label);
    if (parsed) {
      links.push(parsed);
    }
  }

  // 3. MDX / HTML <a href="..."> or <Link href="...">
  const jsxLinkRegex = /<(?:a|Link)\b[^>]*\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/(?:a|Link)>/g;
  while ((match = jsxLinkRegex.exec(stripped)) !== null) {
    const href = match[1];
    const label = match[2].replace(/<[^>]+>/g, "").trim();
    const parsed = parseInternalHref(href, label);
    if (parsed) {
      links.push(parsed);
    }
  }

  return links;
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
  const articleFiles = collectArticleFiles(ARTICLES_DIR);

  const existingSlugs = new Set();
  const existingTitles = new Set();
  const parsedArticles = [];

  for (const { relPath, fullPath } of articleFiles) {
    const rawSource = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(rawSource);

    const fallbackSlug = path.basename(relPath).replace(/\.(md|mdx)$/i, "");
    const slug =
      typeof data.slug === "string" && data.slug.trim()
        ? slugify(data.slug)
        : slugify(fallbackSlug);
    const title =
      typeof data.title === "string" && data.title.trim() ? data.title.trim() : fallbackSlug;

    if (slug) existingSlugs.add(slug);
    const titleSlug = slugify(title);
    if (titleSlug) existingSlugs.add(titleSlug);
    if (title) existingTitles.add(title.toLowerCase());

    parsedArticles.push({
      relPath,
      slug,
      title,
      data,
      content,
    });
  }

  /** @type {Map<string, { slug: string, count: number, articles: Set<string>, titleCounts: Map<string, number> }>} */
  const redLinks = new Map();
  let totalRedLinkRefs = 0;

  for (const article of parsedArticles) {
    const bodyLinks = extractInternalLinksFromBody(article.content);
    const infoboxValues = extractInfoboxValues(article.data.infobox);
    const infoboxLinks = infoboxValues.flatMap(extractWikilinks);

    for (const { targetTitle, targetSlug } of [...infoboxLinks, ...bodyLinks]) {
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
      if (b.count !== a.count) return b.count - a.count;
      if (b.articles.length !== a.articles.length) return b.articles.length - a.articles.length;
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
