import type { Metadata } from "next";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { SITE_CONFIG } from "@/config/site";
import { getAllArticles, getAllCategories } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Categories & Directory",
  description: `Browse all articles in ${SITE_CONFIG.title} by subject category or alphabetical A–Z index.`,
};

export default function CategoriesPage() {
  const categories = getAllCategories();
  const articles = getAllArticles();

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-10 max-w-2xl">
        <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
          Encyclopedia Directory
        </p>
        <h1 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Categories &amp; A–Z Index
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
          Explore every published entry in {SITE_CONFIG.title}, organized either by subject area or
          alphabetically for quick reference.
        </p>
      </header>

      <DirectoryBrowser categories={categories} articles={articles} />
    </main>
  );
}
