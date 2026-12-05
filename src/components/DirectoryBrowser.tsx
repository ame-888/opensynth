"use client";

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
      {/* Wikipedia-style underline tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-strong)]">
        <div role="tablist" aria-label="Directory view mode" className="flex items-center gap-1 -mb-px">
          <button
            id="directory-tab-categories"
            type="button"
            role="tab"
            aria-selected={view === "categories"}
            onClick={() => setView("categories")}
            className={`border-b-2 px-3.5 py-2 text-sm transition-colors cursor-pointer ${
              view === "categories"
                ? "border-[var(--link)] font-semibold text-[var(--ink)]"
                : "border-transparent text-[var(--link)] hover:underline"
            }`}
          >
            Category tree ({categories.length})
          </button>

          <button
            id="directory-tab-alphabetical"
            type="button"
            role="tab"
            aria-selected={view === "alphabetical"}
            onClick={() => setView("alphabetical")}
            className={`border-b-2 px-3.5 py-2 text-sm transition-colors cursor-pointer ${
              view === "alphabetical"
                ? "border-[var(--link)] font-semibold text-[var(--ink)]"
                : "border-transparent text-[var(--link)] hover:underline"
            }`}
          >
            A–Z index ({articles.length})
          </button>
        </div>

        <Link
          href="/guidelines#category-system"
          className="pb-2 text-xs text-[var(--link)] hover:underline"
        >
          Category system rules
        </Link>
      </div>

      {/* Category Taxonomy Tree View */}
      {view === "categories" ? (
        <div className="grid gap-4 md:grid-cols-2">
          {categories.map((category) => (
            <section
              key={category.slug}
              className="border border-[var(--border-strong)] bg-[var(--bg)]"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2">
                <h2 className="font-editorial text-lg font-semibold text-[var(--ink)]">
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-[var(--link)] hover:underline"
                  >
                    {category.name}
                  </Link>
                </h2>
                <span className="shrink-0 text-xs text-[var(--ink-muted)]">
                  {category.count} {category.count === 1 ? "article" : "articles"}
                </span>
              </div>

              <div className="p-4">
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {category.description}
                </p>

                {category.plannedSubcategories.length > 0 && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    <strong className="font-semibold text-[var(--ink-secondary)]">
                      Subcategories:
                    </strong>{" "}
                    {category.plannedSubcategories.map((subName, idx) => {
                      const matched = category.subcategories.find((g) => g.name === subName);
                      return (
                        <span key={subName}>
                          {idx > 0 && " · "}
                          <span className={matched ? "font-semibold text-[var(--ink)]" : ""}>
                            {subName}
                            {matched ? ` (${matched.count})` : ""}
                          </span>
                        </span>
                      );
                    })}
                  </p>
                )}

                {category.articles.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 border-t border-[var(--border)] pl-5 pt-3 text-sm">
                    {category.articles.map((article) => (
                      <li key={article.slug}>
                        <Link
                          href={`/article/${article.slug}`}
                          className="font-medium text-[var(--link)] hover:underline"
                        >
                          {article.title}
                        </Link>
                        {article.subcategory && (
                          <span className="ml-1.5 text-xs text-[var(--ink-muted)]">
                            ({article.subcategory})
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Alphabetical A-Z View */
        <div className="space-y-6">
          <nav
            aria-label="Jump to letter"
            className="flex flex-wrap gap-1 border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 text-xs"
          >
            {alphabet.map((letter) => {
              const hasEntries = availableLetters.has(letter);
              return hasEntries ? (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className="inline-flex h-7 w-7 items-center justify-center font-semibold text-[var(--link)] hover:bg-[var(--bg-hover)] hover:underline"
                >
                  {letter}
                </a>
              ) : (
                <span
                  key={letter}
                  aria-disabled="true"
                  className="inline-flex h-7 w-7 items-center justify-center text-[var(--ink-muted)]/45"
                >
                  {letter}
                </span>
              );
            })}
          </nav>

          <div className="space-y-6">
            {groupedByLetter.map(([letter, letterArticles]) => (
              <section key={letter} id={`letter-${letter}`} className="scroll-mt-20">
                <h2 className="font-editorial mb-2 border-b border-[var(--border-strong)] pb-1 text-2xl font-normal text-[var(--ink)]">
                  {letter}
                </h2>

                <ul className="divide-y divide-[var(--border)]">
                  {letterArticles.map((article) => (
                    <li key={article.slug} className="py-3 first:pt-1">
                      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <Link
                              href={`/article/${article.slug}`}
                              className="font-semibold text-[var(--link)] hover:underline"
                            >
                              {article.title}
                            </Link>
                            <span className="text-xs text-[var(--ink-muted)]">
                              —{" "}
                              <Link
                                href={`/category/${article.categorySlug}`}
                                className="text-[var(--link)] hover:underline"
                              >
                                {article.category}
                              </Link>
                              {article.subcategory ? ` / ${article.subcategory}` : ""}
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                            {article.summary}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                          <StatusBadge status={article.verificationStatus} />
                          <span>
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
