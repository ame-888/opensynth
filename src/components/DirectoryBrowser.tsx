"use client";

import { ArrowUpRight, BookMarked, FolderOpen, SortAsc } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import type { ArticleSummary, CategoryInfo } from "@/types/article";

interface DirectoryBrowserProps {
  categories: CategoryInfo[];
  articles: ArticleSummary[];
}

export function DirectoryBrowser({ categories, articles }: DirectoryBrowserProps) {
  const [view, setView] = useState<"categories" | "alphabetical">("categories");

  const groupedByLetter = useMemo(() => {
    const sorted = [...articles].sort((a, b) => a.title.localeCompare(b.title));
    const map = new Map<string, ArticleSummary[]>();

    for (const article of sorted) {
      const firstChar = article.title.trim().charAt(0).toUpperCase();
      const letter = /^[A-Z]$/.test(firstChar) ? firstChar : "#";
      const list = map.get(letter) ?? [];
      list.push(article);
      map.set(letter, list);
    }

    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [articles]);

  const availableLetters = useMemo(
    () => new Set(groupedByLetter.map(([letter]) => letter)),
    [groupedByLetter]
  );

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  return (
    <div>
      {/* View Switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div
          role="tablist"
          aria-label="Directory view mode"
          className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-1"
        >
          <button
            id="directory-tab-categories"
            type="button"
            role="tab"
            aria-selected={view === "categories"}
            onClick={() => setView("categories")}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              view === "categories"
                ? "bg-[var(--bg-elevated)] text-[var(--ink)] shadow-[var(--shadow-sm)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            <FolderOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>By Category</span>
            <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
              ({categories.length})
            </span>
          </button>

          <button
            id="directory-tab-alphabetical"
            type="button"
            role="tab"
            aria-selected={view === "alphabetical"}
            onClick={() => setView("alphabetical")}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
              view === "alphabetical"
                ? "bg-[var(--bg-elevated)] text-[var(--ink)] shadow-[var(--shadow-sm)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            <SortAsc className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>A–Z Index</span>
            <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
              ({articles.length})
            </span>
          </button>
        </div>

        <p className="font-mono-meta text-xs text-[var(--ink-muted)]">
          {articles.length} total {articles.length === 1 ? "entry" : "entries"} across{" "}
          {categories.length} {categories.length === 1 ? "subject" : "subjects"}
        </p>
      </div>

      {/* Category View */}
      {view === "categories" ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <section
              key={category.slug}
              className="flex flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 shadow-[var(--shadow-sm)]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] pb-4">
                <div>
                  <h2 className="font-editorial text-2xl font-semibold tracking-tight text-[var(--ink)]">
                    <Link
                      href={`/category/${category.slug}`}
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      {category.name}
                    </Link>
                  </h2>
                  <p className="mt-1 font-mono-meta text-xs text-[var(--ink-muted)]">
                    {category.count} {category.count === 1 ? "article" : "articles"}
                  </p>
                </div>
                <Link
                  href={`/category/${category.slug}`}
                  aria-label={`Browse all articles in ${category.name}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <ul className="mt-4 flex-1 divide-y divide-[var(--border)]/70">
                {category.articles.map((article) => (
                  <li key={article.slug} className="py-3 first:pt-0 last:pb-0">
                    <Link
                      href={`/article/${article.slug}`}
                      className="group block"
                    >
                      <div className="font-editorial text-lg font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                        {article.title}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                        {article.summary}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 font-mono-meta text-[11px] text-[var(--ink-muted)]">
                        <span>{formatDate(article.lastUpdated)}</span>
                        <span>·</span>
                        <span>{article.sourceCount} sources</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>

              {category.tags.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-3.5">
                  {category.tags.slice(0, 5).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-meta text-[11px] text-[var(--ink-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>
      ) : (
        /* Alphabetical A-Z View */
        <div className="space-y-8">
          <nav
            aria-label="Jump to letter"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3"
          >
            {alphabet.map((letter) => {
              const hasEntries = availableLetters.has(letter);
              return hasEntries ? (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[var(--accent-soft)] font-mono-meta text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#faf9f6]"
                >
                  {letter}
                </a>
              ) : (
                <span
                  key={letter}
                  aria-disabled="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md font-mono-meta text-xs text-[var(--ink-muted)]/45"
                >
                  {letter}
                </span>
              );
            })}
          </nav>

          <div className="space-y-8">
            {groupedByLetter.map(([letter, letterArticles]) => (
              <section key={letter} id={`letter-${letter}`} className="scroll-mt-24">
                <div className="mb-3 flex items-baseline gap-3 border-b border-[var(--border)] pb-2">
                  <h2 className="font-editorial text-3xl font-semibold text-[var(--ink)]">
                    {letter}
                  </h2>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {letterArticles.length}{" "}
                    {letterArticles.length === 1 ? "entry" : "entries"}
                  </span>
                </div>

                <ul className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]">
                  {letterArticles.map((article) => (
                    <li key={article.slug} className="p-4 sm:p-5">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <Link
                              href={`/article/${article.slug}`}
                              className="font-editorial text-xl font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                            >
                              {article.title}
                            </Link>
                            <Link
                              href={`/category/${article.categorySlug}`}
                              className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-meta text-[11px] text-[var(--accent)] hover:bg-[var(--accent-soft)] transition-colors"
                            >
                              {article.category}
                            </Link>
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {article.summary}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                          <StatusBadge status={article.verificationStatus} />
                          <span className="inline-flex items-center gap-1.5 font-mono-meta text-[11px] text-[var(--ink-muted)]">
                            <BookMarked className="h-3 w-3" aria-hidden="true" />
                            {article.sourceCount} sources · {formatDate(article.lastUpdated)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
