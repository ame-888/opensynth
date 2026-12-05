"use client";

import { ChevronDown, List } from "lucide-react";
import { useEffect, useState } from "react";
import type { TocItem } from "@/types/article";

interface TableOfContentsProps {
  items: TocItem[];
  hasReferences: boolean;
  variant: "sidebar" | "mobile";
}

export function TableOfContents({ items, hasReferences, variant }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (variant !== "sidebar" || items.length === 0) return;

    const ids = [...items.map((item) => item.id), ...(hasReferences ? ["references"] : [])];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-88px 0px -70% 0px",
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items, hasReferences, variant]);

  if (items.length === 0) return null;

  if (variant === "mobile") {
    return (
      <div className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] xl:hidden">
        <button
          id="mobile-toc-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-toc-panel"
          className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-[var(--ink)] cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>Table of Contents</span>
            <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
              ({items.length})
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 ${
              mobileOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav
            id="mobile-toc-panel"
            aria-label="Table of contents"
            className="border-t border-[var(--border)] px-4 py-3"
          >
            <ol className="space-y-1.5 text-sm">
              {items.map((item) => (
                <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block py-0.5 text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
              {hasReferences && (
                <li className="border-t border-[var(--border)] pt-2 mt-2">
                  <a
                    href="#references"
                    onClick={() => setMobileOpen(false)}
                    className="block py-0.5 font-medium text-[var(--ink-secondary)] hover:text-[var(--accent)] transition-colors"
                  >
                    References
                  </a>
                </li>
              )}
            </ol>
          </nav>
        )}
      </div>
    );
  }

  return (
    <aside
      aria-label="Table of contents"
      className="hidden xl:block"
    >
      <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-3">
        <div className="mb-3 flex items-center gap-2 font-mono-meta text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--ink-muted)]">
          <List className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Contents</span>
        </div>

        <nav className="border-l border-[var(--border)]">
          <ol className="space-y-1">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`-ml-px block border-l-2 py-1 text-[13px] leading-snug transition-colors ${
                      item.level === 3 ? "pl-6" : "pl-3.5"
                    } ${
                      isActive
                        ? "border-[var(--accent)] font-medium text-[var(--accent)]"
                        : "border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}

            {hasReferences && (
              <li className="pt-2 mt-2 border-t border-[var(--border)]/70">
                <a
                  href="#references"
                  onClick={() => setActiveId("references")}
                  className={`-ml-px block border-l-2 py-1 pl-3.5 text-[13px] leading-snug transition-colors ${
                    activeId === "references"
                      ? "border-[var(--accent)] font-medium text-[var(--accent)]"
                      : "border-transparent text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  }`}
                >
                  References
                </a>
              </li>
            )}
          </ol>
        </nav>
      </div>
    </aside>
  );
}
