#!/usr/bin/env node
/**
 * Citation integrity and external URL checker for OpenSynth articles.
 *
 * Usage:
 *   npm run check:citations                                # checks added/modified articles in git status/diff
 *   npm run check:citations -- content/articles/foo.md ... # checks specific files
 *   npm run check:citations -- --timeout 15000 <files...>  # custom HTTP timeout in ms
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const DEFAULT_TIMEOUT_MS = 10_000;
const MAX_CONCURRENCY = 6;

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
  console.log("reported by `git status` / `git diff`.");
  console.log("");
  console.log("Options:");
  console.log(`  --timeout <ms>   HTTP request timeout per URL (default: ${DEFAULT_TIMEOUT_MS})`);
  console.log("  -h, --help       Show this help message");
}

function parseCliArgs(argv) {
  const args = argv.slice(2);
  const files = [];
  let timeoutMs = DEFAULT_TIMEOUT_MS;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === "-h" || arg === "--help") {
      printUsage();
      process.exit(0);
    }

    if (arg === "--timeout") {
      const next = args[i + 1];
      if (!next || !/^\d+$/.test(next) || Number.parseInt(next, 10) < 1) {
        console.error(`Error: --timeout requires a positive integer in milliseconds (got "${next ?? ""}").`);
        process.exit(1);
      }
      timeoutMs = Number.parseInt(next, 10);
      i += 1;
      continue;
    }

    if (arg.startsWith("--timeout=")) {
      const val = arg.slice("--timeout=".length);
      if (!/^\d+$/.test(val) || Number.parseInt(val, 10) < 1) {
        console.error(`Error: --timeout requires a positive integer in milliseconds (got "${val}").`);
        process.exit(1);
      }
      timeoutMs = Number.parseInt(val, 10);
      continue;
    }

    if (arg.startsWith("-")) {
      console.error(`Error: Unknown option "${arg}".`);
      printUsage();
      process.exit(1);
    }

    files.push(arg);
  }

  return { files, timeoutMs };
}

function runGit(args, cwd) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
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

function getChangedArticleFilesFromGit() {
  let repoRoot;
  try {
    repoRoot = runGit(["rev-parse", "--show-toplevel"], process.cwd()).trim();
  } catch (err) {
    throw new Error(`Unable to inspect git status/diff: ${err.message}`);
  }

  const articlesRoot = path.join(repoRoot, "content", "articles");
  const candidateRelPaths = new Set();

  // 1. Parse `git status --porcelain -uall -z` (covers untracked, staged, unstaged, renames, copies)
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

  // 2. Also include `git diff` (unstaged) and `git diff --cached` (staged) for Added/Copied/Modified/Renamed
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

function stripNonCitationSyntax(markdown) {
  return (
    markdown
      // Remove fenced code blocks (``` or ~~~)
      .replace(/^[ \t]{0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]{0,3}\1[ \t]*$/gm, "")
      // Remove HTML comments
      .replace(/<!--[\s\S]*?-->/g, "")
      // Remove inline code spans (supporting multi-backtick spans)
      .replace(/(`+)([\s\S]*?)\1/g, "")
      // Remove line-start markdown reference-style link definitions: [1]: https://...
      .replace(/^[ \t]{0,3}\[\d+\]:[ \t]*\S+.*$/gm, "")
  );
}

function extractInlineCitations(markdown) {
  const cleaned = stripNonCitationSyntax(markdown);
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

async function checkSingleUrl(url, timeoutMs) {
  let headError = null;

  // 1. Try HEAD first for minimal bandwidth
  try {
    const headRes = await fetch(url, {
      method: "HEAD",
      headers: REQUEST_HEADERS,
      redirect: "follow",
      signal: AbortSignal.timeout(timeoutMs),
    });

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

function inspectArticleStructure(absPath) {
  const displayPath = path.relative(process.cwd(), absPath) || absPath;
  const errors = [];
  const urlEntries = [];

  let parsed;
  try {
    const raw = fs.readFileSync(absPath, "utf8");
    parsed = matter(raw);
  } catch (err) {
    errors.push(`Failed to parse frontmatter/markdown: ${err.message}`);
    return {
      displayPath,
      errors,
      urlEntries,
      referenceCount: 0,
      inlineCitationCount: 0,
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

  // Validate each reference entry and mirror src/lib/articles.ts valid-source counting
  const validIndices = new Set();
  let validRefCount = 0;

  for (let i = 0; i < rawRefs.length; i++) {
    const num = i + 1;
    const entry = rawRefs[i];

    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      errors.push(`Reference [${num}] must be an object with title and url fields.`);
      continue;
    }

    const title = typeof entry.title === "string" ? entry.title.trim() : "";
    if (!title) {
      errors.push(`Reference [${num}] is missing a non-empty "title" (would be skipped in computed sourceCount).`);
    } else {
      validRefCount += 1;
      validIndices.add(num);
    }

    if (entry.index !== undefined || entry.number !== undefined) {
      const declaredIndex = Number(entry.index ?? entry.number);
      if (declaredIndex !== num) {
        errors.push(`Reference [${num}] declares index/number ${declaredIndex}, expected ${num}.`);
      }
    }

    if (entry.url !== undefined && entry.url !== null && entry.url !== "") {
      if (typeof entry.url !== "string") {
        errors.push(`Reference [${num}] has a non-string URL (${JSON.stringify(entry.url)}).`);
      } else {
        const trimmedUrl = entry.url.trim();
        if (trimmedUrl) {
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
  }

  if (Array.isArray(data.references) && validRefCount !== rawRefs.length) {
    errors.push(
      `Frontmatter source count mismatch: ${rawRefs.length} entries listed in "references", but only ${validRefCount} valid entries.`
    );
  }

  // Extract inline citations [n] and check bidirectional mapping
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

  return {
    displayPath,
    errors,
    urlEntries,
    referenceCount: rawRefs.length,
    inlineCitationCount: inlineCitations.length,
  };
}

async function main() {
  const { files: cliFiles, timeoutMs } = parseCliArgs(process.argv);

  let targetFiles = [];
  let fatalErrors = [];

  if (cliFiles.length > 0) {
    const { resolved, missingErrors } = resolveExplicitFiles(cliFiles);
    targetFiles = resolved;
    fatalErrors = missingErrors;
  } else {
    try {
      targetFiles = getChangedArticleFilesFromGit();
    } catch (err) {
      console.error(`✗ ERROR: ${err.message}`);
      process.exit(1);
    }

    if (targetFiles.length === 0) {
      console.log("No added or modified article files found in git status/diff. Nothing to check.");
      process.exit(0);
    }
  }

  for (const err of fatalErrors) {
    console.error(`✗ ERROR: ${err}`);
  }

  const fileReports = targetFiles.map((absPath) => inspectArticleStructure(absPath));

  // Gather all valid external citation URLs across target files and check them concurrently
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
        `✓ ${report.displayPath} — ${report.referenceCount} sources, ${report.inlineCitationCount} inline citations, ${urlsPassed}/${report.urlEntries.length} URLs OK`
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
