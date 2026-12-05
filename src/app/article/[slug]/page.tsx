import type { Metadata } from "next";
import {
  ArrowUp,
  BookMarked,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  FolderOpen,
  Tag,
} from "lucide-react";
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
    <main className="mx-auto max-w-[1320px] px-4 pt-8 pb-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[var(--ink-muted)]"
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
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-[var(--ink-secondary)]">{article.title}</span>
      </nav>

      {/* Article Title & Transparent AI Metadata Bar */}
      <header className="border-b border-[var(--border)] pb-6">
        <h1 className="font-editorial text-3xl font-semibold leading-[1.12] tracking-[-0.02em] text-[var(--ink)] sm:text-4xl lg:text-[2.75rem]">
          {article.title}
        </h1>

        {article.summary && (
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {article.summary}
          </p>
        )}

        {/* Prominent Editorial Metadata Bar */}
        <div
          id="article-metadata-bar"
          className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]/75 px-4 py-3 text-xs text-[var(--ink-secondary)]"
        >
          <StatusBadge status={article.verificationStatus} />

          <span className="hidden h-4 w-px bg-[var(--border-strong)] sm:inline-block" aria-hidden="true" />

          <span className="inline-flex items-center gap-1.5 font-mono-meta">
            <Calendar className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            <span>Updated {formatDate(article.lastUpdated)}</span>
          </span>

          <Link
            href={`/category/${article.categorySlug}`}
            className="inline-flex items-center gap-1.5 font-mono-meta text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{article.category}</span>
          </Link>

          <a
            href="#references"
            className="inline-flex items-center gap-1.5 font-mono-meta hover:text-[var(--accent)] transition-colors"
          >
            <BookMarked className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            <span>
              {article.sourceCount} {article.sourceCount === 1 ? "source" : "sources"}
            </span>
          </a>

          <span className="inline-flex items-center gap-1.5 font-mono-meta text-[var(--ink-muted)]">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{article.readingTimeMinutes} min read</span>
          </span>
        </div>
      </header>

      {/* Main 3-Column Encyclopedia Grid: Sticky ToC (left) | Prose (center) | Infobox (right) */}
      <div
        className={`mt-8 grid grid-cols-1 gap-8 ${
          hasInfobox
            ? "lg:grid-cols-[minmax(0,1fr)_310px] xl:grid-cols-[215px_minmax(0,1fr)_310px]"
            : "xl:grid-cols-[215px_minmax(0,1fr)]"
        }`}
      >
        {/* Left: Sticky Desktop Table of Contents */}
        <TableOfContents
          items={article.toc}
          hasReferences={article.references.length > 0}
          variant="sidebar"
        />

        {/* Right on desktop / Stacked cleanly on top for mobile: Infobox */}
        {hasInfobox && (
          <div className="order-1 lg:order-2 xl:order-3">
            <div className="lg:sticky lg:top-24">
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

          <article className="max-w-[70ch]">
            <ArticleBody html={article.html} references={article.references} />

            {/* Tags */}
            {article.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-6">
                <span className="inline-flex items-center gap-1 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)] mr-1">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  Tags
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 font-mono-meta text-xs text-[var(--ink-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Numbered References Section */}
            {article.references.length > 0 && (
              <section
                id="references"
                aria-labelledby="references-heading"
                className="mt-12 scroll-mt-24 border-t border-[var(--border)] pt-8"
              >
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <h2
                    id="references-heading"
                    className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink)]"
                  >
                    References
                  </h2>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {article.references.length}{" "}
                    {article.references.length === 1 ? "cited source" : "cited sources"}
                  </span>
                </div>

                <ol className="space-y-2.5">
                  {article.references.map((ref) => {
                    const isCitedInBody = citedSet.has(ref.index);
                    return (
                      <li
                        key={ref.index}
                        id={`ref-${ref.index}`}
                        className="reference-item flex items-start gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-sm"
                      >
                        <span className="mt-0.5 shrink-0 font-mono-meta text-xs font-semibold text-[var(--accent)]">
                          [{ref.index}]
                        </span>

                        <div className="min-w-0 flex-1">
                          {ref.url ? (
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-baseline gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                            >
                              <span>{ref.title}</span>
                              <ExternalLink
                                className="h-3.5 w-3.5 shrink-0 translate-y-0.5 text-[var(--ink-muted)]"
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <span className="font-medium text-[var(--ink)]">{ref.title}</span>
                          )}

                          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-meta text-xs text-[var(--ink-muted)]">
                            {(ref.publisher || ref.url) && (
                              <span>{ref.publisher || getHostname(ref.url)}</span>
                            )}
                            {ref.date && (
                              <>
                                <span>·</span>
                                <span>{formatDate(ref.date)}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {isCitedInBody && (
                          <a
                            href={`#cite-${ref.index}`}
                            title={`Jump back to citation [${ref.index}]`}
                            aria-label={`Jump back to citation ${ref.index} in article`}
                            className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-[var(--border)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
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

            {/* Reader Feedback (No Public Editing) */}
            <section aria-label="Article feedback" className="mt-12">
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
          className="mt-16 border-t border-[var(--border)] pt-10"
        >
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {isDirectMatch ? "Related Reading" : "Continue Exploring"}
              </p>
              <h2
                id="related-articles-heading"
                className="font-editorial mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)]"
              >
                {isDirectMatch ? "Related Articles" : `More from ${SITE_CONFIG.title}`}
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
            >
              All entries →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedArticles.map((related) => (
              <ArticleCard key={related.slug} article={related} compact />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
