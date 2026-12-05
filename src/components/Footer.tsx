import Link from "next/link";
import { BookOpen, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

interface FooterProps {
  articleCount: number;
  categoryCount: number;
}

export function Footer({ articleCount, categoryCount }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--bg-subtle)]/55">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span className="font-editorial text-lg font-semibold tracking-tight">
                {SITE_CONFIG.title}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              A solo-authored, read-only, AI-accelerated online encyclopedia published via Git.
              Every entry is transparently labeled and anchored to numbered external sources.
            </p>
            <p className="font-mono-meta text-xs text-[var(--ink-muted)]">
              {articleCount} {articleCount === 1 ? "article" : "articles"} · {categoryCount}{" "}
              {categoryCount === 1 ? "category" : "categories"} · Edited by @{SITE_CONFIG.author}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-[var(--ink-secondary)]"
          >
            <Link href="/" className="hover:text-[var(--accent)] transition-colors">
              Home
            </Link>
            <Link href="/categories" className="hover:text-[var(--accent)] transition-colors">
              Categories &amp; A–Z
            </Link>
            <Link href="/about" className="hover:text-[var(--accent)] transition-colors">
              About &amp; Manifesto
            </Link>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
