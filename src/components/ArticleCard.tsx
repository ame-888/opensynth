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
    <article className="flex h-full flex-col border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="mb-1 text-xs text-[var(--ink-muted)]">
        <Link
          href={`/category/${article.categorySlug}`}
          className="text-[var(--link)] hover:underline"
        >
          {article.category}
        </Link>
        {article.subcategory && <span> / {article.subcategory}</span>}
      </div>

      <h3 className="font-editorial text-lg font-semibold leading-snug text-[var(--ink)]">
        <Link
          href={`/article/${article.slug}`}
          className="text-[var(--link)] hover:underline"
        >
          {article.title}
        </Link>
      </h3>

      <p
        className={`mt-1.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)] ${
          compact ? "line-clamp-2" : "line-clamp-3"
        }`}
      >
        {article.summary}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 text-xs text-[var(--ink-muted)]">
        <StatusBadge status={article.verificationStatus} />
        <span>
          Updated {formatDate(article.lastUpdated)} · {article.sourceCount}{" "}
          {article.sourceCount === 1 ? "source" : "sources"}
        </span>
      </div>
    </article>
  );
}
