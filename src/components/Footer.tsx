import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

interface FooterProps {
  articleCount: number;
  categoryCount: number;
}

export function Footer({ articleCount, categoryCount }: FooterProps) {
  return (
    <footer className="mt-14 border-t border-[var(--border-strong)]/60 bg-[var(--bg-subtle)]">
      <div className="mx-auto max-w-[1280px] px-4 py-6 text-xs text-[var(--ink-secondary)] sm:px-6 lg:px-8">
        <p>
          <strong className="font-semibold text-[var(--ink)]">{SITE_CONFIG.title}</strong> is a
          solo-authored, read-only, AI-accelerated encyclopedia edited by @{SITE_CONFIG.author}.{" "}
          Currently indexing {articleCount} {articleCount === 1 ? "article" : "articles"} across{" "}
          {categoryCount} categories.
        </p>

        <nav aria-label="Footer navigation" className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
          <Link href="/" className="text-[var(--link)] hover:underline">
            Main page
          </Link>
          <Link href="/categories" className="text-[var(--link)] hover:underline">
            Categories &amp; A–Z index
          </Link>
          <Link href="/guidelines" className="text-[var(--link)] hover:underline">
            Editorial Guidelines
          </Link>
          <Link href="/about" className="text-[var(--link)] hover:underline">
            About {SITE_CONFIG.title}
          </Link>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--link)] hover:underline"
          >
            GitHub repository
          </a>
        </nav>
      </div>
    </footer>
  );
}
