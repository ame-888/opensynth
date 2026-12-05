import { ArrowRight, BookMarked, FileText, FolderOpen, GitCommitHorizontal } from "lucide-react";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { HeroSearch } from "@/components/HeroSearch";
import { SITE_CONFIG } from "@/config/site";
import {
  getAllArticles,
  getAllCategories,
  getEncyclopediaStats,
  getSearchIndex,
} from "@/lib/articles";
import { formatDate } from "@/lib/format";

export default function HomePage() {
  const articles = getAllArticles();
  const categories = getAllCategories();
  const stats = getEncyclopediaStats();
  const searchItems = getSearchIndex();

  const featuredArticles = articles.filter((a) => a.featured);
  const displayArticles = featuredArticles.length > 0 ? articles : articles;

  return (
    <main>
      {/* Editorial Hero & Live Search */}
      <section className="border-b border-[var(--border)] bg-[var(--bg-subtle)]/40">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="font-mono-meta text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Solo-Authored · Read-Only · Git-Published
          </p>

          <h1 className="font-editorial mt-3 text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {SITE_CONFIG.title}
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {SITE_CONFIG.tagline}
          </p>

          {/* Prominent Live Search */}
          <div className="mt-8">
            <HeroSearch items={searchItems} />
          </div>

          {/* Stats Strip */}
          <div
            id="encyclopedia-stats"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono-meta text-xs text-[var(--ink-muted)]"
          >
            <span className="inline-flex items-center gap-1.5 text-[var(--ink-secondary)]">
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <strong className="font-semibold text-[var(--ink)]">{stats.articleCount}</strong>{" "}
              {stats.articleCount === 1 ? "article" : "articles"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FolderOpen className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <strong className="font-semibold text-[var(--ink)]">{stats.categoryCount}</strong>{" "}
              {stats.categoryCount === 1 ? "category" : "categories"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BookMarked className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <strong className="font-semibold text-[var(--ink)]">{stats.totalSources}</strong>{" "}
              cited sources
            </span>
            {stats.latestUpdate && (
              <span className="inline-flex items-center gap-1.5">
                <GitCommitHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                Latest update {formatDate(stats.latestUpdate)}
              </span>
            )}
          </div>

          {/* Category Pills */}
          <div
            aria-label="Browse by category"
            className="mt-8 flex flex-wrap items-center justify-center gap-2"
          >
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
              >
                <span>{category.name}</span>
                <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
                  {category.count}
                </span>
              </Link>
            ))}
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 rounded-full border border-transparent px-3.5 py-1.5 text-xs font-medium text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
            >
              <span>All categories &amp; A–Z</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured & Recently Updated Articles */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Featured &amp; Recently Updated
            </p>
            <h2 className="font-editorial mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
              Latest Encyclopedia Entries
            </h2>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            <span>Browse full directory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Editorial Method Strip */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_2fr] lg:items-center">
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Editorial Standard
              </p>
              <h2 className="font-editorial mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
                Transparently AI-accelerated. Permanently readable.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                Every entry on {SITE_CONFIG.title} lives as a version-controlled Markdown file. No
                anonymous vandalism, no editorial committees—just rapid synthesis anchored to
                primary citations.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
              >
                <span>Read the full manifesto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-4">
                <div className="font-mono-meta text-xs font-medium text-[var(--accent)]">01</div>
                <h3 className="font-editorial mt-1.5 text-lg font-semibold text-[var(--ink)]">
                  Explicit Provenance
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Every article displays its AI-assisted and human verification status right beneath
                  the headline.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-4">
                <div className="font-mono-meta text-xs font-medium text-[var(--accent)]">02</div>
                <h3 className="font-editorial mt-1.5 text-lg font-semibold text-[var(--ink)]">
                  Inline Citations
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Claims tie directly to numbered external references with titles, publication
                  dates, and hover previews.
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/55 p-4">
                <div className="font-mono-meta text-xs font-medium text-[var(--accent)]">03</div>
                <h3 className="font-editorial mt-1.5 text-lg font-semibold text-[var(--ink)]">
                  Git-Only Publishing
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  Zero database overhead. Adding a single Markdown file expands the encyclopedia and
                  deploys statically in seconds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
