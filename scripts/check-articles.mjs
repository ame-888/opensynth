#!/usr/bin/env node
/**
 * Editorial quality, duplicate slug/title, wikilink, citation, and taxonomy checker
 * for /content/articles/*.md(x).
 * Run with: npm run check:content
 */

import fs from "node:fs";
import matter from "gray-matter";
import {
  ARTICLES_DIR,
  collectArticleFiles,
  deriveArticleIdentity,
  extractInlineCitations,
  extractWikilinks,
  isValidReferenceDate,
  normalizeStringArray,
  stripCodeAndComments,
} from "./lib/article-utils.mjs";

// Canonical 2-level taxonomy (must stay aligned with src/config/taxonomy.ts)
const CANONICAL_TAXONOMY = new Map([
  [
    "Science & Nature",
    ["Biology & Genetics", "Physics & Astronomy", "Chemistry", "Medicine & Health", "Earth & Environment"],
  ],
  [
    "Technology & Computing",
    ["Computing & Software", "Internet & Web", "Artificial Intelligence", "Hardware & Electronics", "Engineering"],
  ],
  [
    "History & Society",
    ["World History", "Internet History", "Politics & Law", "Economics", "Social Movements"],
  ],
  [
    "Culture & Media",
    ["Video Games", "Film & Television", "Music", "Literature", "Visual Arts & Design", "Digital Culture"],
  ],
  [
    "People & Biographies",
    ["Scientists & Inventors", "Artists & Creators", "Technologists", "Historical Figures"],
  ],
  [
    "Philosophy & Ideas",
    ["Philosophy & Ethics", "Mathematics & Logic", "Linguistics", "Psychology"],
  ],
  [
    "Geography & Places",
    ["Countries & Regions", "Cities & Landmarks", "Natural Features"],
  ],
  [
    "Everyday Life & Games",
    ["Sports & Recreation", "Tabletop & Puzzles", "Food & Drink", "Architecture & Transport"],
  ],
]);

const CANONICAL_QUALITY_TIERS = new Set([
  "Opus",
  "Monograph",
  "Chronicle",
  "Primer",
  "Sketch",
]);

const CANONICAL_NOTABILITY_TIERS = new Set([
  "Cornerstone",
  "Landmark",
  "Touchstone",
  "Cult Classic",
  "Deep Cut",
  "Curio",
]);

const files = collectArticleFiles(ARTICLES_DIR);

let errorCount = 0;
let warningCount = 0;

const seenSlugs = new Map();
const seenTitles = new Map();

