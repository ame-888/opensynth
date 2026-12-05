"use client";

import { BookOpen, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSearch } from "@/components/SearchProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_CONFIG } from "@/config/site";

export function Header() {
  const pathname = usePathname();
  const { openSearch } = useSearch();

  const isBrowseActive = pathname === "/categories" || pathname.startsWith("/category/");
  const isAboutActive = pathname === "/about";

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          id="nav-brand-link"
          href="/"
          className="group flex min-w-0 shrink-0 items-center gap-2 text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:gap-2.5"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[#faf9f6] shadow-[var(--shadow-sm)] transition-transform duration-150 group-hover:scale-[1.03] sm:h-8 sm:w-8">
            <BookOpen className="h-4 w-4 sm:h-4.5 sm:w-4.5" aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-editorial text-lg font-semibold leading-none tracking-tight sm:text-xl">
              {SITE_CONFIG.title}
            </span>
            <span className="mt-0.5 hidden font-mono-meta text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)] sm:inline">
              AI-Accelerated Reference
            </span>
          </span>
        </Link>

        {/* Center/Right Search Trigger */}
        <button
          id="navbar-search-trigger"
          type="button"
          onClick={() => openSearch()}
          aria-label="Search encyclopedia (Shortcut: / or Ctrl+K)"
          className="hidden max-w-sm flex-1 items-center justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--ink-muted)] shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:flex cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">Search encyclopedia...</span>
          </span>
          <span className="flex shrink-0 items-center gap-1">
            <kbd className="kbd-key">/</kbd>
            <kbd className="kbd-key">⌘K</kbd>
          </span>
        </button>

        {/* Navigation & Theme Toggle */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            id="navbar-search-trigger-mobile"
            type="button"
            onClick={() => openSearch()}
            aria-label="Search encyclopedia"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] sm:h-9 sm:w-9 md:hidden cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <nav aria-label="Primary navigation" className="flex items-center gap-0.5 sm:gap-1">
            <Link
              id="nav-categories-link"
              href="/categories"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                isBrowseActive
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
              }`}
            >
              Categories
            </Link>
            <Link
              id="nav-about-link"
              href="/about"
              className={`rounded-lg px-2 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                isAboutActive
                  ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]"
              }`}
            >
              About
            </Link>
          </nav>

          <div className="mx-1 hidden h-5 w-px bg-[var(--border)] sm:block" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
