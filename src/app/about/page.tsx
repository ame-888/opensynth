import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ExternalLink, FilePenLine, GitBranch, Sparkles } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getEncyclopediaStats } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "About & Manifesto",
  description: `Why ${SITE_CONFIG.title} exists: a solo-authored, read-only, proudly AI-accelerated encyclopedia focused on clarity, verifiability, and speed without bureaucracy.`,
};

export default function AboutPage() {
  const stats = getEncyclopediaStats();

  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-[var(--border)] pb-8">
        <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
          Editorial Manifesto
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-4xl lg:text-[2.75rem]">
          About {SITE_CONFIG.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
          A one-person, read-only, proudly AI-accelerated encyclopedia built for clarity,
          verifiability, and speed—without editorial bureaucracy.
        </p>
      </header>

      {/* Manifesto Prose */}
      <div className="article-prose mt-8">
        <h2>Why build a solo encyclopedia?</h2>
        <p>
          Large collaborative wikis changed how humanity shares knowledge, yet scale inevitably
          introduces friction: deletion debates, notability turf wars, sprawling talk pages, and
          articles stitched together in a dozen conflicting voices.{" "}
          <strong>{SITE_CONFIG.title}</strong> takes the opposite path. It is curated and published
          by a single editor (<code>@{SITE_CONFIG.author}</code>) as a static, read-only reference.
        </p>
        <p>
          Because there are no public user accounts, no comment threads, and no runtime database,
          every ounce of effort goes into making each entry concise, cleanly structured, well-cited,
          and instant to load.
        </p>

        <h2>Proudly AI-accelerated, openly labeled</h2>
        <p>
          Rather than hiding AI assistance behind boilerplate disclaimers—or pretending every word
          was hand-carved on parchment—{SITE_CONFIG.title} treats AI synthesis as a first-class
          editorial superpower paired with explicit provenance. AI excels at drafting clear
          structures, organizing historical timelines, and summarizing primary literature rapidly;
          human judgment owns verification, editorial taste, and final publication.
        </p>
        <p>
          Every article displays a prominent metadata bar directly beneath its title showing its
          verification status, last-updated date, category, and exact source count.
        </p>

        {/* Status Legend Card */}
        <div className="not-prose my-6 space-y-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
          <div className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Verification Status Labels
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-3.5">
              <span className="status-badge" data-tone="verified">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Drafted · Human-Verified
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Drafted with AI assistance and fact-checked line-by-line against primary or
                authoritative sources by the editor.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-3.5">
              <span className="status-badge" data-tone="reviewed">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Drafted · Editor-Reviewed
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Structured and reviewed for clarity and source linkage, with ongoing refinements as
                new sources emerge.
              </p>
            </div>
            <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-3.5">
              <span className="status-badge" data-tone="draft">
                <FilePenLine className="h-3.5 w-3.5" aria-hidden="true" />
                AI-Synthesized · Living Draft
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                Early reference stub published for rapid coverage while deeper human verification is
                in progress.
              </p>
            </div>
          </div>
        </div>

        <h2>How articles are published and corrected</h2>
        <p>
          Every entry is stored as a standalone Markdown file under{" "}
          <code>/content/articles/</code> in Git. Adding or revising an article is simply a commit
          pushed to GitHub, which automatically builds and deploys a fresh static snapshot on
          Vercel.
        </p>
        <p>
          Read-only does not mean closed to correction. If you notice an outdated figure, broken
          citation, or factual slip on any page, click{" "}
          <strong>&ldquo;Report an Error / Suggest a Fix&rdquo;</strong> at the bottom of the
          article. It opens a pre-filled report capturing the article title and URL so the editor
          can verify and ship a fix in minutes.
        </p>
      </div>

      {/* Live Colophon Box */}
      <section className="mt-10 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-sm)]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-wider text-[var(--accent)]">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Current Snapshot</span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              <strong className="font-semibold text-[var(--ink)]">{stats.articleCount}</strong>{" "}
              {stats.articleCount === 1 ? "article" : "articles"} across{" "}
              <strong className="font-semibold text-[var(--ink)]">{stats.categoryCount}</strong>{" "}
              {stats.categoryCount === 1 ? "category" : "categories"}, backed by{" "}
              <strong className="font-semibold text-[var(--ink)]">{stats.totalSources}</strong>{" "}
              numbered references
              {stats.latestUpdate ? ` (last updated ${formatDate(stats.latestUpdate)})` : ""}.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/categories"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[#faf9f6] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>Browse Articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>View Repository</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
