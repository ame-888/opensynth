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
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 max-w-2xl">
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
          Categories &amp; Directory
        </h1>
        <p className="mt-2.5 text-base leading-relaxed text-[var(--ink-secondary)]">
          {SITE_CONFIG.title} organizes every article into one of eight primary domains and a
          focused subcategory—built to stay clear and navigable as the encyclopedia grows.
        </p>
      </header>

      <DirectoryBrowser categories={categories} articles={articles} />
    </main>
  );
}
