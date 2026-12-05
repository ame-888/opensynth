import Link from "next/link";
import { ArrowUpRight, BookMarked, Calendar } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import type { ArticleSummary } from "@/types/article";

interface ArticleCardProps {
  article: ArticleSummary;
  compact?: boolean;
}

export function ArticleCard({ article, compact = false }: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-md)]">
      {!compact && article.infoboxImage && (
        <Link
          href={`/article/${article.slug}`}
          className="relative block aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]"
          tabIndex={-1}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.infoboxImage}
            alt={article.infoboxImageAlt || article.title}
            loading="lazy"
            className="editorial-plate-img h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <Link
            href={`/category/${article.categorySlug}`}
            className="font-mono-meta text-[11px] font-medium uppercase tracking-wider text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            {article.category}
          </Link>
          <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h3 className="font-editorial text-xl font-semibold leading-snug tracking-tight text-[var(--ink)]">
          <Link
            href={`/article/${article.slug}`}
            className="inline-flex items-baseline gap-1.5 group-hover:text-[var(--accent)] transition-colors"
          >
            <span>{article.title}</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 translate-y-0.5 opacity-0 transition-all duration-150 group-hover:opacity-100"
              aria-hidden="true"
            />
          </Link>
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
          {article.summary}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3.5">
          <StatusBadge status={article.verificationStatus} />

          <div className="flex items-center gap-3 font-mono-meta text-[11px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1" title="Last updated">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {formatDate(article.lastUpdated)}
            </span>
            <span className="inline-flex items-center gap-1" title="Cited sources">
              <BookMarked className="h-3 w-3" aria-hidden="true" />
              {article.sourceCount} {article.sourceCount === 1 ? "source" : "sources"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
