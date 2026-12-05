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
  const isGuidelinesActive = pathname === "/guidelines";
  const isAboutActive = pathname === "/about";

  const navLinks = [
    { id: "nav-categories-link", href: "/categories", label: "Categories", active: isBrowseActive },
    { id: "nav-guidelines-link", href: "/guidelines", label: "Guidelines", active: isGuidelinesActive },
    { id: "nav-about-link", href: "/about", label: "About", active: isAboutActive },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-strong)]/60 bg-[var(--bg)]">
      <div className="mx-auto flex h-13 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          id="nav-brand-link"
          href="/"
          className="flex shrink-0 items-center gap-2 text-[var(--ink)] hover:text-[var(--link)] transition-colors"
        >
          <BookOpen className="h-4.5 w-4.5 text-[var(--ink-secondary)]" aria-hidden="true" />
          <span className="font-editorial text-[1.35rem] font-normal leading-none tracking-[-0.01em]">
            {SITE_CONFIG.title}
          </span>
        </Link>

        {/* Wikipedia-style rectangular search bar trigger */}
        <button
          id="navbar-search-trigger"
          type="button"
          onClick={() => openSearch()}
          aria-label={`Search ${SITE_CONFIG.title} (Shortcut: / or Ctrl+K)`}
          className="hidden max-w-md flex-1 items-center justify-between gap-2 rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink-muted)] hover:border-[var(--link)] focus-visible:outline-2 focus-visible:outline-[var(--link)] md:flex cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Search {SITE_CONFIG.title}</span>
          </span>
          <kbd className="kbd-key">/</kbd>
        </button>

        {/* Flat Wikipedia navigation links + Theme Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            id="navbar-search-trigger-mobile"
            type="button"
            onClick={() => openSearch()}
            aria-label={`Search ${SITE_CONFIG.title}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)] md:hidden cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          <nav aria-label="Primary navigation" className="hidden items-center gap-4 sm:flex mr-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                id={link.id}
                href={link.href}
                className={`text-sm transition-colors ${
                  link.active
                    ? "font-semibold text-[var(--ink)] underline underline-offset-4 decoration-[var(--link)] decoration-2"
                    : "text-[var(--link)] hover:underline underline-offset-2"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>

      {/* Compact single-line mobile nav strip */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-center gap-5 border-t border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1.5 sm:hidden"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-xs ${
              link.active
                ? "font-semibold text-[var(--ink)] underline underline-offset-4"
                : "text-[var(--link)] hover:underline"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
