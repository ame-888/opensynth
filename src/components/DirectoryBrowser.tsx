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
      {/* Clean View Switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div
          role="tablist"
          aria-label="Directory view mode"
          className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] p-0.5"
        >
          <button
            id="directory-tab-categories"
            type="button"
            role="tab"
            aria-selected={view === "categories"}
            onClick={() => setView("categories")}
            className={`rounded-md px-3.5 py-1.5 text-sm transition-colors cursor-pointer ${
              view === "categories"
                ? "bg-[var(--bg-elevated)] font-medium text-[var(--ink)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            Category Tree ({categories.length})
          </button>

          <button
            id="directory-tab-alphabetical"
            type="button"
            role="tab"
            aria-selected={view === "alphabetical"}
            onClick={() => setView("alphabetical")}
            className={`rounded-md px-3.5 py-1.5 text-sm transition-colors cursor-pointer ${
              view === "alphabetical"
                ? "bg-[var(--bg-elevated)] font-medium text-[var(--ink)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            A–Z Index ({articles.length})
          </button>
        </div>

        <Link
          href="/guidelines#category-system"
          className="text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
        >
          How categorization works →
        </Link>
      </div>

      {/* Category Taxonomy Tree View */}
      {view === "categories" ? (
        <div className="grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <section
              key={category.slug}
              className="flex flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-editorial text-xl font-semibold tracking-tight text-[var(--ink)]">
                  <Link
                    href={`/category/${category.slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {category.name}
                  </Link>
                </h2>
                <span className="shrink-0 font-mono-meta text-xs text-[var(--ink-muted)]">
                  {category.count} {category.count === 1 ? "article" : "articles"}
                </span>
              </div>

              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {category.description}
              </p>

              {/* Planned Subcategories */}
              {category.plannedSubcategories.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {category.plannedSubcategories.map((subName) => {
                    const matched = category.subcategories.find((g) => g.name === subName);
                    return (
                      <span
                        key={subName}
                        className={`rounded px-2 py-0.5 font-mono-meta text-[11px] ${
                          matched
                            ? "bg-[var(--accent-soft)] text-[var(--accent)] font-medium"
                            : "bg-[var(--bg-subtle)] text-[var(--ink-muted)]"
                        }`}
                      >
                        {subName}
                        {matched ? ` (${matched.count})` : ""}
                      </span>
                    );
                  })}
                </div>
              )}

              {/* Published Articles inside this Domain */}
              {category.articles.length > 0 && (
                <ul className="mt-4 divide-y divide-[var(--border)]/70 border-t border-[var(--border)] pt-3">
                  {category.articles.map((article) => (
                    <li
                      key={article.slug}
                      className="flex items-baseline justify-between gap-3 py-2 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <Link
                          href={`/article/${article.slug}`}
                          className="font-editorial text-base font-medium text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                        >
                          {article.title}
                        </Link>
                        {article.subcategory && (
                          <span className="ml-2 font-mono-meta text-[11px] text-[var(--ink-muted)]">
                            {article.subcategory}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 font-mono-meta text-[11px] text-[var(--ink-muted)]">
                        {article.sourceCount} sources
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      ) : (
        /* Alphabetical A-Z View */
        <div className="space-y-8">
          <nav
            aria-label="Jump to letter"
            className="flex flex-wrap gap-1 border-b border-[var(--border)] pb-4"
          >
            {alphabet.map((letter) => {
              const hasEntries = availableLetters.has(letter);
              return hasEntries ? (
                <a
                  key={letter}
                  href={`#letter-${letter}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded bg-[var(--accent-soft)] font-mono-meta text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[#faf9f6]"
                >
                  {letter}
                </a>
              ) : (
                <span
                  key={letter}
                  aria-disabled="true"
                  className="inline-flex h-8 w-8 items-center justify-center rounded font-mono-meta text-xs text-[var(--ink-muted)]/40"
                >
                  {letter}
                </span>
              );
            })}
          </nav>

          <div className="space-y-8">
            {groupedByLetter.map(([letter, letterArticles]) => (
              <section key={letter} id={`letter-${letter}`} className="scroll-mt-24">
                <h2 className="font-editorial mb-3 border-b border-[var(--border)] pb-1.5 text-2xl font-semibold text-[var(--ink)]">
                  {letter}
                </h2>

                <ul className="divide-y divide-[var(--border)]">
                  {letterArticles.map((article) => (
                    <li key={article.slug} className="py-3.5 first:pt-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <Link
                              href={`/article/${article.slug}`}
                              className="font-editorial text-xl font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                            >
                              {article.title}
                            </Link>
                            <Link
                              href={`/category/${article.categorySlug}`}
                              className="font-mono-meta text-xs text-[var(--accent)] hover:text-[var(--accent-hover)]"
                            >
                              {article.category}
                              {article.subcategory ? ` / ${article.subcategory}` : ""}
                            </Link>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {article.summary}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-col sm:items-end">
                          <StatusBadge status={article.verificationStatus} />
                          <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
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
