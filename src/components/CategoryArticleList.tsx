"use client";

import { useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import type { ArticleSummary, SubcategoryGroup } from "@/types/article";

interface CategoryArticleListProps {
  articles: ArticleSummary[];
  subcategories: SubcategoryGroup[];
}

export function CategoryArticleList({ articles, subcategories }: CategoryArticleListProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  const visibleArticles =
    selectedSlug === "all"
      ? articles
      : articles.filter((article) => (article.subcategorySlug || "general") === selectedSlug);

  return (
    <div>
      {subcategories.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter by subcategory"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs"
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

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleArticles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
