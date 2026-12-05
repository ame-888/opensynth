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
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          id="nav-brand-link"
          href="/"
          className="flex shrink-0 items-center gap-2 text-[var(--ink)] hover:text-[var(--accent)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <BookOpen className="h-4.5 w-4.5 text-[var(--accent)]" aria-hidden="true" />
          <span className="font-editorial text-xl font-semibold leading-none tracking-tight">
            {SITE_CONFIG.title}
          </span>
        </Link>

        {/* Desktop Search Trigger */}
        <button
          id="navbar-search-trigger"
          type="button"
          onClick={() => openSearch()}
          aria-label="Search encyclopedia (Shortcut: / or Ctrl+K)"
          className="hidden max-w-xs flex-1 items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-secondary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:flex cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">Search...</span>
          </span>
          <kbd className="kbd-key">/</kbd>
        </button>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            id="navbar-search-trigger-mobile"
            type="button"
            onClick={() => openSearch()}
            aria-label="Search encyclopedia"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)] md:hidden cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 sm:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                id={link.id}
                href={link.href}
                className={`rounded-md px-2.5 py-1.5 text-sm transition-colors ${
                  link.active
                    ? "font-medium text-[var(--accent)] bg-[var(--accent-soft)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle />
        </div>
      </div>

      {/* Clean single-line mobile navigation strip (zero horizontal overflow on narrow screens) */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center justify-center gap-1 border-t border-[var(--border)]/75 px-3 py-1.5 sm:hidden"
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-md px-3 py-1 text-xs transition-colors ${
              link.active
                ? "font-medium text-[var(--accent)] bg-[var(--accent-soft)]"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
