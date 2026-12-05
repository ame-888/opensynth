import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

interface FooterProps {
  articleCount: number;
  categoryCount: number;
}

export function Footer({ articleCount, categoryCount }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <span className="font-editorial text-base font-semibold text-[var(--ink)]">
            {SITE_CONFIG.title}
          </span>
          <span className="mx-2 text-[var(--border-strong)]">·</span>
          <span className="font-mono-meta text-xs">
            {articleCount} {articleCount === 1 ? "article" : "articles"} · {categoryCount}{" "}
            categories · Solo-edited by @{SITE_CONFIG.author}
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <Link href="/categories" className="hover:text-[var(--accent)] transition-colors">
            Categories &amp; A–Z
          </Link>
          <Link href="/guidelines" className="hover:text-[var(--accent)] transition-colors">
            Editorial Guidelines
          </Link>
          <Link href="/about" className="hover:text-[var(--accent)] transition-colors">
            About
          </Link>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
