import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  ENCYCLOPEDIA_TAXONOMY,
  findTaxonomyCategoryByName,
} from "@/config/taxonomy";
import { slugify } from "@/lib/format";
import { renderArticleMarkdown } from "@/lib/markdown";
import type {
  Article,
  ArticleInfobox,
  ArticleReference,
  ArticleSummary,
  CategoryInfo,
  InfoboxRow,
  SearchIndexItem,
  SubcategoryGroup,
} from "@/types/article";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const RESERVED_INFOBOX_KEYS = new Set([
  "title",
  "subtitle",
  "image",
  "imageAlt",
  "caption",
  "fields",
  "facts",
]);

interface RawReference {
  title?: unknown;
  url?: unknown;
  date?: unknown;
  publisher?: unknown;
}

function normalizeStringArray(value: unknown): string[] {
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

function parseInfobox(raw: unknown, fallbackTitle: string): ArticleInfobox {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { title: fallbackTitle, rows: [] };
  }

  const obj = raw as Record<string, unknown>;
  const rows: InfoboxRow[] = [];

  const explicitFields = obj.fields ?? obj.facts;
  if (Array.isArray(explicitFields)) {
    for (const entry of explicitFields) {
      if (entry && typeof entry === "object") {
        const record = entry as Record<string, unknown>;
        const label = String(record.label ?? record.key ?? "").trim();
        const values = normalizeStringArray(record.value ?? record.values);
        if (label && values.length > 0) {
          rows.push({ label, values });
        }
      }
    }
  } else if (explicitFields && typeof explicitFields === "object") {
    for (const [label, value] of Object.entries(explicitFields as Record<string, unknown>)) {
      const values = normalizeStringArray(value);
      if (label.trim() && values.length > 0) {
        rows.push({ label: label.trim(), values });
      }
    }
  }

  for (const [key, value] of Object.entries(obj)) {
    if (RESERVED_INFOBOX_KEYS.has(key)) continue;
    const values = normalizeStringArray(value);
    if (values.length > 0) {
      rows.push({ label: key, values });
    }
  }

  return {
    title: typeof obj.title === "string" && obj.title.trim() ? obj.title.trim() : fallbackTitle,
    subtitle: typeof obj.subtitle === "string" && obj.subtitle.trim() ? obj.subtitle.trim() : undefined,
    image: typeof obj.image === "string" && obj.image.trim() ? obj.image.trim() : undefined,
    imageAlt: typeof obj.imageAlt === "string" && obj.imageAlt.trim() ? obj.imageAlt.trim() : undefined,
    caption: typeof obj.caption === "string" && obj.caption.trim() ? obj.caption.trim() : undefined,
    rows,
  };
}

function parseReferences(raw: unknown): ArticleReference[] {
  if (!Array.isArray(raw)) return [];
  const refs: ArticleReference[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const ref = item as RawReference;
    const title = typeof ref.title === "string" ? ref.title.trim() : "";
    const url = typeof ref.url === "string" ? ref.url.trim() : "";
    if (!title) continue;

    refs.push({
      index: refs.length + 1,
      title,
      url,
      date: typeof ref.date === "string" && ref.date.trim() ? ref.date.trim() : undefined,
      publisher:
        typeof ref.publisher === "string" && ref.publisher.trim() ? ref.publisher.trim() : undefined,
    });
  }

  return refs;
}

function estimateReadingTime(content: string): { wordCount: number; readingTimeMinutes: number } {
  const plainText = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .trim();
  const words = plainText ? plainText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const readingTimeMinutes = Math.max(1, Math.round(wordCount / 225));
  return { wordCount, readingTimeMinutes };
}

function normalizeDateField(value: unknown): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && value.trim()) {
    return value.trim();
  }
  return "2026-01-01";
}

function getArticleFilenames(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((file) => {
      if (file.startsWith("_") || file.startsWith(".")) return false;
      return file.endsWith(".md") || file.endsWith(".mdx");
    })
    .sort();
}

interface ParsedFile {
  summary: ArticleSummary;
  infobox: ArticleInfobox;
  references: ArticleReference[];
  content: string;
  wordCount: number;
}

