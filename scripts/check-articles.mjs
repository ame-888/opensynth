#!/usr/bin/env node
/**
 * Editorial quality, wikilink, and taxonomy checker for /content/articles/*.md(x).
 * Run with: npm run check:content
 */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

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

const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => !f.startsWith("_") && !f.startsWith(".") && (f.endsWith(".md") || f.endsWith(".mdx")))
  .sort();

let errorCount = 0;
let warningCount = 0;

for (const file of files) {
  const fullPath = path.join(ARTICLES_DIR, file);
  const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));
  const errors = [];
  const warnings = [];

  for (const field of ["title", "summary", "category", "lastUpdated", "verificationStatus"]) {
    if (!data[field] || String(data[field]).trim() === "") {
      errors.push(`Missing required frontmatter field "${field}".`);
    }
  }

  if (data.category) {
    const validSubs = CANONICAL_TAXONOMY.get(data.category);
    if (!validSubs) {
      warnings.push(
        `Category "${data.category}" is not in the canonical taxonomy (src/config/taxonomy.ts).`
      );
    } else if (!data.subcategory) {
      warnings.push(`Missing recommended "subcategory" for category "${data.category}".`);
    } else if (!validSubs.includes(data.subcategory)) {
      warnings.push(
        `Subcategory "${data.subcategory}" is not listed under "${data.category}" (${validSubs.join(", ")}).`
      );
    }
  }

  const references = Array.isArray(data.references) ? data.references : [];
  if (references.length === 0) {
    errors.push("Article has 0 references. Every article must cite verifiable sources.");
  }

  const firstH2Index = content.search(/^##\s+/m);
  const body = firstH2Index >= 0 ? content.slice(firstH2Index) : content;

  // Check inline citations [N] (supporting chained citations like [1][2] while ignoring markdown links [1](url))
  const allMatches = [...content.matchAll(/\[(\d+)\](?!\()/g)].map((m) => Number(m[1]));
  const bodyMatches = [...body.matchAll(/\[(\d+)\](?!\()/g)].map((m) => Number(m[1]));
  const citedSet = new Set(allMatches);

  for (const num of citedSet) {
    if (num < 1 || num > references.length) {
      errors.push(`Inline citation [${num}] has no matching entry in references (1..${references.length}).`);
    }
  }

  for (let i = 1; i <= references.length; i++) {
    if (!citedSet.has(i)) {
      warnings.push(`Reference [${i}] ("${references[i - 1]?.title || "Untitled"}") is never cited inline.`);
    }
  }

  if (firstH2Index >= 0 && bodyMatches.length === 0) {
    errors.push("Article body contains no inline citations.");
  }

  // Check internal [[Wikilink]] count & duplicate overlinking
  const wikilinks = [...content.matchAll(/\[\[([^[\]|]+?)(?:\|[^[\]]+?)?\]\]/g)].map((m) =>
    m[1].trim().toLowerCase()
  );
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

  // Check for excessive raw external markdown hyperlinks in prose
  const markdownLinks = [...content.matchAll(/(?<!\!)\[[^\]]+\]\(https?:\/\/[^)]+\)/g)];
  if (markdownLinks.length > 3) {
    warnings.push(
      `Found ${markdownLinks.length} raw external hyperlinks in prose. Prefer numbered references over external prose links.`
    );
  }

  if (errors.length === 0 && warnings.length === 0) {
    console.log(
      `✓ ${file} — ${references.length} sources, ${bodyMatches.length} body citations, ${wikilinks.length} wikilinks, taxonomy valid`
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