for (const { relPath: file, fullPath } of files) {
  const errors = [];
  const warnings = [];

  let data;
  let content;
  try {
    const parsed = matter(fs.readFileSync(fullPath, "utf8"));
    data = parsed.data ?? {};
    content = parsed.content ?? "";
  } catch (err) {
    console.log(`• ${file}`);
    console.error(`  ✗ ERROR: Failed to parse frontmatter/markdown: ${err.message}`);
    errorCount++;
    continue;
  }

  // 1. Required frontmatter fields
  for (const field of ["title", "summary", "category", "subcategory", "quality", "notability", "lastUpdated"]) {
    if (data[field] === undefined || data[field] === null || String(data[field]).trim() === "") {
      errors.push(`Missing required frontmatter field "${field}".`);
    }
  }

  // 2. Duplicate slug & duplicate title check
  const { slug, title } = deriveArticleIdentity(file, data);
  if (slug) {
    if (seenSlugs.has(slug)) {
      errors.push(`Duplicate slug "${slug}" (already used by ${seenSlugs.get(slug)}).`);
    } else {
      seenSlugs.set(slug, file);
    }
  }
  const normalizedTitle = title.trim().toLowerCase();
  if (normalizedTitle) {
    if (seenTitles.has(normalizedTitle)) {
      errors.push(`Duplicate title "${title}" (already used by ${seenTitles.get(normalizedTitle)}).`);
    } else {
      seenTitles.set(normalizedTitle, file);
    }
  }

  // 3. Canonical taxonomy & classification validation
  if (data.category) {
    const validSubs = CANONICAL_TAXONOMY.get(data.category);
    if (!validSubs) {
      errors.push(
        `Category "${data.category}" is not in the canonical taxonomy (src/config/taxonomy.ts).`
      );
    } else if (data.subcategory && !validSubs.includes(data.subcategory)) {
      errors.push(
        `Subcategory "${data.subcategory}" is not listed under "${data.category}" (${validSubs.join(", ")}).`
      );
    }
  }

  if (data.quality && !CANONICAL_QUALITY_TIERS.has(String(data.quality).trim())) {
    errors.push(
      `Quality "${data.quality}" is not a canonical grade (${Array.from(CANONICAL_QUALITY_TIERS).join(", ")}).`
    );
  }

  if (data.notability && !CANONICAL_NOTABILITY_TIERS.has(String(data.notability).trim())) {
    errors.push(
      `Notability "${data.notability}" is not a canonical tier (${Array.from(CANONICAL_NOTABILITY_TIERS).join(", ")}).`
    );
  }

  const tags = normalizeStringArray(data.tags);
  if (tags.length < 3 || tags.length > 6) {
    errors.push(`Expected 3–6 frontmatter "tags", found ${tags.length}.`);
  }

  // 4. References list & full source metadata (title, url, publisher, date)
  const references = Array.isArray(data.references) ? data.references : [];
  if (references.length === 0) {
    errors.push("Article has 0 references. Every article must cite verifiable sources.");
  }

  for (let i = 0; i < references.length; i++) {
    const num = i + 1;
    const ref = references[i];
    if (!ref || typeof ref !== "object" || Array.isArray(ref)) {
      errors.push(`Reference [${num}] must be an object with title, url, publisher, and date fields.`);
      continue;
    }

    if (typeof ref.title !== "string" || !ref.title.trim()) {
      errors.push(`Reference [${num}] is missing required "title".`);
    }
    if (typeof ref.publisher !== "string" || !ref.publisher.trim()) {
      errors.push(`Reference [${num}] is missing required "publisher".`);
    }
    if (!isValidReferenceDate(ref.date)) {
      errors.push(`Reference [${num}] is missing a valid "date".`);
    }
    if (typeof ref.url !== "string" || !ref.url.trim()) {
      errors.push(`Reference [${num}] is missing required "url".`);
    } else {
      try {
        const parsedUrl = new URL(ref.url.trim());
        if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
          errors.push(`Reference [${num}] has unsupported URL protocol "${parsedUrl.protocol}".`);
        }
      } catch {
        errors.push(`Reference [${num}] has a malformed URL: "${ref.url}".`);
      }
    }
  }

  // 5. Inline citations [N] bidirectional integrity
  const firstH2Index = content.search(/^##\s+/m);
  const body = firstH2Index >= 0 ? content.slice(firstH2Index) : content;

  const allMatches = extractInlineCitations(content);
  const bodyMatches = extractInlineCitations(body);
  const citedSet = new Set(allMatches);

  for (const num of Array.from(citedSet).sort((a, b) => a - b)) {
    if (num < 1 || num > references.length) {
      errors.push(`Inline citation [${num}] has no matching entry in references (1..${references.length}).`);
    }
  }

  for (let i = 1; i <= references.length; i++) {
    if (!citedSet.has(i)) {
      errors.push(`Reference [${i}] ("${references[i - 1]?.title || "Untitled"}") is never cited inline.`);
    }
  }

  if (firstH2Index >= 0 && bodyMatches.length === 0) {
    errors.push("Article body contains no inline citations.");
  }

  const infobox = data.infobox;
  if (infobox?.imageCredit !== undefined || infobox?.imageSource !== undefined) {
    const { image, imageAlt, caption, imageCredit, imageSource } = infobox;
    if (![image, imageAlt, caption, imageCredit].every((value) => typeof value === "string" && value.trim())) {
      errors.push("Credited infobox images require an image, alt text, caption, and credit.");
    }
    if (typeof imageSource !== "string" || !/^https?:\/\//i.test(imageSource.trim()) || !URL.canParse(imageSource)) {
      errors.push("Credited infobox images require an HTTP or HTTPS source URL.");
    }
  }
  if (infobox?.reviewScores !== undefined) {
    if (!Array.isArray(infobox.reviewScores) || infobox.reviewScores.length === 0) {
      errors.push("Infobox reviewScores must contain at least one score.");
    } else {
      const outlets = new Set();
      for (const entry of infobox.reviewScores) {
        const { outlet, score, reference } = entry ?? {};
        if (typeof outlet !== "string" || !outlet.trim() ||
            typeof score !== "string" || !score.trim() ||
            !Number.isInteger(reference) || reference < 1 || reference > references.length ||
            !bodyMatches.includes(reference)) {
          errors.push("Review scores require an outlet, a score in its original scale (such as 9/10), and a reference cited in the body.");
        } else if (outlets.has(outlet.trim())) {
          errors.push(`Duplicate review score outlet "${outlet.trim()}". Include the platform or edition when listing distinct scores.`);
        } else {
          outlets.add(outlet.trim());
        }
      }
    }
  }

  // 6. Heading hierarchy & conciseness check (clean ## / ### hierarchy; no # H1 in body)
  const strippedContent = stripCodeAndComments(content);
  const headingMatches = [...strippedContent.matchAll(/^(#{1,6})\s+(.+)$/gm)];
  let previousLevel = 1;
  let reportedHierarchyIssue = false;
  for (const match of headingMatches) {
    const level = match[1].length;
    const rawHeading = match[2].trim();
    if (!reportedHierarchyIssue) {
      if (level === 1) {
        warnings.push("Avoid `#` (H1) headings in article Markdown; the page renders the title as H1 automatically.");
        reportedHierarchyIssue = true;
      } else if (level > previousLevel + 1) {
        warnings.push(`Skipped heading level detected (jumped from H${previousLevel} to H${level}). Use clean ##/### hierarchy.`);
        reportedHierarchyIssue = true;
      }
    }
    previousLevel = level;

    const cleanHeading = rawHeading.replace(/[*_`]/g, "").trim();
    const wordCount = cleanHeading.split(/\s+/).filter(Boolean).length;
    if (wordCount > 5 || cleanHeading.length > 42) {
      warnings.push(
        `Heading "${cleanHeading}" is verbose (${wordCount} words, ${cleanHeading.length} chars); keep section titles concise.`
      );
    }
  }

  // 7. Internal [[Wikilink]] count & duplicate overlinking (MOS:OVERLINK)
  const wikilinks = extractWikilinks(strippedContent).map((link) => link.targetSlug);
  const seenTargets = new Set();
  const duplicates = new Set();
  for (const target of wikilinks) {
    if (seenTargets.has(target)) {
      duplicates.add(target);
    }
    seenTargets.add(target);
  }
  if (duplicates.size > 0) {
    warnings.push(
      `Duplicate internal wikilinks found (prefer linking once on first mention): ${Array.from(duplicates).join(", ")}`
    );
  }

  // 8. Disallow raw external URLs in body prose (external sources belong in frontmatter references)
  const withoutImages = strippedContent.replace(/!\[[^\]]*\]\([^)]+\)/g, "");
  const markdownExternalLinks = [...withoutImages.matchAll(/(?<!\!)\[[^\]]+\]\(https?:\/\/[^)]+\)/g)];
  const withoutMdLinks = withoutImages.replace(/(?<!\!)\[[^\]]+\]\(https?:\/\/[^)]+\)/g, "");
  const bareExternalUrls = [...withoutMdLinks.matchAll(/\bhttps?:\/\/[^\s<>()]+/g)];
  const totalRawExternalUrls = markdownExternalLinks.length + bareExternalUrls.length;
  if (totalRawExternalUrls > 0) {
    errors.push(
      `Found ${totalRawExternalUrls} raw external URL${totalRawExternalUrls === 1 ? "" : "s"} in body text. Move external sources to frontmatter "references" and cite with [N].`
    );
  }

  if (errors.length === 0 && warnings.length === 0) {
    console.log(
      `✓ ${file} — ${data.quality} · ${data.notability} · ${references.length} sources, ${bodyMatches.length} body citations, ${wikilinks.length} wikilinks`
    );
  } else {
    console.log(`• ${file}`);
    for (const err of errors) {
      console.error(`  ✗ ERROR: ${err}`);
      errorCount++;
    }
    for (const warn of warnings) {
      console.warn(`  ! WARN:  ${warn}`);
      warningCount++;
    }
  }
}

console.log(`\nChecked ${files.length} articles: ${errorCount} errors, ${warningCount} warnings.`);
if (errorCount > 0) {
  process.exit(1);
}
