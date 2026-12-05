"use client";

import { ChevronDown } from "lucide-react";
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
        rootMargin: "-72px 0px -70% 0px",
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
      <div className="mb-5 border border-[var(--border-strong)] bg-[var(--bg-subtle)] xl:hidden">
        <button
          id="mobile-toc-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-toc-panel"
          className="flex w-full items-center justify-between px-3.5 py-2 text-left text-sm font-semibold text-[var(--ink)] cursor-pointer"
        >
          <span>
            Contents{" "}
            <span className="font-normal text-xs text-[var(--ink-muted)]">({items.length})</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-[var(--ink-muted)] transition-transform ${
              mobileOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {mobileOpen && (
          <nav
            id="mobile-toc-panel"
            aria-label="Table of contents"
            className="border-t border-[var(--border)] px-3.5 py-2.5"
          >
            <ol className="space-y-1 text-sm">
              {items.map((item) => (
                <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block py-0.5 text-[var(--link)] hover:underline"
                  >
                    {item.text}
                  </a>
                </li>
              ))}
              {hasReferences && (
                <li className="pt-1">
                  <a
                    href="#references"
                    onClick={() => setMobileOpen(false)}
                    className="block py-0.5 text-[var(--link)] hover:underline"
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
    <aside aria-label="Contents" className="hidden xl:block">
      <div className="sticky top-18 max-h-[calc(100vh-5.5rem)] overflow-y-auto pr-3">
        <div className="mb-2.5 border-b border-[var(--border)] pb-1.5 text-xs font-bold text-[var(--ink)]">
          Contents
        </div>

        <nav>
          <ol className="space-y-1 text-[13px] leading-snug">
            <li>
              <a
                href="#top"
                className="block py-0.5 font-semibold text-[var(--ink)] hover:underline"
              >
                (Top)
              </a>
            </li>
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className={item.level === 3 ? "pl-3.5" : ""}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`block py-0.5 transition-colors ${
                      isActive
                        ? "font-bold text-[var(--ink)]"
                        : "text-[var(--link)] hover:underline"
                    }`}
                  >
                    {item.text}
                  </a>
                </li>
              );
            })}

            {hasReferences && (
              <li>
                <a
                  href="#references"
                  onClick={() => setActiveId("references")}
                  className={`block py-0.5 transition-colors ${
                    activeId === "references"
                      ? "font-bold text-[var(--ink)]"
                      : "text-[var(--link)] hover:underline"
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
