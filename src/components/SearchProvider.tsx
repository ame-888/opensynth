"use client";

import { ArrowRight, BookMarked, FolderOpen, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { searchArticles } from "@/lib/search";
import type { SearchIndexItem } from "@/types/article";

interface SearchContextValue {
  isOpen: boolean;
  openSearch: (initialQuery?: string) => void;
  closeSearch: () => void;
  items: SearchIndexItem[];
}

const SearchContext = createContext<SearchContextValue | null>(null);

export function useSearch() {
  const ctx = useContext(SearchContext);
  if (!ctx) {
    throw new Error("useSearch must be used inside SearchProvider");
  }
  return ctx;
}

interface SearchProviderProps {
  items: SearchIndexItem[];
  children: ReactNode;
}

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return false;
}

export function SearchProvider({ items, children }: SearchProviderProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const openSearch = useCallback((initialQuery?: string) => {
    if (typeof initialQuery === "string") {
      setQuery(initialQuery);
    }
    setActiveIndex(0);
    setIsOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setIsOpen(false);
    setQuery("");
    setActiveIndex(0);
  }, []);

  // Global keyboard shortcuts: `/` and `Ctrl+K` / `Cmd+K`
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setIsOpen((prev) => {
          if (prev) {
            setQuery("");
            setActiveIndex(0);
            return false;
          }
          setActiveIndex(0);
          return true;
        });
        return;
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isOpen &&
        !isEditableElement(event.target)
      ) {
        event.preventDefault();
        setActiveIndex(0);
        setIsOpen(true);
        return;
      }

      if (event.key === "Escape" && isOpen) {
        event.preventDefault();
        closeSearch();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeSearch]);

  // Autofocus search input when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const raf = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(raf);
  }, [isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return items.map((item) => ({
        item,
        score: 0,
        matchedFields: [] as Array<"title" | "category" | "tags" | "summary">,
      }));
    }
    return searchArticles(items, query);
  }, [items, query]);

  const categories = useMemo(() => {
    const map = new Map<string, { name: string; slug: string; count: number }>();
    for (const item of items) {
      const existing = map.get(item.categorySlug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.categorySlug, {
          name: item.category,
          slug: item.categorySlug,
          count: 1,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
  }, [items]);

  const clampedActiveIndex = results.length > 0 ? Math.min(activeIndex, results.length - 1) : 0;

  function navigateToSlug(slug: string) {
    closeSearch();
    router.push(`/article/${slug}`);
  }

  function handleModalKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (event.key === "Enter" && results[clampedActiveIndex]) {
      event.preventDefault();
      navigateToSlug(results[clampedActiveIndex].item.slug);
    }
  }

  return (
    <SearchContext.Provider value={{ isOpen, openSearch, closeSearch, items }}>
      {children}

      {isOpen && (
        <div
          id="search-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search encyclopedia"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSearch();
          }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[10vh] backdrop-blur-[2px] sm:pt-[12vh]"
        >
          <div className="w-full max-w-2xl overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[var(--shadow-lg)]">
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                id="global-search-input"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleModalKeyDown}
                placeholder="Search titles, summaries, categories, or tags..."
                autoComplete="off"
                spellCheck={false}
                className="w-full bg-transparent text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(0);
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="p-1 text-[var(--ink-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search modal"
                className="kbd-key cursor-pointer hover:text-[var(--ink)]"
              >
                ESC
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {!query.trim() && categories.length > 0 && (
                <div className="mb-2 border-b border-[var(--border)] px-2.5 pb-3 pt-1.5">
                  <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Browse categories
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        onClick={closeSearch}
                        className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--link)] hover:underline"
                      >
                        <FolderOpen className="h-3 w-3" aria-hidden="true" />
                        <span>{cat.name}</span>
                        <span className="font-mono-meta text-[10px] text-[var(--ink-muted)]">
                          ({cat.count})
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="px-2.5 py-1.5 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                {query.trim()
                  ? `${results.length} ${results.length === 1 ? "result" : "results"} for "${query.trim()}"`
                  : "Browse entries"}
              </div>

              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="font-editorial text-lg text-[var(--ink)]">
                    No matching entries found
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    Try searching by topic, domain, quality grade, notability tier, or tag.
                  </p>
                </div>
              ) : (
                <ul role="listbox" className="space-y-1">
                  {results.map((result, idx) => {
                    const isSelected = idx === clampedActiveIndex;
                    return (
                      <li key={result.item.slug} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateToSlug(result.item.slug)}
                          className={`flex w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[var(--accent-soft)] text-[var(--ink)]"
                              : "hover:bg-[var(--bg-subtle)]"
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
                            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                              {result.item.summary}
                            </p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono-meta text-[10px] text-[var(--ink-muted)]">
                              <span className="text-[var(--quality-fg)]">{result.item.quality}</span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[var(--notability-fg)]">
                                {result.item.notability}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <BookMarked className="h-3 w-3" aria-hidden="true" />
                                {result.item.sourceCount} sources
                              </span>
                              {result.item.tags.slice(0, 2).map((tag) => (
                                <span key={tag}>#{tag}</span>
                              ))}
                            </div>
                          </div>
                          <ArrowRight
                            className={`mt-1 h-4 w-4 shrink-0 transition-opacity ${
                              isSelected ? "text-[var(--accent)] opacity-100" : "opacity-0"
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

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)]/70 px-4 py-2 text-[11px] text-[var(--ink-muted)]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="kbd-key">↑</kbd>
                  <kbd className="kbd-key">↓</kbd>
                  navigate
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="kbd-key">↵</kbd>
                  open
                </span>
              </div>
              <span className="font-mono-meta">Instant client-side index</span>
            </div>
          </div>
        </div>
      )}
    </SearchContext.Provider>
  );
}
