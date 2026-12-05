"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { NOTABILITY_TIERS, QUALITY_TIERS } from "@/config/classification";
import type { ArticleSummary, SubcategoryGroup } from "@/types/article";

interface CategoryArticleListProps {
  articles: ArticleSummary[];
  subcategories: SubcategoryGroup[];
}

export function CategoryArticleList({ articles, subcategories }: CategoryArticleListProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [selectedQuality, setSelectedQuality] = useState<string>("all");
  const [selectedNotability, setSelectedNotability] = useState<string>("all");

  const availableQuality = useMemo(() => {
    const slugs = new Set(articles.map((a) => a.qualitySlug));
    return QUALITY_TIERS.filter((tier) => slugs.has(tier.slug));
  }, [articles]);

  const availableNotability = useMemo(() => {
    const slugs = new Set(articles.map((a) => a.notabilitySlug));
    return NOTABILITY_TIERS.filter((tier) => slugs.has(tier.slug));
  }, [articles]);

  const visibleArticles = useMemo(() => {
    return articles.filter((article) => {
      if (selectedSlug !== "all" && (article.subcategorySlug || "general") !== selectedSlug) {
        return false;
      }
      if (selectedQuality !== "all" && article.qualitySlug !== selectedQuality) {
        return false;
      }
      if (selectedNotability !== "all" && article.notabilitySlug !== selectedNotability) {
        return false;
      }
      return true;
    });
  }, [articles, selectedSlug, selectedQuality, selectedNotability]);

  const hasActiveFilters =
    selectedSlug !== "all" || selectedQuality !== "all" || selectedNotability !== "all";

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 border-b border-[var(--border)] pb-4">
        {subcategories.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter by subcategory"
            className="flex flex-wrap items-center gap-2 text-xs"
          >
            <span className="font-semibold text-[var(--ink-secondary)]">Subcategory:</span>
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "all"}
              onClick={() => setSelectedSlug("all")}
              className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                selectedSlug === "all"
                  ? "border-[var(--link)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--link)] hover:underline"
              }`}
            >
              All ({articles.length})
            </button>

            {subcategories.map((sub) => {
              const active = selectedSlug === sub.slug;
              return (
                <button
                  key={sub.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSlug(sub.slug)}
                  className={`border px-2.5 py-1 transition-colors cursor-pointer ${
                    active
                      ? "border-[var(--link)] bg-[var(--accent-soft)] font-semibold text-[var(--ink)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--link)] hover:underline"
                  }`}
                >
                  {sub.name} ({sub.count})
                </button>
              );
            })}
          </div>
        )}

        {(availableQuality.length > 1 || availableNotability.length > 1) && (
          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--ink-secondary)]">
            {availableQuality.length > 1 && (
              <label className="inline-flex items-center gap-1.5">
                <span className="font-semibold">Quality:</span>
                <select
                  id="category-quality-filter"
                  value={selectedQuality}
                  onChange={(e) => setSelectedQuality(e.target.value)}
                  className="rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] px-2 py-1 text-xs text-[var(--ink)] focus:border-[var(--link)] focus:outline-none"
                >
                  <option value="all">All grades</option>
                  {availableQuality.map((tier) => (
                    <option key={tier.slug} value={tier.slug}>
                      {tier.name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {availableNotability.length > 1 && (
              <label className="inline-flex items-center gap-1.5">
                <span className="font-semibold">Notability:</span>
                <select
                  id="category-notability-filter"
                  value={selectedNotability}
                  onChange={(e) => setSelectedNotability(e.target.value)}
                  className="rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] px-2 py-1 text-xs text-[var(--ink)] focus:border-[var(--link)] focus:outline-none"
                >
                  <option value="all">All tiers</option>
                  {availableNotability.map((tier) => (
                    <option key={tier.slug} value={tier.slug}>
                      {tier.name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSlug("all");
                  setSelectedQuality("all");
                  setSelectedNotability("all");
                }}
                className="text-[var(--link)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        )}
      </div>

      {visibleArticles.length === 0 ? (
        <div className="border border-[var(--border)] bg-[var(--bg-subtle)] p-6 text-sm text-[var(--ink-secondary)]">
          No entries match the current combination of filters.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
