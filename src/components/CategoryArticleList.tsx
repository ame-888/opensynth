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
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedSlug === "all"}
            onClick={() => setSelectedSlug("all")}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
              selectedSlug === "all"
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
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
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {sub.name} ({sub.count})
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleArticles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
