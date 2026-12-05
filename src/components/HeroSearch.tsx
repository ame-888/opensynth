"use client";

import { Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import { searchArticles } from "@/lib/search";
import type { SearchIndexItem } from "@/types/article";

interface HeroSearchProps {
  items: SearchIndexItem[];
}

export function HeroSearch({ items }: HeroSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchArticles(items, query).slice(0, 6);
  }, [items, query]);

  const showDropdown = isFocused && query.trim().length > 0;
  const clampedActive = results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  function goToArticle(slug: string) {
    setIsFocused(false);
    router.push(`/article/${slug}`);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!showDropdown) return;
    if (event.key === "ArrowDown" && results.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === "Enter" && results[clampedActive]) {
      event.preventDefault();
      goToArticle(results[clampedActive].item.slug);
    } else if (event.key === "Escape") {
      setIsFocused(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <div
        className={`flex items-center gap-2.5 rounded-[2px] border bg-[var(--bg)] px-3 py-2 transition-colors ${
          isFocused
            ? "border-[var(--link)] ring-1 ring-[var(--link)]"
            : "border-[var(--border-strong)]"
        }`}
      >
        <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
        <input
          id="homepage-search-input"
          type="search"
          role="combobox"
          aria-autocomplete="list"
          value={query}
          onFocus={() => setIsFocused(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setIsFocused(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={`Search ${SITE_CONFIG.title} articles, categories, or tags...`}
          aria-label={`Search ${SITE_CONFIG.title}`}
          aria-expanded={showDropdown}
          aria-controls="homepage-search-results"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
            }}
            aria-label="Clear search query"
            className="p-0.5 text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <kbd className="kbd-key hidden sm:inline">/</kbd>
        )}
      </div>

      {/* Live Dropdown Results */}
      {showDropdown && (
        <div
          id="homepage-search-results"
          role="listbox"
          className="absolute right-0 left-0 z-30 mt-1 overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-md)]"
        >
          {results.length === 0 ? (
            <div className="px-3.5 py-4 text-sm text-[var(--ink-muted)]">
              No articles matched <strong className="text-[var(--ink)]">&ldquo;{query}&rdquo;</strong>.
            </div>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {results.map((result, index) => {
                const active = index === clampedActive;
                return (
                  <li key={result.item.slug} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        goToArticle(result.item.slug);
                      }}
                      className={`block w-full px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        active ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-semibold text-[var(--link)]">
                          {result.item.title}
                        </span>
                        <span className="text-xs text-[var(--ink-muted)]">
                          {result.item.category}
                          {result.item.subcategory ? ` / ${result.item.subcategory}` : ""}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                        {result.item.summary}
                      </p>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
