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

export default function HomePage() {
  const articles = getAllArticles();
  const categories = getAllCategories({ includeEmpty: true });
  const stats = getEncyclopediaStats();
  const searchItems = getSearchIndex();

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      {/* Clean Encyclopedia Masthead & Search */}
      <section className="mx-auto max-w-2xl py-12 text-center sm:py-16">
        <h1 className="font-editorial text-4xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-5xl">
          {SITE_CONFIG.title}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          {SITE_CONFIG.tagline}
        </p>

        <div className="mt-7">
          <HeroSearch items={searchItems} />
        </div>

        <p
          id="encyclopedia-stats"
          className="mt-5 font-mono-meta text-xs text-[var(--ink-muted)]"
        >
          <strong className="font-semibold text-[var(--ink)]">{stats.articleCount}</strong>{" "}
          {stats.articleCount === 1 ? "article" : "articles"} ·{" "}
          <strong className="font-semibold text-[var(--ink)]">{stats.categoryCount}</strong>{" "}
          categories ·{" "}
          <strong className="font-semibold text-[var(--ink)]">{stats.totalSources}</strong> cited
          sources
        </p>
      </section>

      {/* Organized Category Navigation */}
      <section
        aria-labelledby="categories-heading"
        className="border-t border-[var(--border)] py-8"
      >
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2
            id="categories-heading"
            className="font-mono-meta text-xs font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]"
          >
            Categories
          </h2>
          <Link
            href="/categories"
            className="text-xs font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            Full taxonomy &amp; A–Z →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs transition-colors ${
                category.count > 0
                  ? "border-[var(--border-strong)] bg-[var(--bg-elevated)] font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  : "border-[var(--border)] bg-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink-secondary)]"
              }`}
            >
              <span>{category.name}</span>
              <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
                {category.count}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured & Recently Updated Articles */}
      <section
        aria-labelledby="recent-articles-heading"
        className="border-t border-[var(--border)] py-10"
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="recent-articles-heading"
            className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink)]"
          >
            Featured &amp; Recently Updated
          </h2>
          <Link
            href="/categories"
            className="text-sm text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            Browse all →
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Understated Editorial Standards Note */}
      <section className="border-t border-[var(--border)] py-8">
        <div className="flex flex-col gap-3 text-sm text-[var(--ink-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Every article follows Wikipedia-inspired rules for neutrality, verifiable inline
            citations, clean citation-free leads, and restrained linking.
          </p>
          <div className="flex shrink-0 items-center gap-4 text-sm font-medium">
            <Link
              href="/guidelines"
              className="text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              Editorial Guidelines →
            </Link>
            <Link
              href="/about"
              className="text-[var(--ink-secondary)] hover:text-[var(--ink)] transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
