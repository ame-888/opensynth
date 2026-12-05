import Link from "next/link";
import { StatusBadge } from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";
import type { ArticleSummary } from "@/types/article";

interface ArticleCardProps {
  article: ArticleSummary;
  compact?: boolean;
}

export function ArticleCard({ article, compact = false }: ArticleCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)]">
      <div className="mb-2 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-mono-meta text-[11px] text-[var(--ink-muted)]">
        <Link
          href={`/category/${article.categorySlug}`}
          className="text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
        >
          {article.category}
        </Link>
        {article.subcategory && (
          <>
            <span>/</span>
            <span>{article.subcategory}</span>
          </>
        )}
      </div>

      <h3 className="font-editorial text-xl font-semibold leading-snug tracking-tight text-[var(--ink)]">
        <Link
          href={`/article/${article.slug}`}
          className="hover:text-[var(--accent)] transition-colors"
        >
          {article.title}
        </Link>
      </h3>

      <p
        className={`mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)] ${
          compact ? "line-clamp-2" : "line-clamp-3"
        }`}
      >
        {article.summary}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)]/80 pt-3">
        <StatusBadge status={article.verificationStatus} />
        <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
          {formatDate(article.lastUpdated)} · {article.sourceCount}{" "}
          {article.sourceCount === 1 ? "source" : "sources"}
        </span>
      </div>
    </article>
  );
}
