import type { Metadata } from "next";
import { ArrowUp, ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleCard } from "@/components/ArticleCard";
import { ArticleInfobox } from "@/components/ArticleInfobox";
import { FeedbackButton } from "@/components/FeedbackButton";
import { StatusBadge } from "@/components/StatusBadge";
import { TableOfContents } from "@/components/TableOfContents";
import { SITE_CONFIG } from "@/config/site";
import {
  getArticleBySlug,
  getArticleSlugs,
  getRelatedArticles,
} from "@/lib/articles";
import { formatDate, getHostname } from "@/lib/format";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      type: "article",
      title: `${article.title} — ${SITE_CONFIG.title}`,
      description: article.summary,
      modifiedTime: article.lastUpdated,
      section: article.category,
      tags: article.tags,
      ...(article.infobox.image ? { images: [article.infobox.image] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { articles: relatedArticles, isDirectMatch } = getRelatedArticles(article, 3);
  const citedSet = new Set(article.citedReferenceIndices);
  const hasInfobox = Boolean(article.infobox.image || article.infobox.rows.length > 0);

  return (
    <main className="mx-auto max-w-[1280px] px-4 pt-7 pb-8 sm:px-6 lg:px-8">
      {/* Clean Taxonomy Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[var(--ink-muted)]"
      >
        <Link href="/" className="hover:text-[var(--accent)] transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={`/category/${article.categorySlug}`}
          className="hover:text-[var(--accent)] transition-colors"
        >
          {article.category}
        </Link>
        {article.subcategory && (
          <>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{article.subcategory}</span>
          </>
        )}
      </nav>

      {/* Title & Clean Flat Metadata Strip */}
      <header>
        <h1 className="font-editorial text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl lg:text-[2.65rem]">
          {article.title}
        </h1>

        <div
          id="article-metadata-bar"
          className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-y border-[var(--border)] py-2.5 text-xs text-[var(--ink-secondary)]"
        >
          <StatusBadge status={article.verificationStatus} />

          <span className="font-mono-meta">Updated {formatDate(article.lastUpdated)}</span>

          <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>

          <Link
            href={`/category/${article.categorySlug}`}
            className="font-mono-meta text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            {article.category}
            {article.subcategory ? ` / ${article.subcategory}` : ""}
          </Link>

          <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>

          <a
            href="#references"
            className="font-mono-meta hover:text-[var(--accent)] transition-colors"
          >
            {article.sourceCount} {article.sourceCount === 1 ? "source" : "sources"}
          </a>

          <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>

          <span className="font-mono-meta text-[var(--ink-muted)]">
            {article.readingTimeMinutes} min read
          </span>
        </div>
      </header>

      {/* Main 3-Column Encyclopedia Grid */}
      <div
        className={`mt-8 grid grid-cols-1 gap-8 ${
          hasInfobox
            ? "lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[205px_minmax(0,1fr)_300px]"
            : "xl:grid-cols-[205px_minmax(0,1fr)]"
        }`}
      >
        {/* Left: Sticky Desktop ToC */}
        <TableOfContents
          items={article.toc}
          hasReferences={article.references.length > 0}
          variant="sidebar"
        />

        {/* Right (Desktop) / Top (Mobile): Infobox */}
        {hasInfobox && (
          <div className="order-1 lg:order-2 xl:order-3">
            <div className="lg:sticky lg:top-20">
              <ArticleInfobox infobox={article.infobox} fallbackTitle={article.title} />
            </div>
          </div>
        )}

        {/* Center: Mobile Collapsible ToC + Article Prose + References + Feedback */}
        <div className="order-2 min-w-0 lg:order-1 xl:order-2">
          <TableOfContents
            items={article.toc}
            hasReferences={article.references.length > 0}
            variant="mobile"
          />

          <article className="max-w-[68ch]">
            <ArticleBody html={article.html} references={article.references} />

            {/* Clean Unboxed Numbered References */}
            {article.references.length > 0 && (
              <section
                id="references"
                aria-labelledby="references-heading"
                className="mt-12 scroll-mt-24 border-t border-[var(--border)] pt-7"
              >
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h2
                    id="references-heading"
                    className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink)]"
                  >
                    References
                  </h2>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {article.references.length}{" "}
                    {article.references.length === 1 ? "source" : "sources"}
                  </span>
                </div>

                <ol className="space-y-2 text-sm">
                  {article.references.map((ref) => {
                    const isCitedInBody = citedSet.has(ref.index);
                    return (
                      <li
                        key={ref.index}
                        id={`ref-${ref.index}`}
                        className="reference-item flex items-baseline gap-2.5 rounded px-2.5 py-1.5 border border-transparent"
                      >
                        <span className="shrink-0 font-mono-meta text-xs font-medium text-[var(--accent)]">
                          [{ref.index}]
                        </span>

                        <div className="min-w-0 flex-1 leading-relaxed">
                          {ref.url ? (
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-baseline gap-1 font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                            >
                              <span>{ref.title}</span>
                              <ExternalLink
                                className="h-3 w-3 shrink-0 translate-y-0.5 text-[var(--ink-muted)]"
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <span className="font-medium text-[var(--ink)]">{ref.title}</span>
                          )}
                          <div className="mt-0.5 font-mono-meta text-xs text-[var(--ink-muted)]">
                            {ref.publisher || (ref.url ? getHostname(ref.url) : "")}
                            {ref.date ? ` · ${formatDate(ref.date)}` : ""}
                          </div>
                        </div>

                        {isCitedInBody && (
                          <a
                            href={`#cite-${ref.index}`}
                            title={`Jump back to citation [${ref.index}]`}
                            aria-label={`Jump back to citation ${ref.index} in article`}
                            className="shrink-0 rounded p-0.5 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* Filing & Tags Footer Line */}
            {article.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-5 font-mono-meta text-xs text-[var(--ink-muted)]">
                <span>Filed under:</span>
                <Link
                  href={`/category/${article.categorySlug}`}
                  className="text-[var(--accent)] hover:underline"
                >
                  {article.category}
                </Link>
                {article.subcategory && <span>/ {article.subcategory}</span>}
                <span>·</span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Calm Reader Feedback Bar */}
            <section aria-label="Article feedback" className="mt-8">
              <FeedbackButton
                articleTitle={article.title}
                articleSlug={article.slug}
                lastUpdated={article.lastUpdated}
              />
            </section>
          </article>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="mt-14 border-t border-[var(--border)] pt-8"
        >
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="related-articles-heading"
              className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink)]"
            >
              {isDirectMatch ? "Related Articles" : `More from ${SITE_CONFIG.title}`}
            </h2>
            <Link
              href="/categories"
              className="text-sm text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              All entries →
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related) => (
              <ArticleCard key={related.slug} article={related} compact />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