function readArticleFile(filename: string): ParsedFile {
  const fullPath = path.join(ARTICLES_DIR, filename);
  const rawSource = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(rawSource);

  const fallbackSlug = filename.replace(/\.(md|mdx)$/, "");
  const slug =
    typeof data.slug === "string" && data.slug.trim() ? slugify(data.slug) : slugify(fallbackSlug);
  const title = typeof data.title === "string" && data.title.trim() ? data.title.trim() : fallbackSlug;
  const summaryText = typeof data.summary === "string" ? data.summary.trim() : "";

  const rawCategory =
    typeof data.category === "string" && data.category.trim() ? data.category.trim() : "General";
  const matchedTaxonomy = findTaxonomyCategoryByName(rawCategory);
  const category = matchedTaxonomy ? matchedTaxonomy.name : rawCategory;
  const categorySlug = matchedTaxonomy ? matchedTaxonomy.slug : slugify(rawCategory);

  const subcategory =
    typeof data.subcategory === "string" && data.subcategory.trim()
      ? data.subcategory.trim()
      : undefined;
  const subcategorySlug = subcategory ? slugify(subcategory) : undefined;

  const tags = normalizeStringArray(data.tags);
  const lastUpdated = normalizeDateField(data.lastUpdated);
  const verificationStatus =
    typeof data.verificationStatus === "string" && data.verificationStatus.trim()
      ? data.verificationStatus.trim()
      : "AI-Drafted · Human-Verified";
  const featured = Boolean(data.featured);

  const infobox = parseInfobox(data.infobox, title);
  const references = parseReferences(data.references);
  const { wordCount, readingTimeMinutes } = estimateReadingTime(content);

  const summary: ArticleSummary = {
    slug,
    title,
    summary: summaryText,
    category,
    categorySlug,
    subcategory,
    subcategorySlug,
    tags,
    lastUpdated,
    verificationStatus,
    featured,
    sourceCount: references.length,
    readingTimeMinutes,
    infoboxImage: infobox.image,
    infoboxImageAlt: infobox.imageAlt || `${title} illustration`,
  };

  return {
    summary,
    infobox,
    references,
    content,
    wordCount,
  };
}

function getAllParsedFiles(): ParsedFile[] {
  return getArticleFilenames()
    .map(readArticleFile)
    .sort((a, b) => {
      const dateCompare = b.summary.lastUpdated.localeCompare(a.summary.lastUpdated);
      if (dateCompare !== 0) return dateCompare;
      return a.summary.title.localeCompare(b.summary.title);
    });
}

export function getAllArticles(): ArticleSummary[] {
  return getAllParsedFiles().map((item) => item.summary);
}

export function getArticleSlugs(): string[] {
  return getAllParsedFiles().map((item) => item.summary.slug);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const match = getAllParsedFiles().find((item) => item.summary.slug === slug);
  if (!match) return null;

  const rendered = await renderArticleMarkdown(match.content, match.references);

  return {
    ...match.summary,
    infobox: match.infobox,
    references: match.references,
    toc: rendered.toc,
    html: rendered.html,
    wordCount: match.wordCount,
    citedReferenceIndices: rendered.citedReferenceIndices,
  };
}

function buildSubcategoryGroups(
  articles: ArticleSummary[],
  plannedSubcategories: readonly string[]
): SubcategoryGroup[] {
  const groups = new Map<string, SubcategoryGroup>();

  for (const article of articles) {
    const subName = article.subcategory || "General";
    const subSlug = slugify(subName);
    const existing = groups.get(subSlug);
    if (existing) {
      existing.count += 1;
      existing.articles.push(article);
    } else {
      groups.set(subSlug, {
        name: subName,
        slug: subSlug,
        count: 1,
        articles: [article],
      });
    }
  }

  const orderMap = new Map(plannedSubcategories.map((name, idx) => [slugify(name), idx]));

  return Array.from(groups.values()).sort((a, b) => {
    const orderA = orderMap.get(a.slug) ?? 999;
    const orderB = orderMap.get(b.slug) ?? 999;
    if (orderA !== orderB) return orderA - orderB;
    return a.name.localeCompare(b.name);
  });
}

