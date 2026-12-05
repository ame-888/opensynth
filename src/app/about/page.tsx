import type { Metadata } from "next";
import { CheckCircle2, FilePenLine, Sparkles } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { getEncyclopediaStats } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_CONFIG.title}: a solo-authored, read-only, proudly AI-accelerated encyclopedia focused on clarity, verifiability, and speed without bureaucracy.`,
};

export default function AboutPage() {
  const stats = getEncyclopediaStats();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="border-b border-[var(--border)] pb-6">
        <h1 className="font-editorial text-3xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-4xl">
          About {SITE_CONFIG.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          A solo-authored, read-only, proudly AI-accelerated encyclopedia focused on clarity,
          verifiability, and speed—without bureaucracy.
        </p>
      </header>

      <div className="article-prose mt-7">
        <h2>Why a solo encyclopedia?</h2>
        <p>
          Open wikis proved how valuable free reference knowledge can be, yet scale brings friction:
          notability disputes, fragmented tone, and endless governance threads.{" "}
          <strong>{SITE_CONFIG.title}</strong> is intentionally edited and published by one person (
          <code>@{SITE_CONFIG.author}</code>) as a static, read-only site.
        </p>
        <p>
          With no user accounts, no public wiki editing, and no database, every article loads
          instantly and adheres to a single coherent standard.
        </p>

        <h2>Proudly AI-accelerated, transparently labeled</h2>
        <p>
          AI helps structure topics, draft crisp prose, and organize references rapidly; human
          editorial review verifies facts, checks primary sources, and approves publication. Every
          entry displays its verification label directly beneath its headline:
        </p>

        <div className="not-prose my-5 space-y-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-sm">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
            <span className="status-badge shrink-0" data-tone="verified">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              AI-Drafted · Human-Verified
            </span>
            <span className="text-xs text-[var(--ink-secondary)]">
              Drafted with AI assistance and fact-checked against cited sources by the editor.
            </span>
          </div>
          <div className="flex flex-col gap-1 border-t border-[var(--border)] pt-2.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="status-badge shrink-0" data-tone="reviewed">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              AI-Drafted · Editor-Reviewed
            </span>
            <span className="text-xs text-[var(--ink-secondary)]">
              Structured and reviewed for clarity and source coverage; refined as new sources emerge.
            </span>
          </div>
          <div className="flex flex-col gap-1 border-t border-[var(--border)] pt-2.5 sm:flex-row sm:items-center sm:gap-3">
            <span className="status-badge shrink-0" data-tone="draft">
              <FilePenLine className="h-3.5 w-3.5" aria-hidden="true" />
              AI-Synthesized · Living Draft
            </span>
            <span className="text-xs text-[var(--ink-secondary)]">
              Early reference entry published while deeper verification is underway.
            </span>
          </div>
        </div>

        <h2>Editorial standards and organization</h2>
        <p>
          All articles follow a documented, Wikipedia-inspired style manual—covering inline
          reference discipline, citation-free leads when fully backed by the body, restrained
          hyperlinking, neutral tone, and our eight-domain category taxonomy. Read the complete
          rules on the <Link href="/guidelines">Editorial Guidelines</Link> page.
        </p>

        <h2>Publishing and reader corrections</h2>
        <p>
          Every article lives as a plain Markdown file in <code>/content/articles/</code> and
          deploys automatically to Vercel via Git. If you spot a factual inaccuracy, uncited claim,
          or broken source, click <strong>Report an Error / Suggest a Fix</strong> at the bottom of
          any article to send a pre-filled report straight to the editor.
        </p>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-muted)]">
        <span className="font-mono-meta">
          {stats.articleCount} {stats.articleCount === 1 ? "article" : "articles"} ·{" "}
          {stats.categoryCount} domains · {stats.totalSources} sources
          {stats.latestUpdate ? ` · Updated ${formatDate(stats.latestUpdate)}` : ""}
        </span>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/guidelines" className="text-[var(--accent)] hover:underline">
            Editorial Guidelines
          </Link>
          <Link href="/categories" className="text-[var(--accent)] hover:underline">
            Browse Categories
          </Link>
        </div>
      </footer>
    </main>
  );
}
