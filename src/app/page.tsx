import Link from "next/link";
import { ClassificationTag } from "@/components/ClassificationTag";
import { HeroSearch } from "@/components/HeroSearch";
import { SITE_CONFIG } from "@/config/site";
import {
  getAllArticles,
  getAllCategories,
  getArticlesByNotability,
  getArticlesByQuality,
  getEncyclopediaStats,
  getSearchIndex,
} from "@/lib/articles";

const ROMAN_NUMERALS: Record<number, string> = {
  1: "I",
  2: "II",
  3: "III",
  4: "IV",
  5: "V",
  6: "VI",
};

export default function HomePage() {
  const articles = getAllArticles();
  const categories = getAllCategories({ includeEmpty: true });
  const qualityGroups = getArticlesByQuality();
  const notabilityGroups = getArticlesByNotability();
  const stats = getEncyclopediaStats();
  const searchItems = getSearchIndex();

  const featuredArticle = articles.find((a) => a.featured) ?? articles[0];

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Main Page Welcome Banner */}
      <section className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 py-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-editorial text-2xl font-normal tracking-[-0.01em] text-[var(--ink)] sm:text-3xl">
              Welcome to <span className="font-semibold">{SITE_CONFIG.title}</span>
            </h1>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              {SITE_CONFIG.tagline}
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
              across {stats.categoryCount} domains
            </div>
            <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
              {stats.qualityTierCount} quality grades · {stats.notabilityTierCount} notability
              tiers · {stats.totalSources} sources
            </div>
          </div>
        </div>

        <div className="mt-4 max-w-2xl">
          <HeroSearch items={searchItems} />
        </div>
      </section>

      {/* Balanced 2-Column Portal Grid */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.32fr_1fr]">
        {/* Left Column: Featured Article + Browse by Notability (6 Tiers) */}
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
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <ClassificationTag
                          axis="quality"
                          name={featuredArticle.quality}
                          slug={featuredArticle.qualitySlug}
                          linked
                        />
                        <ClassificationTag
                          axis="notability"
                          name={featuredArticle.notability}
                          slug={featuredArticle.notabilitySlug}
                          linked
                        />
                        <span>
                          <Link
                            href={`/category/${featuredArticle.categorySlug}`}
                            className="text-[var(--link)] hover:underline"
                          >
                            {featuredArticle.category}
                          </Link>
                        </span>
                        <span>·</span>
                        <span>{featuredArticle.sourceCount} sources</span>
                      </div>
                      <Link
                        href={`/article/${featuredArticle.slug}`}
                        className="font-medium text-[var(--link)] hover:underline"
                      >
                        Read article →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Browse by Notability (6 Tiers) */}
          <section
            aria-labelledby="notability-portal-heading"
            className="border border-[var(--portal-slate-border)] bg-[var(--bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--portal-slate-border)] bg-[var(--portal-slate-bg)] px-4 py-2">
              <h2
                id="notability-portal-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                Browse by notability
              </h2>
              <Link
                href="/categories?view=notability"
                className="text-xs text-[var(--link)] hover:underline"
              >
                All 6 tiers
              </Link>
            </div>

            <div className="divide-y divide-[var(--border)] px-4">
              {notabilityGroups.map((tier) => {
                const previewArticles = tier.articles.slice(0, 5);
                const remaining = tier.count - previewArticles.length;

                return (
                  <div key={tier.slug} className="py-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-wider text-[var(--notability-fg)]">
                          {ROMAN_NUMERALS[tier.rank]}
                        </span>
                        <Link
                          href={`/categories?view=notability&tier=${tier.slug}`}
                          className="font-editorial text-base font-semibold text-[var(--link)] hover:underline"
                        >
                          {tier.name}
                        </Link>
                        <span className="text-xs text-[var(--ink-muted)]">— {tier.tagline}</span>
                      </div>
                      <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                        ({tier.count})
                      </span>
                    </div>

                    {previewArticles.length > 0 ? (
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {previewArticles.map((article, idx) => (
                          <span key={article.slug}>
                            {idx > 0 && " · "}
                            <Link
                              href={`/article/${article.slug}`}
                              className="text-[var(--link)] hover:underline"
                            >
                              {article.title}
                            </Link>
                          </span>
                        ))}
                        {remaining > 0 && (
                          <>
                            {" · "}
                            <Link
                              href={`/categories?view=notability&tier=${tier.slug}`}
                              className="font-medium text-[var(--ink-muted)] hover:text-[var(--link)] hover:underline"
                            >
                              +{remaining} more
                            </Link>
                          </>
                        )}
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">{tier.description}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column: Browse by Domain + Browse by Quality (5 Grades) + About */}
        <div className="space-y-5">
          {/* Browse by Domain */}
          <section
            aria-labelledby="categories-heading"
            className="border border-[var(--portal-green-border)] bg-[var(--bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--portal-green-border)] bg-[var(--portal-green-bg)] px-4 py-2">
              <h2
                id="categories-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                Browse by domain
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

          {/* Browse by Quality (5 Grades) */}
          <section
            aria-labelledby="quality-portal-heading"
            className="border border-[var(--portal-amber-border)] bg-[var(--bg)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--portal-amber-border)] bg-[var(--portal-amber-bg)] px-4 py-2">
              <h2
                id="quality-portal-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                Browse by quality
              </h2>
              <Link
                href="/categories?view=quality"
                className="text-xs text-[var(--link)] hover:underline"
              >
                All 5 grades
              </Link>
            </div>

            <div className="divide-y divide-[var(--border)] px-4">
              {qualityGroups.map((tier) => (
                <div key={tier.slug} className="py-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-mono-meta text-[11px] font-semibold uppercase tracking-wider text-[var(--quality-fg)]">
                        {ROMAN_NUMERALS[tier.rank]}
                      </span>
                      <Link
                        href={`/categories?view=quality&tier=${tier.slug}`}
                        className="text-sm font-semibold text-[var(--link)] hover:underline"
                      >
                        {tier.name}
                      </Link>
                      <span className="text-xs text-[var(--ink-muted)]">— {tier.tagline}</span>
                    </div>
                    <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                      ({tier.count})
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-normal text-[var(--ink-secondary)]">
                    {tier.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* About & Editorial Standards */}
          <section
            aria-labelledby="editorial-rules-heading"
            className="border border-[var(--border-strong)] bg-[var(--bg-subtle)]"
          >
            <div className="border-b border-[var(--border)] bg-[var(--bg-header-tint)] px-4 py-2">
              <h2
                id="editorial-rules-heading"
                className="text-sm font-bold text-[var(--ink)]"
              >
                About {SITE_CONFIG.title}
              </h2>
            </div>

            <div className="space-y-2.5 p-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
              <p>
                {SITE_CONFIG.title} is a solo-authored reference written for human readers, pairing
                clear third-person prose with verifiable primary sources. Any topic the editor finds
                worth documenting may be included, from global cornerstones to obscure curios.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm">
                <Link href="/guidelines" className="font-medium text-[var(--link)] hover:underline">
                  Editorial Guidelines
                </Link>
                <Link href="/categories?view=alphabetical" className="text-[var(--link)] hover:underline">
                  A–Z Index
                </Link>
                <Link href="/about" className="text-[var(--link)] hover:underline">
                  About
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
