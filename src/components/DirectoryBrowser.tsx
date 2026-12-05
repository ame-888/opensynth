"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ClassificationTag } from "@/components/ClassificationTag";
import type { ArticleSummary, CategoryInfo, TierGroup } from "@/types/article";

type DirectoryView = "domains" | "quality" | "notability" | "alphabetical";

const ROMAN_NUMERALS: Record<number, string> = {
  1: "I",
  2: "II",
  3: "III",
  4: "IV",
  5: "V",
  6: "VI",
};

interface DirectoryBrowserProps {
  categories: CategoryInfo[];
  qualityGroups: TierGroup[];
  notabilityGroups: TierGroup[];
  articles: ArticleSummary[];
}

function parseViewParam(value: string | null): DirectoryView {
  if (value === "quality" || value === "notability" || value === "alphabetical" || value === "domains") {
    return value;
  }
  return "domains";
}

export function DirectoryBrowser({
  categories,
  qualityGroups,
  notabilityGroups,
  articles,
}: DirectoryBrowserProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const view = parseViewParam(searchParams.get("view"));
  const tierParam = searchParams.get("tier") || "all";

  const [azQualityFilter, setAzQualityFilter] = useState<string>("all");
  const [azNotabilityFilter, setAzNotabilityFilter] = useState<string>("all");

  function setViewAndTier(nextView: DirectoryView, nextTier?: string) {
    const params = new URLSearchParams();
    if (nextView !== "domains") {
      params.set("view", nextView);
    }
    if (nextTier && nextTier !== "all") {
      params.set("tier", nextTier);
    }
    const queryString = params.toString();
    router.replace(queryString ? `/categories?${queryString}` : "/categories", { scroll: false });
  }

  const activeQualityGroups = useMemo(() => {
    if (view !== "quality" || tierParam === "all") return qualityGroups;
    const matched = qualityGroups.filter((group) => group.slug === tierParam);
    return matched.length > 0 ? matched : qualityGroups;
  }, [qualityGroups, view, tierParam]);

  const activeNotabilityGroups = useMemo(() => {
    if (view !== "notability" || tierParam === "all") return notabilityGroups;
    const matched = notabilityGroups.filter((group) => group.slug === tierParam);
    return matched.length > 0 ? matched : notabilityGroups;
  }, [notabilityGroups, view, tierParam]);

  const filteredAzArticles = useMemo(() => {
    return articles.filter((article) => {
      if (azQualityFilter !== "all" && article.qualitySlug !== azQualityFilter) return false;
      if (azNotabilityFilter !== "all" && article.notabilitySlug !== azNotabilityFilter) return false;
      return true;
    });
  }, [articles, azQualityFilter, azNotabilityFilter]);

  const groupedByLetter = useMemo(() => {
    const sorted = [...filteredAzArticles].sort((a, b) => a.title.localeCompare(b.title));
    const map = new Map<string, ArticleSummary[]>();

    for (const article of sorted) {
      const firstChar = article.title.trim().charAt(0).toUpperCase();
      const letter = /^[A-Z]$/.test(firstChar) ? firstChar : "#";
      const list = map.get(letter) ?? [];
      list.push(article);
      map.set(letter, list);
    }

    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredAzArticles]);

  const availableLetters = useMemo(
    () => new Set(groupedByLetter.map(([letter]) => letter)),
    [groupedByLetter]
  );

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  const tabs: Array<{ id: string; key: DirectoryView; label: string }> = [
    { id: "directory-tab-domains", key: "domains", label: `Domains (${categories.length})` },
    { id: "directory-tab-quality", key: "quality", label: `Quality (${qualityGroups.length})` },
    { id: "directory-tab-notability", key: "notability", label: `Notability (${notabilityGroups.length})` },
    { id: "directory-tab-alphabetical", key: "alphabetical", label: `A–Z index (${articles.length})` },
  ];

  return (
    <div>
      {/* Wikipedia-style underline tabs */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-strong)]">
        <div
          role="tablist"
          aria-label="Directory view mode"
          className="-mb-px flex flex-wrap items-center gap-1"
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              id={tab.id}
              type="button"
              role="tab"
              aria-selected={view === tab.key}
              onClick={() => setViewAndTier(tab.key)}
              className={`border-b-2 px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                view === tab.key
                  ? "border-[var(--link)] font-semibold text-[var(--ink)]"
                  : "border-transparent text-[var(--link)] hover:underline"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          href="/guidelines#classification"
          className="pb-2 text-xs text-[var(--link)] hover:underline"
        >
          Classification guide
        </Link>
      </div>

      {/* 1. Domains Tree View */}
      {view === "domains" && (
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
      )}

      {/* 2. Quality View (5 Tiers) */}
      {view === "quality" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Quality grade:</span>
            <button
              type="button"
              onClick={() => setViewAndTier("quality")}
              className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                tierParam === "all"
                  ? "border-[var(--link)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--link)] hover:underline"
              }`}
            >
              All grades ({articles.length})
            </button>
            {qualityGroups.map((group) => {
              const active = tierParam === group.slug;
              return (
                <button
                  key={group.slug}
                  type="button"
                  onClick={() => setViewAndTier("quality", group.slug)}
                  className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--link)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--link)] hover:underline"
                  }`}
                >
                  {group.name} ({group.count})
                </button>
              );
            })}
          </div>

          <div className="space-y-5">
            {activeQualityGroups.map((group) => (
              <section
                key={group.slug}
                id={`quality-${group.slug}`}
                className="border border-[var(--portal-amber-border)] bg-[var(--bg)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--portal-amber-border)] bg-[var(--portal-amber-bg)] px-4 py-2.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-[var(--quality-fg)]">
                      Grade {ROMAN_NUMERALS[group.rank]}
                    </span>
                    <h2 className="font-editorial text-xl font-semibold text-[var(--ink)]">
                      {group.name}
                    </h2>
                    <span className="text-xs text-[var(--ink-secondary)]">— {group.tagline}</span>
                  </div>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {group.count} {group.count === 1 ? "article" : "articles"}
                  </span>
                </div>

                <div className="px-4 py-3">
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {group.description}
                  </p>

                  {group.articles.length === 0 ? (
                    <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-muted)]">
                      No articles currently sit at the {group.name} grade.
                    </p>
                  ) : (
                    <ul className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                      {group.articles.map((article) => (
                        <li key={article.slug} className="py-3 first:pt-3 last:pb-1">
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <Link
                                  href={`/article/${article.slug}`}
                                  className="font-editorial text-base font-semibold text-[var(--link)] hover:underline"
                                >
                                  {article.title}
                                </Link>
                                <span className="text-xs text-[var(--ink-muted)]">
                                  <Link
                                    href={`/category/${article.categorySlug}`}
                                    className="text-[var(--link)] hover:underline"
                                  >
                                    {article.category}
                                  </Link>
                                  {article.subcategory ? ` / ${article.subcategory}` : ""}
                                </span>
                              </div>
                              <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                {article.summary}
                              </p>
                            </div>
                            <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                              <ClassificationTag
                                axis="notability"
                                name={article.notability}
                                slug={article.notabilitySlug}
                                linked
                              />
                              <span>
                                {article.sourceCount}{" "}
                                {article.sourceCount === 1 ? "source" : "sources"}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* 3. Notability View (6 Tiers) */}
      {view === "notability" && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-[var(--ink-secondary)]">Notability tier:</span>
            <button
              type="button"
              onClick={() => setViewAndTier("notability")}
              className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                tierParam === "all"
                  ? "border-[var(--link)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--link)] hover:underline"
              }`}
            >
              All tiers ({articles.length})
            </button>
            {notabilityGroups.map((group) => {
              const active = tierParam === group.slug;
              return (
                <button
                  key={group.slug}
                  type="button"
                  onClick={() => setViewAndTier("notability", group.slug)}
                  className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--link)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--link)] hover:underline"
                  }`}
                >
                  {group.name} ({group.count})
                </button>
              );
            })}
          </div>

          <div className="space-y-5">
            {activeNotabilityGroups.map((group) => (
              <section
                key={group.slug}
                id={`notability-${group.slug}`}
                className="border border-[var(--portal-slate-border)] bg-[var(--bg)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--portal-slate-border)] bg-[var(--portal-slate-bg)] px-4 py-2.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-[var(--notability-fg)]">
                      Tier {ROMAN_NUMERALS[group.rank]}
                    </span>
                    <h2 className="font-editorial text-xl font-semibold text-[var(--ink)]">
                      {group.name}
                    </h2>
                    <span className="text-xs text-[var(--ink-secondary)]">— {group.tagline}</span>
                  </div>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {group.count} {group.count === 1 ? "article" : "articles"}
                  </span>
                </div>

                <div className="px-4 py-3">
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {group.description}
                  </p>

                  {group.articles.length === 0 ? (
                    <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs text-[var(--ink-muted)]">
                      No articles currently sit in the {group.name} tier.
                    </p>
                  ) : (
                    <ul className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                      {group.articles.map((article) => (
                        <li key={article.slug} className="py-3 first:pt-3 last:pb-1">
                          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <Link
                                  href={`/article/${article.slug}`}
                                  className="font-editorial text-base font-semibold text-[var(--link)] hover:underline"
                                >
                                  {article.title}
                                </Link>
                                <span className="text-xs text-[var(--ink-muted)]">
                                  <Link
                                    href={`/category/${article.categorySlug}`}
                                    className="text-[var(--link)] hover:underline"
                                  >
                                    {article.category}
                                  </Link>
                                  {article.subcategory ? ` / ${article.subcategory}` : ""}
                                </span>
                              </div>
                              <p className="mt-0.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                                {article.summary}
                              </p>
                            </div>
                            <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs text-[var(--ink-muted)]">
                              <ClassificationTag
                                axis="quality"
                                name={article.quality}
                                slug={article.qualitySlug}
                                linked
                              />
                              <span>
                                {article.sourceCount}{" "}
                                {article.sourceCount === 1 ? "source" : "sources"}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}

      {/* 4. Alphabetical A-Z View */}
      {view === "alphabetical" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-3 py-2 text-xs">
            <nav aria-label="Jump to letter" className="flex flex-wrap gap-0.5">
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

            <div className="flex flex-wrap items-center gap-2.5 text-[var(--ink-secondary)]">
              <label className="inline-flex items-center gap-1.5">
                <span className="font-semibold">Quality:</span>
                <select
                  id="az-quality-filter"
                  value={azQualityFilter}
                  onChange={(e) => setAzQualityFilter(e.target.value)}
                  className="rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] px-2 py-1 text-xs text-[var(--ink)] focus:border-[var(--link)] focus:outline-none"
                >
                  <option value="all">All</option>
                  {qualityGroups.map((group) => (
                    <option key={group.slug} value={group.slug}>
                      {group.name} ({group.count})
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-1.5">
                <span className="font-semibold">Notability:</span>
                <select
                  id="az-notability-filter"
                  value={azNotabilityFilter}
                  onChange={(e) => setAzNotabilityFilter(e.target.value)}
                  className="rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] px-2 py-1 text-xs text-[var(--ink)] focus:border-[var(--link)] focus:outline-none"
                >
                  <option value="all">All</option>
                  {notabilityGroups.map((group) => (
                    <option key={group.slug} value={group.slug}>
                      {group.name} ({group.count})
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {groupedByLetter.length === 0 ? (
            <div className="border border-[var(--border)] bg-[var(--bg-subtle)] p-6 text-sm text-[var(--ink-secondary)]">
              No articles match the selected quality and notability filters.
            </div>
          ) : (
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

                          <div className="flex shrink-0 flex-wrap items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                            <ClassificationTag
                              axis="quality"
                              name={article.quality}
                              slug={article.qualitySlug}
                              linked
                            />
                            <ClassificationTag
                              axis="notability"
                              name={article.notability}
                              slug={article.notabilitySlug}
                              linked
                            />
                            <span className="ml-1">
                              {article.sourceCount}{" "}
                              {article.sourceCount === 1 ? "source" : "sources"}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
