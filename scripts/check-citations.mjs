#!/usr/bin/env node
/**
 * Citation integrity, source metadata, red-link cap, and live external URL checker
 * for OpenSynth articles.
 *
 * Checks changed/new article files (or explicitly passed files) for:
 *   1. Citation numbering match (every inline [N] maps to frontmatter references 1..K and vice versa)
 *   2. Full frontmatter source metadata (title, valid http(s) url, publisher, date)
 *   3. Max 3 new red links per article (links to unwritten encyclopedia topics)
 *   4. Live HTTP 2xx/3xx reachability for every reference URL
 *
 * Usage:
 *   npm run check:citations                                  # checks added/modified articles in git status/diff
 *   npm run check:citations -- --base origin/main            # checks articles added/modified since a git ref
 *   npm run check:citations -- content/articles/foo.md ...   # checks specific files
 *   npm run check:citations -- --timeout 15000 <files...>    # custom HTTP timeout in ms
 *   npm run check:citations -- --max-redlinks 3 <files...>   # custom max new red links per article
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  ARTICLES_DIR,
  deriveArticleIdentity,
  extractInlineCitations,
  extractUniqueRedLinks,
  isValidReferenceDate,
  loadArticleIndex,
  slugify,
} from "./lib/article-utils.mjs";

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_REDLINKS = 3;
const MAX_CONCURRENCY = 6;
const RETRY_DELAY_MS = 1_000;
const TRANSIENT_HTTP_STATUSES = new Set([429, 502, 503, 504]);

const EXPLICIT_COUNT_FIELDS = [
  "sourceCount",
  "source_count",
  "sourcesCount",
  "sources_count",
  "referenceCount",
  "reference_count",
];

const REQUEST_HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "en-US,en;q=0.9",
};

function printUsage() {
  console.log("Usage: npm run check:citations -- [options] [file1 file2 ...]");
  console.log("");
  console.log("If no files are passed, checks only added or modified article files");
  console.log("reported by `git status` / `git diff` (or relative to `--base <ref>`).");
  console.log("");
  console.log("Options:");
  console.log("  --base <ref>         Git base ref for changed-file discovery and red-link diffing");
  console.log(`  --timeout <ms>       HTTP request timeout per URL (default: ${DEFAULT_TIMEOUT_MS})`);
  console.log(`  --max-redlinks <N>   Max new red links allowed per article (default: ${DEFAULT_MAX_REDLINKS})`);
  console.log("  -h, --help           Show this help message");
}

function parsePositiveIntOption(flag, raw, allowZero = false) {
  if (!raw || !/^\d+$/.test(raw)) {
    console.error(`Error: ${flag} requires an integer value (got "${raw ?? ""}").`);
    process.exit(1);
  }
  const value = Number.parseInt(raw, 10);
  const min = allowZero ? 0 : 1;
  if (!Number.isSafeInteger(value) || value < min) {
    console.error(`Error: ${flag} must be at least ${min} (got "${raw}").`);
    process.exit(1);
  }
  return value;
}

function parseCliArgs(argv) {
  const args = argv.slice(2);
  const files = [];
  let baseRef = null;
  let timeoutMs = DEFAULT_TIMEOUT_MS;
  let maxRedLinks = DEFAULT_MAX_REDLINKS;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "-h" || arg === "--help") {
      printUsage();
      process.exit(0);
    }

    if (arg === "--base") {
      const next = args[i + 1];
      if (!next || next.startsWith("-")) {
        console.error("Error: --base requires a git ref or commit SHA.");
        process.exit(1);
      }
      baseRef = next;
      i += 1;
      continue;
    }

    if (arg.startsWith("--base=")) {
      const val = arg.slice("--base=".length).trim();
      if (!val) {
        console.error("Error: --base requires a git ref or commit SHA.");
        process.exit(1);
      }
      baseRef = val;
      continue;
    }

    if (arg === "--timeout") {
      timeoutMs = parsePositiveIntOption("--timeout", args[i + 1], false);
      i += 1;
      continue;
    }

    if (arg.startsWith("--timeout=")) {
      timeoutMs = parsePositiveIntOption("--timeout", arg.slice("--timeout=".length), false);
      continue;
    }

    if (arg === "--max-redlinks") {
      maxRedLinks = parsePositiveIntOption("--max-redlinks", args[i + 1], true);
      i += 1;
      continue;
    }

    if (arg.startsWith("--max-redlinks=")) {
      maxRedLinks = parsePositiveIntOption("--max-redlinks", arg.slice("--max-redlinks=".length), true);
      continue;
    }

    if (arg.startsWith("-")) {
      console.error(`Error: Unknown option "${arg}".`);
      printUsage();
      process.exit(1);
    }

    files.push(arg);
  }

  return { files, baseRef, timeoutMs, maxRedLinks };
}

function runGit(args, cwd) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

function tryGetRepoRoot() {
  try {
    return runGit(["rev-parse", "--show-toplevel"], process.cwd()).trim();
  } catch {
    return null;
  }
}

function resolveCompareBase(repoRoot, baseRef) {
  if (!repoRoot || !baseRef) return baseRef;
  try {
    const mergeBase = runGit(["merge-base", baseRef, "HEAD"], repoRoot).trim();
    return mergeBase || baseRef;
  } catch {
    // Fallback for unrelated histories, shallow commits, or empty-tree SHA
    return baseRef;
  }
}

function isArticlePath(absPath, articlesRoot) {
  const rel = path.relative(articlesRoot, absPath);
  if (!rel || rel.startsWith("..") || path.isAbsolute(rel)) {
    return false;
  }
  if (!/\.(md|mdx)$/i.test(rel)) {
    return false;
  }
  const segments = rel.split(path.sep);
  return segments.every((segment) => segment && !segment.startsWith("_") && !segment.startsWith("."));
}

function collectUntrackedAndPorcelainPaths(repoRoot) {
  const candidateRelPaths = new Set();
  const statusOut = runGit(["status", "--porcelain", "-uall", "-z"], repoRoot);
  const tokens = statusOut.split("\0");

  for (let i = 0; i < tokens.length; i++) {
    const entry = tokens[i];
    if (!entry) continue;

    const xy = entry.slice(0, 2);
    const filePath = entry.slice(3);

    // In porcelain v1 with -z, renames/copies emit `XY TO\0FROM\0`
    if (xy[0] === "R" || xy[0] === "C" || xy[1] === "R" || xy[1] === "C") {
      i += 1;
    }

    // Skip deleted files
    if (xy[0] === "D" || xy[1] === "D") {
      continue;
    }

    if (filePath) {
      candidateRelPaths.add(filePath);
    }
  }

  return candidateRelPaths;
}

function filterExistingArticlePaths(candidateRelPaths, repoRoot) {
  const articlesRoot = path.join(repoRoot, "content", "articles");
  const resolvedFiles = [];

  for (const relPath of candidateRelPaths) {
    const absPath = path.resolve(repoRoot, relPath);
    if (!isArticlePath(absPath, articlesRoot)) continue;
    if (!fs.existsSync(absPath)) continue;
    try {
      if (fs.statSync(absPath).isFile()) {
        resolvedFiles.push(absPath);
      }
    } catch {
      // Ignore unreadable/vanished paths
    }
  }

  return resolvedFiles.sort();
}

function getChangedArticleFilesFromGit(repoRoot, compareBase = null) {
  if (!repoRoot) {
    throw new Error("Unable to inspect git status/diff: not inside a Git repository.");
  }

  const candidateRelPaths = collectUntrackedAndPorcelainPaths(repoRoot);

  if (compareBase) {
    try {
      const diffOut = runGit(["diff", "--name-only", "-z", "--diff-filter=ACMR", compareBase], repoRoot);
      for (const relPath of diffOut.split("\0")) {
        if (relPath) candidateRelPaths.add(relPath);
      }
    } catch (err) {
      throw new Error(`Unable to diff against git base "${compareBase}": ${err.message}`);
    }
  } else {
    for (const diffArgs of [
      ["diff", "--name-only", "-z", "--diff-filter=ACMR"],
      ["diff", "--cached", "--name-only", "-z", "--diff-filter=ACMR"],
    ]) {
      try {
        const diffOut = runGit(diffArgs, repoRoot);
        for (const relPath of diffOut.split("\0")) {
          if (relPath) candidateRelPaths.add(relPath);
        }
      } catch {
        // Ignore if HEAD is unborn or diff cannot run; git status already captured staged/untracked files
      }
    }
  }

  return filterExistingArticlePaths(candidateRelPaths, repoRoot);
}

function resolveExplicitFiles(rawArgs) {
  const resolved = [];
  const seen = new Set();
  const missingErrors = [];

  for (const rawArg of rawArgs) {
    let candidate = path.resolve(process.cwd(), rawArg);
    if (!fs.existsSync(candidate)) {
      const fallback = path.resolve(ARTICLES_DIR, rawArg);
      if (fs.existsSync(fallback)) {
        candidate = fallback;
      }
    }

    if (!fs.existsSync(candidate)) {
      missingErrors.push(`File not found: ${rawArg}`);
      continue;
    }

    let stats;
    try {
      stats = fs.statSync(candidate);
    } catch (err) {
      missingErrors.push(`Cannot access file "${rawArg}": ${err.message}`);
      continue;
    }

    if (!stats.isFile()) {
      missingErrors.push(`Path is not a file: ${rawArg}`);
      continue;
    }

    if (!seen.has(candidate)) {
      seen.add(candidate);
      resolved.push(candidate);
    }
  }

  return { resolved, missingErrors };
}

function tryReadFileFromGit(repoRoot, gitRef, absPath) {
  if (!repoRoot || !gitRef) return null;
  const relPath = path.relative(repoRoot, absPath).split(path.sep).join("/");
  if (!relPath || relPath.startsWith("..") || path.isAbsolute(relPath)) {
    return null;
  }
  try {
    return runGit(["show", `${gitRef}:${relPath}`], repoRoot);
  } catch {
    return null;
  }
}

function getBaselineRedLinkSlugs(absPath, currentRaw, repoRoot, compareBase, existingSlugs, existingTitles) {
  if (!repoRoot) return new Set();

  let baselineRaw = null;
  if (compareBase) {
    baselineRaw = tryReadFileFromGit(repoRoot, compareBase, absPath);
  } else {
    const headRaw = tryReadFileFromGit(repoRoot, "HEAD", absPath);
    // For modified tracked files, diff red links against HEAD so pre-existing legacy red links
    // do not block unrelated edits. For new files (headRaw === null) or clean files explicitly
    // passed on CLI (headRaw === currentRaw), evaluate all red links in the file standalone.
    if (headRaw !== null && headRaw !== currentRaw) {
      baselineRaw = headRaw;
    }
  }

  if (baselineRaw === null) {
    return new Set();
  }

  try {
    const parsedBase = matter(baselineRaw);
    const baseRedLinks = extractUniqueRedLinks(
      parsedBase.data,
      parsedBase.content,
      existingSlugs,
      existingTitles
    );
    return new Set(baseRedLinks.keys());
  } catch {
    return new Set();
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatErrorCause(err) {
  if (!err) return "Unknown network error";
  const cause = err.cause;
  const code = cause?.code || err.code;
  const detail = cause?.message || err.message || String(err);
  return code && !detail.includes(code) ? `${code}: ${detail}` : detail;
}

function isTimeoutError(err) {
  return err?.name === "TimeoutError" || err?.name === "AbortError" || err?.cause?.code === "UND_ERR_CONNECT_TIMEOUT";
}

function shouldSkipGetFallback(err) {
  if (isTimeoutError(err)) return true;
  const code = err?.cause?.code || err?.code;
  return code === "ENOTFOUND" || code === "ECONNREFUSED" || code === "EAI_AGAIN";
}

function isTransientFailure(result) {
  if (result.ok) return false;
  if (result.status && TRANSIENT_HTTP_STATUSES.has(result.status)) return true;
  return typeof result.message === "string" && result.message.includes("ECONNRESET");
}

async function checkSingleUrlOnce(url, timeoutMs) {
  let headError = null;

  // 1. Try HEAD first for minimal bandwidth
  try {
    const headRes = await fetch(url, {
      method: "HEAD",
      headers: REQUEST_HEADERS,
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
    });
    await headRes.body?.cancel().catch(() => {});

    if (headRes.status >= 200 && headRes.status < 400) {
      return {
        ok: true,
        status: headRes.status,
        method: "HEAD",
        finalUrl: headRes.url,
      };
    }
  } catch (err) {
    headError = err;
    if (shouldSkipGetFallback(err)) {
      return {
        ok: false,
        timedOut: isTimeoutError(err),
        message: isTimeoutError(err)
          ? `timed out after ${timeoutMs}ms`
          : formatErrorCause(err),
      };
    }
  }

  // 2. Fall back to GET (many servers reject HEAD with 403/405/501 or reset socket)
  try {
    const getRes = await fetch(url, {
      method: "GET",
      headers: REQUEST_HEADERS,
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
    });
    await getRes.body?.cancel().catch(() => {});

    if (getRes.status >= 200 && getRes.status < 400) {
      return {
        ok: true,
        status: getRes.status,
        method: "GET",
        finalUrl: getRes.url,
      };
    }

    return {
      ok: false,
      status: getRes.status,
      statusText: getRes.statusText,
      finalUrl: getRes.url,
      message: `HTTP ${getRes.status}${getRes.statusText ? ` ${getRes.statusText}` : ""}`,
    };
  } catch (err) {
    const activeErr = err || headError;
    return {
      ok: false,
      timedOut: isTimeoutError(activeErr),
      message: isTimeoutError(activeErr)
        ? `timed out after ${timeoutMs}ms`
        : formatErrorCause(activeErr),
    };
  }
}

async function checkSingleUrl(url, timeoutMs) {
  const firstResult = await checkSingleUrlOnce(url, timeoutMs);
  if (firstResult.ok || !isTransientFailure(firstResult)) {
    return firstResult;
  }
  await sleep(RETRY_DELAY_MS);
  return checkSingleUrlOnce(url, timeoutMs);
}

async function checkUrlsWithConcurrency(urls, timeoutMs, concurrency = MAX_CONCURRENCY) {
  const uniqueUrls = Array.from(new Set(urls));
  const results = new Map();
  let nextIndex = 0;

  async function worker() {
    while (nextIndex < uniqueUrls.length) {
      const idx = nextIndex++;
      const url = uniqueUrls[idx];
      results.set(url, await checkSingleUrl(url, timeoutMs));
    }
  }

  const workerCount = Math.min(concurrency, uniqueUrls.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}

function inspectArticleStructure(absPath, options) {
  const { articleIndex, repoRoot, compareBase, maxRedLinks } = options;
  const displayPath = path.relative(process.cwd(), absPath) || absPath;
  const errors = [];
  const urlEntries = [];

  let raw;
  let parsed;
  try {
    raw = fs.readFileSync(absPath, "utf8");
    parsed = matter(raw);
  } catch (err) {
    errors.push(`Failed to parse frontmatter/markdown: ${err.message}`);
    return {
      displayPath,
      errors,
      urlEntries,
      referenceCount: 0,
      inlineCitationCount: 0,
      newRedLinkCount: 0,
    };
  }

  const { data, content } = parsed;
  const hasReferencesField = Object.prototype.hasOwnProperty.call(data, "references");
  const rawRefs = Array.isArray(data.references) ? data.references : [];

  if (!hasReferencesField) {
    errors.push('Missing required frontmatter "references" list.');
  } else if (!Array.isArray(data.references)) {
    errors.push('Frontmatter "references" must be an array.');
  } else if (rawRefs.length === 0) {
    errors.push("Article has 0 references. Every article must cite verifiable sources.");
  }

  // 1. Validate full frontmatter source metadata (title, url, publisher, date) for each reference
  const validIndices = new Set();
  let validRefCount = 0;

  for (let i = 0; i < rawRefs.length; i++) {
    const num = i + 1;
    const entry = rawRefs[i];

    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      errors.push(`Reference [${num}] must be an object with title, url, publisher, and date fields.`);
      continue;
    }

    const title = typeof entry.title === "string" ? entry.title.trim() : "";
    if (!title) {
      errors.push(`Reference [${num}] is missing required frontmatter field "title".`);
    } else {
      validRefCount += 1;
      validIndices.add(num);
    }

    const publisher = typeof entry.publisher === "string" ? entry.publisher.trim() : "";
    if (!publisher) {
      errors.push(`Reference [${num}] is missing required frontmatter field "publisher".`);
    }

    if (!isValidReferenceDate(entry.date)) {
      errors.push(
        `Reference [${num}] is missing a valid frontmatter "date" (expected YYYY-MM-DD or date with 4-digit year).`
      );
    }

    if (entry.index !== undefined || entry.number !== undefined) {
      const declaredIndex = Number(entry.index ?? entry.number);
      if (declaredIndex !== num) {
        errors.push(`Reference [${num}] declares index/number ${declaredIndex}, expected ${num}.`);
      }
    }

    if (entry.url === undefined || entry.url === null || entry.url === "") {
      errors.push(`Reference [${num}] is missing required frontmatter field "url".`);
    } else if (typeof entry.url !== "string") {
      errors.push(`Reference [${num}] has a non-string URL (${JSON.stringify(entry.url)}).`);
    } else {
      const trimmedUrl = entry.url.trim();
      if (!trimmedUrl) {
        errors.push(`Reference [${num}] is missing required frontmatter field "url".`);
      } else {
        let parsedUrl = null;
        try {
          parsedUrl = new URL(trimmedUrl);
        } catch {
          errors.push(`Reference [${num}] has a malformed URL: "${trimmedUrl}".`);
        }

        if (parsedUrl) {
          if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
            errors.push(
              `Reference [${num}] has an unsupported URL protocol "${parsedUrl.protocol}": ${trimmedUrl}`
            );
          } else {
            urlEntries.push({ num, title: title || "Untitled", url: trimmedUrl });
          }
        }
      }
    }
  }

  if (Array.isArray(data.references) && validRefCount !== rawRefs.length) {
    errors.push(
      `Frontmatter source count mismatch: ${rawRefs.length} entries listed in "references", but only ${validRefCount} have a valid title.`
    );
  }

  // 2. Extract inline citations [n] and check bidirectional numbering match
  const inlineCitations = extractInlineCitations(content);
  const citedSet = new Set(inlineCitations);

  const sortedCited = Array.from(citedSet).sort((a, b) => a - b);
  for (const num of sortedCited) {
    if (num < 1 || num > rawRefs.length) {
      errors.push(
        `Inline citation [${num}] has no matching reference entry (valid range: 1..${rawRefs.length}).`
      );
    } else if (!validIndices.has(num)) {
      errors.push(`Inline citation [${num}] points to a malformed reference entry.`);
    }
  }

  for (let i = 1; i <= rawRefs.length; i++) {
    if (!citedSet.has(i)) {
      const refTitle =
        rawRefs[i - 1] && typeof rawRefs[i - 1].title === "string" && rawRefs[i - 1].title.trim()
          ? rawRefs[i - 1].title.trim()
          : "Untitled";
      errors.push(`Reference [${i}] ("${refTitle}") is never cited inline.`);
    }
  }

  const firstH2Index = content.search(/^##\s+/m);
  if (firstH2Index >= 0) {
    const bodyCitations = extractInlineCitations(content.slice(firstH2Index));
    if (bodyCitations.length === 0) {
      errors.push("Article body sections contain no inline citations.");
    }
  }

  // Check explicit frontmatter source count fields when declared (e.g. sourceCount: 10)
  const countFieldsToCheck = [...EXPLICIT_COUNT_FIELDS];
  if (Object.prototype.hasOwnProperty.call(data, "sources") && !Array.isArray(data.sources)) {
    countFieldsToCheck.push("sources");
  }

  for (const field of countFieldsToCheck) {
    if (!Object.prototype.hasOwnProperty.call(data, field) || data[field] === undefined) {
      continue;
    }

    const rawValue = data[field];
    let parsedCount = null;
    if (typeof rawValue === "number" && Number.isInteger(rawValue) && rawValue >= 0) {
      parsedCount = rawValue;
    } else if (typeof rawValue === "string" && /^\d+$/.test(rawValue.trim())) {
      parsedCount = Number.parseInt(rawValue.trim(), 10);
    }

    if (parsedCount === null) {
      errors.push(
        `Frontmatter "${field}" must be a non-negative integer (got ${JSON.stringify(rawValue)}).`
      );
      continue;
    }

    if (parsedCount !== rawRefs.length) {
      errors.push(
        `Frontmatter "${field}" (${parsedCount}) does not match reference list length (${rawRefs.length}).`
      );
    } else if (parsedCount !== citedSet.size) {
      errors.push(
        `Frontmatter "${field}" (${parsedCount}) does not match unique inline citation count (${citedSet.size}).`
      );
    }
  }

  // 3. Enforce max new red links per article (default: 3)
  const fileExistingSlugs = new Set(articleIndex.existingSlugs);
  const fileExistingTitles = new Set(articleIndex.existingTitles);
  const selfIdentity = deriveArticleIdentity(path.basename(absPath), data);
  if (selfIdentity.slug) fileExistingSlugs.add(selfIdentity.slug);
  const selfTitleSlug = slugify(selfIdentity.title);
  if (selfTitleSlug) fileExistingSlugs.add(selfTitleSlug);
  if (selfIdentity.title) fileExistingTitles.add(selfIdentity.title.toLowerCase());

  const currentRedLinks = extractUniqueRedLinks(data, content, fileExistingSlugs, fileExistingTitles);
  const baselineRedLinkSlugs = getBaselineRedLinkSlugs(
    absPath,
    raw,
    repoRoot,
    compareBase,
    fileExistingSlugs,
    fileExistingTitles
  );

  const newRedLinks = Array.from(currentRedLinks.entries()).filter(
    ([targetSlug]) => !baselineRedLinkSlugs.has(targetSlug)
  );

  if (newRedLinks.length > maxRedLinks) {
    const formattedList = newRedLinks.map(([slug, title]) => `${title} (${slug})`).join(", ");
    errors.push(
      `Too many new red links: found ${newRedLinks.length} (max ${maxRedLinks} allowed): ${formattedList}.`
    );
  }

  return {
    displayPath,
    errors,
    urlEntries,
    referenceCount: rawRefs.length,
    inlineCitationCount: inlineCitations.length,
    newRedLinkCount: newRedLinks.length,
  };
}

async function main() {
  const { files: cliFiles, baseRef, timeoutMs, maxRedLinks } = parseCliArgs(process.argv);
  const repoRoot = tryGetRepoRoot();
  const compareBase = resolveCompareBase(repoRoot, baseRef);

  let targetFiles = [];
  let fatalErrors = [];

  if (cliFiles.length > 0) {
    const { resolved, missingErrors } = resolveExplicitFiles(cliFiles);
    targetFiles = resolved;
    fatalErrors = missingErrors;
  } else {
    try {
      targetFiles = getChangedArticleFilesFromGit(repoRoot, compareBase);
    } catch (err) {
      console.error(`✗ ERROR: ${err.message}`);
      process.exit(1);
    }

    if (targetFiles.length === 0) {
      const scope = baseRef ? `relative to "${baseRef}"` : "in git status/diff";
      console.log(`No added or modified article files found ${scope}. Nothing to check.`);
      process.exit(0);
    }
  }

  for (const err of fatalErrors) {
    console.error(`✗ ERROR: ${err}`);
  }

  const articleIndex = loadArticleIndex(ARTICLES_DIR);
  const fileReports = targetFiles.map((absPath) =>
    inspectArticleStructure(absPath, {
      articleIndex,
      repoRoot,
      compareBase,
      maxRedLinks,
    })
  );

  // 4. Gather all valid external citation URLs across target files and verify live HTTP 2xx/3xx
  const allUrls = fileReports.flatMap((report) => report.urlEntries.map((entry) => entry.url));
  const urlResults = await checkUrlsWithConcurrency(allUrls, timeoutMs);

  let totalErrors = fatalErrors.length;
  let failedFiles = fatalErrors.length;
  let passedFiles = 0;

  for (const report of fileReports) {
    let urlsPassed = 0;

    for (const entry of report.urlEntries) {
      const result = urlResults.get(entry.url);
      if (result?.ok) {
        urlsPassed += 1;
      } else {
        const redirectNote =
          result?.finalUrl && result.finalUrl !== entry.url
            ? ` (redirected to ${result.finalUrl})`
            : "";
        report.errors.push(
          `Reference [${entry.num}] URL failed (${result?.message || "unknown error"}): ${entry.url}${redirectNote}`
        );
      }
    }

    if (report.errors.length === 0) {
      passedFiles += 1;
      console.log(
        `✓ ${report.displayPath} — ${report.referenceCount} sources, ${report.inlineCitationCount} inline citations, ${report.newRedLinkCount}/${maxRedLinks} new red links, ${urlsPassed}/${report.urlEntries.length} URLs OK`
      );
    } else {
      failedFiles += 1;
      console.error(`✗ ${report.displayPath}`);
      for (const err of report.errors) {
        console.error(`  ✗ ERROR: ${err}`);
        totalErrors += 1;
      }
    }
  }

  const totalChecked = fileReports.length + fatalErrors.length;
  console.log(
    `\nChecked ${totalChecked} file${totalChecked === 1 ? "" : "s"}: ${passedFiles} passed, ${failedFiles} failed (${totalErrors} error${totalErrors === 1 ? "" : "s"}).`
  );

  if (totalErrors > 0) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`✗ Unexpected error: ${err?.message || err}`);
  process.exit(1);
});
