import type { Metadata } from "next";
import { ArrowUp, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleInfobox } from "@/components/ArticleInfobox";
import { ClassificationTag } from "@/components/ClassificationTag";
import { FeedbackButton } from "@/components/FeedbackButton";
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
  const hasInfobox = Boolean(
    article.infobox.image || article.infobox.rows.length || article.infobox.reviewScores.length
  );

  return (
    <main id="top" className="mx-auto max-w-[1280px] px-4 pt-6 pb-8 sm:px-6 lg:px-8">
      {/* Wikipedia-style Title + Full-Width Hairline Rule */}
      <header>
        <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal leading-tight tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
          {article.title}
        </h1>

        {/* Clean subline + classification & domain metadata bar */}
        <div
          id="article-metadata-bar"
          className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-[var(--ink-secondary)]"
        >
          <span>From {SITE_CONFIG.title}</span>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <ClassificationTag
              axis="quality"
              name={article.quality}
              slug={article.qualitySlug}
              showAxis
              linked
            />
            <ClassificationTag
              axis="notability"
              name={article.notability}
              slug={article.notabilitySlug}
              showAxis
              linked
            />
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <Link
              href={`/category/${article.categorySlug}`}
              className="text-[var(--link)] hover:underline"
            >
              {article.category}
              {article.subcategory ? ` / ${article.subcategory}` : ""}
            </Link>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <a href="#references" className="text-[var(--link)] hover:underline">
              {article.sourceCount} {article.sourceCount === 1 ? "source" : "sources"}
            </a>
            <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
            <span className="text-[var(--ink-muted)]">Updated {formatDate(article.lastUpdated)}</span>
          </div>
        </div>
      </header>

      {/* Main 3-Column Wikipedia Layout: Left Sticky Contents | Prose | Right Infobox */}
      <div
        className={`mt-6 grid grid-cols-1 gap-7 ${
          hasInfobox
            ? "lg:grid-cols-[minmax(0,1fr)_290px] xl:grid-cols-[195px_minmax(0,1fr)_295px]"
            : "xl:grid-cols-[195px_minmax(0,1fr)]"
        }`}
      >
        {/* Left: Sticky Desktop Contents */}
        <TableOfContents
          items={article.toc}
          hasReferences={article.references.length > 0}
          variant="sidebar"
        />

        {/* Right (Desktop) / Top (Mobile): Classic Wikipedia Infobox */}
        {hasInfobox && (
          <div className="order-1 lg:order-2 xl:order-3">
            <ArticleInfobox
              infobox={article.infobox}
              fallbackTitle={article.title}
              knownSlugs={getArticleSlugs()}
            />
          </div>
        )}

        {/* Center: Mobile Collapsible Contents + Prose + References + Categories + Feedback */}
        <div className="order-2 min-w-0 lg:order-1 xl:order-2">
          <TableOfContents
            items={article.toc}
            hasReferences={article.references.length > 0}
            variant="mobile"
          />

          <article>
            <ArticleBody html={article.html} references={article.references} />

            {/* Wikipedia-style Compact Numbered References (2-column on wide viewports when 6+ refs) */}
            {article.references.length > 0 && (
              <section
                id="references"
                aria-labelledby="references-heading"
                className="mt-10 scroll-mt-20"
              >
                <h2
                  id="references-heading"
                  className="font-editorial border-b border-[var(--border-strong)] pb-1 text-2xl font-normal text-[var(--ink)]"
                >
                  References
                </h2>

                <ol
                  className={`mt-3 space-y-2 text-[13px] leading-snug ${
                    article.references.length >= 6 ? "md:columns-2 md:gap-6" : ""
                  }`}
                >
                  {article.references.map((ref) => {
                    const isCitedInBody = citedSet.has(ref.index);
                    return (
                      <li
                        key={ref.index}
                        id={`ref-${ref.index}`}
                        className="reference-item break-inside-avoid flex items-baseline gap-2 px-1.5 py-1"
                      >
                        <span className="shrink-0 font-mono-meta text-xs text-[var(--ink-muted)]">
                          {ref.index}.
                        </span>

                        <div className="min-w-0 flex-1">
                          {isCitedInBody && (
                            <a
                              href={`#cite-${ref.index}`}
                              title={`Jump back to citation [${ref.index}]`}
                              aria-label={`Jump back to citation ${ref.index} in article`}
                              className="mr-1.5 inline-flex items-center font-bold text-[var(--link)] hover:underline"
                            >
                              <ArrowUp className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          {ref.url ? (
                            <a
                              href={ref.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline items-baseline text-[var(--link)] hover:underline"
                            >
                              <span>&ldquo;{ref.title}&rdquo;</span>
                              <ExternalLink
                                className="ml-1 inline h-3 w-3 align-baseline text-[var(--ink-muted)]"
                                aria-hidden="true"
                              />
                            </a>
                          ) : (
                            <span className="text-[var(--ink)]">&ldquo;{ref.title}&rdquo;</span>
                          )}
                          <div className="mt-0.5 text-xs text-[var(--ink-muted)]">
                            {ref.publisher || (ref.url ? getHostname(ref.url) : "")}
                            {ref.date ? ` (${formatDate(ref.date)})` : ""}
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>
            )}

            {/* See Also / Related Articles (Wikipedia style) */}
            {relatedArticles.length > 0 && (
              <section
                aria-labelledby="related-articles-heading"
                className="mt-9"
              >
                <h2
                  id="related-articles-heading"
                  className="font-editorial border-b border-[var(--border-strong)] pb-1 text-2xl font-normal text-[var(--ink)]"
                >
                  {isDirectMatch ? "See also" : `More on ${SITE_CONFIG.title}`}
                </h2>

                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[15px]">
                  {relatedArticles.map((related) => (
                    <li key={related.slug}>
                      <Link
                        href={`/article/${related.slug}`}
                        className="text-[var(--link)] hover:underline"
                      >
                        {related.title}
                      </Link>
                      <span className="text-sm text-[var(--ink-secondary)]">
                        {" "}
                        — {related.summary}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Classic Wikipedia Bottom Categories & Classification Box */}
            <div className="mt-9 space-y-1.5 border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              <div>
                <Link href="/categories" className="font-semibold text-[var(--link)] hover:underline">
                  Categories
                </Link>
                :{" "}
                <Link
                  href={`/category/${article.categorySlug}`}
                  className="text-[var(--link)] hover:underline"
                >
                  {article.category}
                </Link>
                {article.subcategory && (
                  <>
                    <span className="mx-1.5 text-[var(--border-strong)]">|</span>
                    <span>{article.subcategory}</span>
                  </>
                )}
                {article.tags.map((tag) => (
                  <span key={tag}>
                    <span className="mx-1.5 text-[var(--border-strong)]">|</span>
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
              <div>
                <Link
                  href="/guidelines#classification"
                  className="font-semibold text-[var(--link)] hover:underline"
                >
                  Classification
                </Link>
                :{" "}
                <Link
                  href={`/categories?view=quality&tier=${article.qualitySlug}`}
                  className="text-[var(--link)] hover:underline"
                >
                  Quality: {article.quality}
                </Link>
                <span className="mx-1.5 text-[var(--border-strong)]">|</span>
                <Link
                  href={`/categories?view=notability&tier=${article.notabilitySlug}`}
                  className="text-[var(--link)] hover:underline"
                >
                  Notability: {article.notability}
                </Link>
              </div>
            </div>

            {/* Reader Feedback Box */}
            <section aria-label="Article feedback" className="mt-5">
              <FeedbackButton
                articleTitle={article.title}
                articleSlug={article.slug}
                lastUpdated={article.lastUpdated}
              />
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
