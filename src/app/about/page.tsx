import type { Metadata } from "next";
import { CheckCircle2, FilePenLine, Sparkles } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getEncyclopediaStats } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_CONFIG.title}: a solo-authored, read-only, proudly AI-accelerated encyclopedia focused on clarity, verifiability, and editorial freedom without bureaucracy.`,
};

export default function AboutPage() {
  const stats = getEncyclopediaStats();

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-[74ch]">
        <header>
          <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
            About {SITE_CONFIG.title}
          </h1>
          <p className="mt-2 text-xs text-[var(--ink-secondary)]">
            From {SITE_CONFIG.title}, the solo AI-accelerated encyclopedia
          </p>
        </header>

        <div className="article-prose mt-5">
          <p>
            <strong>{SITE_CONFIG.title}</strong> is a solo-authored, read-only, proudly
            AI-accelerated online encyclopedia maintained by <code>@{SITE_CONFIG.author}</code>. It
            combines Wikipedia&apos;s timeless readability, inline citations, and hyperlink
            structure with the speed and editorial freedom of a single publisher.
          </p>

          <h2>No bureaucracy, no notability gatekeeping</h2>
          <p>
            Traditional collaborative wikis rely on deletion committees, notability debates, and
            sprawling talk pages to manage anonymous edits at scale. {SITE_CONFIG.title} has none of
            that overhead. The solo editor alone decides what is notable or interesting enough to
            include—from major scientific concepts and historical milestones to niche games,
            software, and personal curiosities.
          </p>

          <h2>Proudly AI-accelerated and openly labeled</h2>
          <p>
            AI accelerates research synthesis, outlining, and drafting; human review owns accuracy,
            sourcing, and publication. Every article explicitly displays its verification status
            beneath the headline:
          </p>

          <div className="not-prose my-4 space-y-2 border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-4 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
              <span className="status-badge shrink-0" data-tone="verified">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Drafted · Human-Verified
              </span>
              <span className="text-xs text-[var(--ink-secondary)]">
                Drafted with AI assistance and fact-checked against cited sources by the editor.
              </span>
            </div>
            <div className="flex flex-col gap-1 border-t border-[var(--border)] pt-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="status-badge shrink-0" data-tone="reviewed">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Drafted · Editor-Reviewed
              </span>
              <span className="text-xs text-[var(--ink-secondary)]">
                Structured and reviewed for clarity and source coverage; refined as new sources
                emerge.
              </span>
            </div>
            <div className="flex flex-col gap-1 border-t border-[var(--border)] pt-2 sm:flex-row sm:items-center sm:gap-3">
              <span className="status-badge shrink-0" data-tone="draft">
                <FilePenLine className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Synthesized · Living Draft
              </span>
              <span className="text-xs text-[var(--ink-secondary)]">
                Early reference entry published while deeper verification is underway.
              </span>
            </div>
          </div>

          <h2>Editorial rules and organization</h2>
          <p>
            While any subject may be included at the editor&apos;s discretion, every article follows
            clear Wikipedia-inspired writing and sourcing rules—inline citations for body claims,
            clean citation-free leads when backed by the body, restrained internal{" "}
            <code>[[Wikilink]]</code> cross-references, neutral tone, and an eight-domain category
            taxonomy. See <Link href="/guidelines">Editorial Guidelines</Link> for the full style
            manual.
          </p>

          <h2>Publishing and reader corrections</h2>
          <p>
            All articles are plain Markdown files committed under <code>/content/articles/</code>{" "}
            and deployed statically via Git and Vercel. Readers cannot edit pages directly, but
            every article includes a <strong>Report an Error / Suggest a Fix</strong> button to flag
            errors or missing citations straight to the editor.
          </p>
        </div>

        <footer className="mt-8 border-t border-[var(--border)] pt-4 text-xs text-[var(--ink-muted)]">
          {stats.articleCount} {stats.articleCount === 1 ? "article" : "articles"} ·{" "}
          {stats.categoryCount} categories · {stats.totalSources} cited sources
          {stats.latestUpdate ? ` · Last updated ${formatDate(stats.latestUpdate)}` : ""} ·{" "}
          <Link href="/guidelines" className="text-[var(--link)] hover:underline">
            Editorial Guidelines
          </Link>{" "}
          ·{" "}
          <Link href="/categories" className="text-[var(--link)] hover:underline">
            Browse Categories
          </Link>
        </footer>
      </div>
    </main>
  );
}
