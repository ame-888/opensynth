import type { Metadata } from "next";
import { DirectoryBrowser } from "@/components/DirectoryBrowser";
import { SITE_CONFIG } from "@/config/site";
import { getAllArticles, getAllCategories } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Categories & Directory",
  description: `Browse ${SITE_CONFIG.title} through its 8-domain category taxonomy or alphabetical A–Z index.`,
};

export default function CategoriesPage() {
  const categories = getAllCategories({ includeEmpty: true });
  const articles = getAllArticles();

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6">
        <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
          Categories &amp; Directory
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          Every entry in {SITE_CONFIG.title} is filed under one of eight primary domains and one
          subcategory so the encyclopedia stays cleanly organized as it expands.
        </p>
      </header>

      <DirectoryBrowser categories={categories} articles={articles} />
    </main>
  );
}
