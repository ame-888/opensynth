import type { Metadata } from "next";
import Link from "next/link";
import { NOTABILITY_TIERS, QUALITY_TIERS } from "@/config/classification";
import { SITE_CONFIG } from "@/config/site";
import { getEncyclopediaStats } from "@/lib/articles";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE_CONFIG.title}: a solo-authored, read-only encyclopedia organized by domain, quality, and notability.`,
};

export default function AboutPage() {
  const stats = getEncyclopediaStats();

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="max-w-[74ch]">
        <header>
          <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
            About {SITE_CONFIG.title}
          </h1>
          <p className="mt-2 text-xs text-[var(--ink-secondary)]">From {SITE_CONFIG.title}</p>
        </header>

        <div className="article-prose mt-5">
          <p>
            <strong>{SITE_CONFIG.title}</strong> is a solo-authored, read-only online encyclopedia
            maintained by <code>@{SITE_CONFIG.author}</code>. It pairs Wikipedia&apos;s timeless
            readability, inline citations, and internal hyperlink network with the editorial freedom
            of a single publisher.
          </p>

          <h2>Editorial freedom</h2>
          <p>
            Traditional collaborative wikis rely on deletion committees, notability debates, and
            sprawling talk pages to manage anonymous edits at scale. {SITE_CONFIG.title} has none of
            that overhead. The editor decides what is worth documenting—from foundational scientific
            concepts and global landmarks to niche software, cult games, and obscure curios.
          </p>

          <h2>How articles are organized</h2>
          <p>
            Instead of flattening every subject into one undifferentiated feed, each article is
            classified along three orthogonal axes: one of eight subject domains, one of five{" "}
            <Link href="/categories?view=quality">quality grades</Link> reflecting depth and craft,
            and one of six <Link href="/categories?view=notability">notability tiers</Link>{" "}
            reflecting cultural or historical reach.
          </p>

          <p>
            Quality grades run from <strong>{QUALITY_TIERS[0].name}</strong> down through{" "}
            {QUALITY_TIERS.slice(1, -1)
              .map((tier) => tier.name)
              .join(", ")}{" "}
            to <strong>{QUALITY_TIERS[QUALITY_TIERS.length - 1].name}</strong>. Notability spans
            from <strong>{NOTABILITY_TIERS[0].name}</strong> through{" "}
            {NOTABILITY_TIERS.slice(1, -1)
              .map((tier) => tier.name)
              .join(", ")}{" "}
            to <strong>{NOTABILITY_TIERS[NOTABILITY_TIERS.length - 1].name}</strong>—allowing an
            obscure curio to be researched to flagship quality, and a cornerstone topic to grow over
            time from a concise primer into a full monograph or opus.
          </p>

          <h2>Writing for human readers</h2>
          <p>
            Every article is written to be read comfortably by humans: smooth third-person prose,
            concise section headings, clean citation-free leads backed by inline body references,
            and restrained use of tables or lists only when data genuinely demands them. See{" "}
            <Link href="/guidelines">Editorial Guidelines</Link> for the complete manual of style.
          </p>

          <h2>Publishing and feedback</h2>
          <p>
            Entries live as plain Markdown files committed under <code>/content/articles/</code>{" "}
            and deployed statically via Git. Readers cannot edit pages directly, but every article
            includes a <strong>Report an Error / Suggest a Fix</strong> button to flag mistakes or
            missing citations directly to the editor.
          </p>
        </div>

        <footer className="mt-8 border-t border-[var(--border)] pt-4 text-xs text-[var(--ink-muted)]">
          {stats.articleCount} {stats.articleCount === 1 ? "article" : "articles"} ·{" "}
          {stats.categoryCount} domains · {stats.totalSources} cited sources
          {stats.latestUpdate ? ` · Last updated ${formatDate(stats.latestUpdate)}` : ""} ·{" "}
          <Link href="/guidelines" className="text-[var(--link)] hover:underline">
            Editorial Guidelines
          </Link>{" "}
          ·{" "}
          <Link href="/categories" className="text-[var(--link)] hover:underline">
            Directory
          </Link>
        </footer>
      </div>
    </main>
  );
}
