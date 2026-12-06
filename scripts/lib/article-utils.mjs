import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

export const RESERVED_INFOBOX_KEYS = new Set([
  "title",
  "subtitle",
  "image",
  "imageAlt",
  "caption",
  "imageCredit",
  "imageSource",
  "fields",
  "facts",
  "reviewScores",
]);

/**
 * Mirrors src/lib/format.ts `slugify` so link resolution in scripts matches Next.js rendering.
 */
export function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function collectArticleFiles(dir = ARTICLES_DIR, prefix = "") {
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

export function stripCodeAndComments(markdown) {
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

export function normalizeStringArray(value) {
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

export function extractInfoboxValues(rawInfobox) {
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

export function extractWikilinks(text) {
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

export function parseInternalHref(rawHref, fallbackLabel = "") {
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

export function extractInternalLinksFromBody(markdown) {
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

export function extractAllInternalLinks(data, content) {
  const infoboxLinks = extractInfoboxValues(data?.infobox).flatMap(extractWikilinks);
  const bodyLinks = extractInternalLinksFromBody(content ?? "");
  return [...infoboxLinks, ...bodyLinks];
}

export function extractInlineCitations(markdown) {
  const cleaned = stripCodeAndComments(markdown).replace(/^[ \t]{0,3}\[\d+\]:[ \t]*\S+.*$/gm, "");
  // Match [[Wikilinks]] first so numeric wikilinks like [[1984]] are not treated as citations
  const regex = /\[\[([^[\]|]+?)(?:\|[^[\]]+?)?\]\]|(?<!\!)\[(\d+)\](?!\()/g;
  const citations = [];
  let match;

  while ((match = regex.exec(cleaned)) !== null) {
    if (match[1] !== undefined) continue;
    if (match[2] !== undefined) {
      citations.push(Number.parseInt(match[2], 10));
    }
  }

  return citations;
}

/**
 * Validates frontmatter reference date values:
 * accepts Date objects (from unquoted YAML dates), 4-digit integer years,
 * or non-empty strings containing a 4-digit year (e.g. "2024-05-15", "2024-05", "May 2024", "2024").
 */
export function isValidReferenceDate(value) {
  if (value instanceof Date) {
    return !Number.isNaN(value.getTime());
  }
  if (typeof value === "number") {
    return Number.isInteger(value) && value >= 1000 && value <= 2999;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return false;
    return /\b(1\d{3}|2\d{3})\b/.test(trimmed);
  }
  return false;
}

export function deriveArticleIdentity(relPath, data) {
  const fallbackSlug = path.basename(relPath).replace(/\.(md|mdx)$/i, "");
  const slug =
    typeof data?.slug === "string" && data.slug.trim()
      ? slugify(data.slug)
      : slugify(fallbackSlug);
  const title =
    typeof data?.title === "string" && data.title.trim() ? data.title.trim() : fallbackSlug;
  return { slug, title };
}

export function loadArticleIndex(articlesDir = ARTICLES_DIR) {
  const articleFiles = collectArticleFiles(articlesDir);
  const existingSlugs = new Set();
  const existingTitles = new Set();
  const articles = [];

  for (const { relPath, fullPath } of articleFiles) {
    const rawSource = fs.readFileSync(fullPath, "utf8");
    let data = {};
    let content = "";
    try {
      const parsed = matter(rawSource);
      data = parsed.data ?? {};
      content = parsed.content ?? "";
    } catch {
      // Allow individual callers to report parse errors on malformed files without crashing index loading
      const fallbackSlug = slugify(path.basename(relPath).replace(/\.(md|mdx)$/i, ""));
      if (fallbackSlug) existingSlugs.add(fallbackSlug);
      continue;
    }

    const { slug, title } = deriveArticleIdentity(relPath, data);
    if (slug) existingSlugs.add(slug);
    const titleSlug = slugify(title);
    if (titleSlug) existingSlugs.add(titleSlug);
    if (title) existingTitles.add(title.toLowerCase());

    articles.push({
      relPath,
      fullPath,
      slug,
      title,
      data,
      content,
    });
  }

  return {
    articles,
    existingSlugs,
    existingTitles,
  };
}

/**
 * Returns unique red-link entries (Map<slug, title>) from parsed frontmatter+body
 * given the set of currently published slugs and titles.
 */
export function extractUniqueRedLinks(data, content, existingSlugs, existingTitles) {
  const links = extractAllInternalLinks(data, content);
  const redLinks = new Map();

  for (const { targetTitle, targetSlug } of links) {
    if (existingSlugs.has(targetSlug) || existingTitles.has(targetTitle.toLowerCase())) {
      continue;
    }
    if (!redLinks.has(targetSlug)) {
      redLinks.set(targetSlug, targetTitle);
    }
  }

  return redLinks;
}
