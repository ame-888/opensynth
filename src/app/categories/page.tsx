import type { Metadata } from "next";
import { Suspense } from "react";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { SITE_CONFIG } from "@/config/site";
import {
  getAllArticles,
  getAllCategories,
  getArticlesByNotability,
  getArticlesByQuality,
} from "@/lib/articles";

export const metadata: Metadata = {
  title: "Directory & Indexes",
  description: `Browse ${SITE_CONFIG.title} by eight subject domains, five editorial quality grades, six notability tiers, or an alphabetical A–Z index.`,
};

export default function CategoriesPage() {
  const categories = getAllCategories({ includeEmpty: true });
  const qualityGroups = getArticlesByQuality();
  const notabilityGroups = getArticlesByNotability();
  const articles = getAllArticles();

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
          Directory &amp; Indexes
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          Every entry in {SITE_CONFIG.title} is organized along three axes: one of eight subject
          domains, one of five editorial quality grades (Opus to Sketch), and one of six notability
          tiers (Cornerstone to Curio).
        </p>
      </header>

      <Suspense
        fallback={
          <div className="border border-[var(--border)] bg-[var(--bg-subtle)] p-6 text-sm text-[var(--ink-muted)]">
            Loading directory…
          </div>
        }
      >
        <DirectoryBrowser
          categories={categories}
          qualityGroups={qualityGroups}
          notabilityGroups={notabilityGroups}
          articles={articles}
        />
      </Suspense>
    </main>
  );
}
