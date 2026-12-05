"use client";

import { ArrowRight, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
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
      className="relative mx-auto w-full max-w-xl"
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      <div
        className={`flex items-center gap-3 rounded-lg border bg-[var(--bg-elevated)] px-3.5 py-3 transition-colors ${
          isFocused
            ? "border-[var(--accent)] ring-2 ring-[var(--accent-soft)]"
            : "border-[var(--border-strong)] hover:border-[var(--ink-muted)]"
        }`}
      >
        <Search className="h-4.5 w-4.5 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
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
          placeholder="Search articles, categories, or tags..."
          aria-label="Search encyclopedia articles"
          aria-expanded={showDropdown}
          aria-controls="homepage-search-results"
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
        />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
            }}
            aria-label="Clear search query"
            className="rounded p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          <span className="hidden shrink-0 items-center gap-1 sm:flex">
            <kbd className="kbd-key">/</kbd>
          </span>
        )}
      </div>

      {/* Live Dropdown Results */}
      {showDropdown && (
        <div
          id="homepage-search-results"
          role="listbox"
          className="absolute right-0 left-0 z-30 mt-1.5 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-1.5 shadow-[var(--shadow-md)]"
        >
          {results.length === 0 ? (
            <div className="px-4 py-5 text-center text-sm text-[var(--ink-muted)]">
              No entries matched <span className="font-medium text-[var(--ink)]">&ldquo;{query}&rdquo;</span>.
            </div>
          ) : (
            <ul className="space-y-0.5">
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
                      className={`flex w-full items-start justify-between gap-3 rounded-md px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        active ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--bg-subtle)]"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-editorial text-base font-semibold text-[var(--ink)]">
                            {result.item.title}
                          </span>
                          <span className="font-mono-meta text-[11px] text-[var(--accent)]">
                            {result.item.category}
                            {result.item.subcategory ? ` / ${result.item.subcategory}` : ""}
                          </span>
                        </div>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                          {result.item.summary}
                        </p>
                      </div>
                      <ArrowRight
                        className={`mt-1 h-4 w-4 shrink-0 ${
                          active ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
                        }`}
                        aria-hidden="true"
                      />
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
