"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSearch } from "@/components/SearchProvider";
import { SITE_CONFIG } from "@/config/site";
import { slugify } from "@/lib/format";

export function MissingArticleClient() {
  const searchParams = useSearchParams();
  const { openSearch } = useSearch();

  const topic = searchParams.get("topic")?.trim() || "Requested topic";
  const suggestedSlug = slugify(topic);

  const issueParams = new URLSearchParams({
    title: `[Article Suggestion] ${topic}`,
    body: [
      `### Suggested Topic`,
      `- **Title:** ${topic}`,
      `- **Suggested file:** \`content/articles/${suggestedSlug || "new-article"}.md\``,
      ``,
      `### Why this entry would be helpful (optional)`,
      `<!-- Share context or primary sources if available. -->`,
    ].join("\n"),
    labels: "article-suggestion",
  });

  const suggestUrl = `https://github.com/${SITE_CONFIG.githubRepo}/issues/new?${issueParams.toString()}`;

  return (
    <article>
      <h1 className="font-editorial border-b border-[var(--border-strong)] pb-2 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-4xl">
        {topic}
      </h1>

      <p className="mt-2 text-xs text-[var(--ink-muted)]">
        From {SITE_CONFIG.title}, the solo AI-accelerated encyclopedia
      </p>

      <div className="mt-6 border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5 text-[15px] leading-relaxed text-[var(--ink)]">
        <p className="font-semibold">
          {SITE_CONFIG.title} does not have an article with this exact name yet.
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-[var(--ink-secondary)]">
          <li>
            You followed a red link for <strong>{topic}</strong>, which marks a notable concept
            mentioned in another entry that has not yet been written.
          </li>
          <li>
            Once the editor adds{" "}
            <code className="border border-[var(--border)] bg-[var(--bg)] px-1 py-0.5 font-mono-meta text-xs text-[var(--ink)]">
              content/articles/{suggestedSlug || "topic"}.md
            </code>
            , every red link to <strong>{topic}</strong> across the site turns blue automatically.
          </li>
        </ul>

        <div className="mt-5 flex flex-wrap gap-3 text-sm">
          <button
            type="button"
            onClick={() => openSearch(topic)}
            className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-medium text-[var(--ink)] hover:border-[var(--link)] hover:text-[var(--link)] transition-colors cursor-pointer"
          >
            Search for &ldquo;{topic}&rdquo;
          </button>

          <a
            href={suggestUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 font-medium text-[var(--link)] hover:underline"
          >
            Suggest this article on GitHub →
          </a>

          <Link
            href="/categories"
            className="px-2 py-1.5 text-[var(--link)] hover:underline"
          >
            Browse existing categories
          </Link>
        </div>
      </div>
    </article>
  );
}
