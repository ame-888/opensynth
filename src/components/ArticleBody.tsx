"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { formatDate, getHostname } from "@/lib/format";
import type { ArticleReference } from "@/types/article";

interface ArticleBodyProps {
  html: string;
  references: ArticleReference[];
}

interface HoveredCitation {
  ref: ArticleReference;
  top: number;
  left: number;
}

export function ArticleBody({ html, references }: ArticleBodyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<HoveredCitation | null>(null);
  const hideTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const refMap = new Map<number, ArticleReference>();
    for (const ref of references) {
      refMap.set(ref.index, ref);
    }

    function clearHideTimer() {
      if (hideTimerRef.current !== null) {
        window.clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }
    }

    function scheduleHide() {
      clearHideTimer();
      hideTimerRef.current = window.setTimeout(() => {
        setHovered(null);
      }, 180);
    }

    function showForLink(link: HTMLAnchorElement) {
      const idx = Number(link.dataset.refIndex);
      const ref = refMap.get(idx);
      if (!ref || !container) return;

      clearHideTimer();
      const linkRect = link.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const popoverWidth = 300;
      const rawLeft = linkRect.left - containerRect.left;
      const maxLeft = Math.max(0, containerRect.width - popoverWidth);

      setHovered({
        ref,
        top: linkRect.bottom - containerRect.top + 8,
        left: Math.min(Math.max(0, rawLeft - 24), maxLeft),
      });
    }

    function handleMouseOver(event: MouseEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a.citation-link"
      );
      if (target) {
        showForLink(target);
      }
    }

    function handleMouseOut(event: MouseEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a.citation-link"
      );
      if (target) {
        scheduleHide();
      }
    }

    function handleFocusIn(event: FocusEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a.citation-link"
      );
      if (target) {
        showForLink(target);
      }
    }

    function handleFocusOut(event: FocusEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a.citation-link"
      );
      if (target) {
        scheduleHide();
      }
    }

    function handleClick(event: MouseEvent) {
      const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        "a.citation-link"
      );
      if (!target) return;

      const idx = target.dataset.refIndex;
      if (!idx) return;
      const refEl = document.getElementById(`ref-${idx}`);
      if (refEl) {
        refEl.dataset.highlighted = "true";
        window.setTimeout(() => {
          delete refEl.dataset.highlighted;
        }, 2200);
      }
      setHovered(null);
    }

    container.addEventListener("mouseover", handleMouseOver);
    container.addEventListener("mouseout", handleMouseOut);
    container.addEventListener("focusin", handleFocusIn);
    container.addEventListener("focusout", handleFocusOut);
    container.addEventListener("click", handleClick);

    return () => {
      clearHideTimer();
      container.removeEventListener("mouseover", handleMouseOver);
      container.removeEventListener("mouseout", handleMouseOut);
      container.removeEventListener("focusin", handleFocusIn);
      container.removeEventListener("focusout", handleFocusOut);
      container.removeEventListener("click", handleClick);
    };
  }, [references]);

  return (
    <div ref={containerRef} className="relative">
      <div
        className="article-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      {hovered && (
        <div
          role="tooltip"
          onMouseEnter={() => {
            if (hideTimerRef.current !== null) {
              window.clearTimeout(hideTimerRef.current);
              hideTimerRef.current = null;
            }
          }}
          onMouseLeave={() => setHovered(null)}
          style={{ top: hovered.top, left: hovered.left }}
          className="absolute z-30 w-[300px] rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-xs shadow-[var(--shadow-lg)]"
        >
          <div className="mb-1 flex items-center justify-between gap-2 font-mono-meta text-[10px] uppercase tracking-wider text-[var(--accent)]">
            <span>Reference [{hovered.ref.index}]</span>
            {hovered.ref.date && (
              <span className="text-[var(--ink-muted)]">{formatDate(hovered.ref.date)}</span>
            )}
          </div>
          <p className="font-medium leading-snug text-[var(--ink)]">{hovered.ref.title}</p>
          {hovered.ref.url && (
            <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2">
              <span className="truncate font-mono-meta text-[11px] text-[var(--ink-muted)]">
                {hovered.ref.publisher || getHostname(hovered.ref.url)}
              </span>
              <a
                href={hovered.ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
              >
                <span>Source</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