export function getAllCategories(options?: { includeEmpty?: boolean }): CategoryInfo[] {
  const includeEmpty = options?.includeEmpty ?? false;
  const articles = getAllArticles();
  const bySlug = new Map<string, ArticleSummary[]>();

  for (const article of articles) {
    const list = bySlug.get(article.categorySlug) ?? [];
    list.push(article);
    bySlug.set(article.categorySlug, list);
  }

  const results: CategoryInfo[] = [];

  // 1. Canonical taxonomy categories in editorial order
  for (const canonical of ENCYCLOPEDIA_TAXONOMY) {
    const catArticles = bySlug.get(canonical.slug) ?? [];
    if (!includeEmpty && catArticles.length === 0) continue;

    const tags = Array.from(new Set(catArticles.flatMap((a) => a.tags)));
    results.push({
      name: canonical.name,
      slug: canonical.slug,
      description: canonical.description,
      count: catArticles.length,
      articles: catArticles,
      subcategories: buildSubcategoryGroups(catArticles, canonical.subcategories),
      plannedSubcategories: [...canonical.subcategories],
      tags,
      isCanonical: true,
    });
    bySlug.delete(canonical.slug);
  }

  // 2. Any custom non-canonical categories present in article frontmatter
  const extraEntries = Array.from(bySlug.entries()).sort(([, listA], [, listB]) =>
    (listA[0]?.category ?? "").localeCompare(listB[0]?.category ?? "")
  );

  for (const [slug, catArticles] of extraEntries) {
    const name = catArticles[0]?.category ?? slug;
    const tags = Array.from(new Set(catArticles.flatMap((a) => a.tags)));
    results.push({
      name,
      slug,
      description: `Encyclopedia entries filed under ${name}.`,
      count: catArticles.length,
      articles: catArticles,
      subcategories: buildSubcategoryGroups(catArticles, []),
      plannedSubcategories: [],
      tags,
      isCanonical: false,
    });
  }

  return results;
}

export function getCategoryBySlug(categorySlug: string): CategoryInfo | null {
  return getAllCategories({ includeEmpty: true }).find((cat) => cat.slug === categorySlug) ?? null;
}

export function getRelatedArticles(
  current: Pick<ArticleSummary, "slug" | "categorySlug" | "subcategorySlug" | "tags">,
  limit = 3
): { articles: ArticleSummary[]; isDirectMatch: boolean } {
  const others = getAllArticles().filter((article) => article.slug !== current.slug);
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));

  const scored = others.map((article) => {
    let score = 0;
    if (current.subcategorySlug && article.subcategorySlug === current.subcategorySlug) {
      score += 4;
    }
    if (article.categorySlug === current.categorySlug) {
      score += 3;
    }
    for (const tag of article.tags) {
      if (currentTags.has(tag.toLowerCase())) {
        score += 2;
      }
    }
    return { article, score };
  });

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return b.article.lastUpdated.localeCompare(a.article.lastUpdated);
  });

  const matched = scored.filter((item) => item.score > 0);
  if (matched.length > 0) {
    return {
      articles: scored.slice(0, limit).map((item) => item.article),
      isDirectMatch: true,
    };
  }

  return {
    articles: scored.slice(0, limit).map((item) => item.article),
    isDirectMatch: false,
  };
}

export function getSearchIndex(): SearchIndexItem[] {
  return getAllArticles().map((article) => ({
    slug: article.slug,
    title: article.title,
    summary: article.summary,
    category: article.category,
    categorySlug: article.categorySlug,
    subcategory: article.subcategory,
    tags: article.tags,
    lastUpdated: article.lastUpdated,
    verificationStatus: article.verificationStatus,
    sourceCount: article.sourceCount,
    readingTimeMinutes: article.readingTimeMinutes,
  }));
}

export function getEncyclopediaStats() {
  const articles = getAllArticles();
  const activeCategories = getAllCategories({ includeEmpty: false });
  const totalTaxonomyCategories = getAllCategories({ includeEmpty: true });
  const totalSources = articles.reduce((sum, article) => sum + article.sourceCount, 0);
  const latestUpdate = articles[0]?.lastUpdated ?? "";

  return {
    articleCount: articles.length,
    activeCategoryCount: activeCategories.length,
    categoryCount: totalTaxonomyCategories.length,
    totalSources,
    latestUpdate,
  };
}
