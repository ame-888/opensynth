import Link from "next/link";
import { HeroSearch } from "@/components/HeroSearch";
import { StatusBadge } from "@/components/StatusBadge";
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
  const categories = getAllCategories({ includeEmpty: true });
  const stats = getEncyclopediaStats();
  const searchItems = getSearchIndex();

  const featuredArticle = articles.find((a) => a.featured) ?? articles[0];

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Classic Wikipedia Main Page Welcome Banner */}
      <section className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-editorial text-2xl font-normal tracking-[-0.01em] text-[var(--ink)] sm:text-3xl">
              Welcome to <span className="font-semibold">{SITE_CONFIG.title}</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              The solo-authored, read-only, AI-accelerated encyclopedia.
            </p>
          </div>

          <div
            id="encyclopedia-stats"
            className="text-sm text-[var(--ink-secondary)] md:text-right"
          >
            <div>
              <Link href="/categories" className="font-semibold text-[var(--link)] hover:underline">
                {stats.articleCount} {stats.articleCount === 1 ? "article" : "articles"}
              </Link>{" "}
              across {stats.categoryCount} categories
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {stats.totalSources} cited sources · Edited by @{SITE_CONFIG.author}
            </div>
          </div>
        </div>

        {/* Clean inline search bar right inside the Main Page header box */}
        <div className="mt-4 max-w-2xl">
          <HeroSearch items={searchItems} />
        </div>
      </section>

      {/* Classic Wikipedia 2-Column Main Page Grid */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.35fr_1fr]">
        {/* Left Column: Featured & Recently Updated Articles */}
        <div className="space-y-5">
          {featuredArticle && (
            <section
              aria-labelledby="featured-article-heading"
              className="border border-[var(--portal-blue-border)] bg-[var(--bg)]"
            >
              <div className="border-b border-[var(--portal-blue-border)] bg-[var(--portal-blue-bg)] px-4 py-2">
                <h2
                  id="featured-article-heading"
                  className="text-sm font-bold text-[var(--ink)]"
                >
                  Featured article
                </h2>
              </div>

              <div className="p-4">
                <div className="flex flex-col gap-4 sm:flex-row">
                  {featuredArticle.infoboxImage && (
                    <Link
                      href={`/article/${featuredArticle.slug}`}
                      className="block shrink-0 self-start border border-[var(--border)] bg-white p-1.5 sm:w-36"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={featuredArticle.infoboxImage}
                        alt={featuredArticle.infoboxImageAlt || featuredArticle.title}
                        className="mx-auto block max-h-36 w-auto max-w-full object-contain"
                      />
                    </Link>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="font-editorial text-xl font-semibold leading-snug text-[var(--ink)]">
                      <Link
                        href={`/article/${featuredArticle.slug}`}
                        className="text-[var(--link)] hover:underline"
                      >
                        {featuredArticle.title}
                      </Link>
                    </h3>

                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                      {featuredArticle.summary}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-xs text-[var(--ink-muted)]">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                        <StatusBadge status={featuredArticle.verificationStatus} />
                        <span>
                          <Link
                            href={`/category/${featuredArticle.categorySlug}`}
                            className="text-[var(--link)] hover:underline"
                          >
                            {featuredArticle.category}
                          </Link>
                          {featuredArticle.subcategory ? ` / ${featuredArticle.subcategory}` : ""}
                        </span>
                        <span>·</span>
                        <span>{featuredArticle.sourceCount} sources</span>
                      </div>
                      <Link
                        href={`/article/${featuredArticle.slug}`}
                        className="font-medium text-[var(--link)] hover:underline"
                      >
                        Full article →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Recently Updated Entries */}
          <section
            aria-labelledby="recent-articles-heading"
            className="border border-[var(--portal-blue-border)] bg-[var(--bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--portal-blue-border)] bg-[var(--portal-blue-bg)] px-4 py-2">
              <h2
                id="recent-articles-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                Recently updated articles
              </h2>
              <Link href="/categories" className="text-xs text-[var(--link)] hover:underline">
                All articles (A–Z)
              </Link>
            </div>

            <ul className="divide-y divide-[var(--border)] px-4">
              {articles.map((article) => (
                <li key={article.slug} className="py-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <Link
                      href={`/article/${article.slug}`}
                      className="font-editorial text-lg font-semibold text-[var(--link)] hover:underline"
                    >
                      {article.title}
                    </Link>
                    <span className="text-xs text-[var(--ink-muted)]">
                      Updated {formatDate(article.lastUpdated)} · {article.sourceCount} sources
                    </span>
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {article.summary}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--ink-muted)]">
                    <StatusBadge status={article.verificationStatus} />
                    <span>
                      <Link
                        href={`/category/${article.categorySlug}`}
                        className="text-[var(--link)] hover:underline"
                      >
                        {article.category}
                      </Link>
                      {article.subcategory ? ` / ${article.subcategory}` : ""}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Right Column: Category Portal + Editorial Standards */}
        <div className="space-y-5">
          <section
            aria-labelledby="categories-heading"
            className="border border-[var(--portal-green-border)] bg-[var(--bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--portal-green-border)] bg-[var(--portal-green-bg)] px-4 py-2">
              <h2
                id="categories-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                Browse by category
              </h2>
              <Link href="/categories" className="text-xs text-[var(--link)] hover:underline">
                Full directory
              </Link>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[var(--border)] px-4 sm:grid-cols-2 sm:gap-x-5 sm:divide-y-0 sm:py-2">
              {categories.map((category) => (
                <div
                  key={category.slug}
                  className="py-2.5 sm:border-b sm:border-[var(--border)] sm:last:border-b-0 sm:[&:nth-last-child(2):nth-child(odd)]:border-b-0"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <Link
                      href={`/category/${category.slug}`}
                      className="text-sm font-semibold text-[var(--link)] hover:underline"
                    >
                      {category.name}
                    </Link>
                    <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                      ({category.count})
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-normal text-[var(--ink-muted)]">
                    {category.plannedSubcategories.slice(0, 3).join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            aria-labelledby="editorial-rules-heading"
            className="border border-[var(--border-strong)] bg-[var(--bg-subtle)]"
          >
            <div className="border-b border-[var(--border)] bg-[var(--bg-header-tint)] px-4 py-2">
              <h2
                id="editorial-rules-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                About {SITE_CONFIG.title} &amp; editorial rules
              </h2>
            </div>

            <div className="space-y-2.5 p-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <p>
                {SITE_CONFIG.title} is a solo-edited reference written with transparent AI
                assistance and verified primary sources. Every body claim carries an inline
                citation, leads stay uncluttered when backed by the body, and internal{" "}
                <span className="text-[var(--link)]">blue links</span> and{" "}
                <span className="text-[var(--redlink)]">red links</span> connect concepts across
                the encyclopedia.
              </p>
              <p>
                Unlike committee-run wikis, the editor alone decides what is notable—any topic
                worth documenting may be included.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm">
                <Link href="/guidelines" className="font-medium text-[var(--link)] hover:underline">
                  Read Editorial Guidelines
                </Link>
                <Link href="/about" className="text-[var(--link)] hover:underline">
                  About &amp; Manifesto
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
