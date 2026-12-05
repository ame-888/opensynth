import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryArticleList } from "@/components/CategoryArticleList";
import { SITE_CONFIG } from "@/config/site";
import { getAllCategories, getCategoryBySlug } from "@/lib/articles";

interface CategoryPageProps {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  return getAllCategories({ includeEmpty: true }).map((category) => ({
    name: category.slug,
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { name } = await params;
  const category = getCategoryBySlug(name);
  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: `Category:${category.name}`,
    description: `${category.description} (${category.count} ${
      category.count === 1 ? "article" : "articles"
    } on ${SITE_CONFIG.title}).`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { name } = await params;
  const category = getCategoryBySlug(name);

  if (!category) {
    notFound();
  }

  const allCategories = getAllCategories({ includeEmpty: true });

  return (
    <main className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <header>
        <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-[2.25rem]">
          Category:{category.name}
        </h1>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-secondary)]">
          <span>
            <Link href="/" className="text-[var(--link)] hover:underline">
              Main page
            </Link>{" "}
            /{" "}
            <Link href="/categories" className="text-[var(--link)] hover:underline">
              Categories
            </Link>{" "}
            / {category.name}
          </span>
          <span>
            {category.count} {category.count === 1 ? "article" : "articles"}
          </span>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink)]">
          {category.description}
        </p>
      </header>

      {/* Articles or Planned Expansion Slot */}
      <section aria-label={`Articles in ${category.name}`} className="mt-6">
        {category.articles.length > 0 ? (
          <CategoryArticleList
            articles={category.articles}
            subcategories={category.subcategories}
          />
        ) : (
          <div className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5 text-sm">
            <p className="font-semibold text-[var(--ink)]">
              This category currently contains no published articles.
            </p>
            <p className="mt-1.5 max-w-2xl text-[var(--ink-secondary)]">
              To add the first entry here, create a Markdown file in{" "}
              <code className="border border-[var(--border)] bg-[var(--bg)] px-1 py-0.5 font-mono-meta text-xs text-[var(--ink)]">
                /content/articles/
              </code>{" "}
              with{" "}
              <code className="border border-[var(--border)] bg-[var(--bg)] px-1 py-0.5 font-mono-meta text-xs text-[var(--ink)]">
                category: &quot;{category.name}&quot;
              </code>
              .
            </p>
            {category.plannedSubcategories.length > 0 && (
              <p className="mt-3 text-xs text-[var(--ink-muted)]">
                <strong className="font-semibold text-[var(--ink-secondary)]">
                  Subcategories:
                </strong>{" "}
                {category.plannedSubcategories.join(" · ")}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Other Domains */}
      <section className="mt-10 border-t border-[var(--border)] pt-5">
        <div className="text-xs text-[var(--ink-secondary)]">
          <strong className="font-semibold text-[var(--ink)]">Other categories:</strong>{" "}
          {allCategories
            .filter((cat) => cat.slug !== category.slug)
            .map((cat, idx) => (
              <span key={cat.slug}>
                {idx > 0 && <span className="mx-1.5 text-[var(--border-strong)]">|</span>}
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-[var(--link)] hover:underline"
                >
                  {cat.name}
                </Link>{" "}
                <span className="text-[var(--ink-muted)]">({cat.count})</span>
              </span>
            ))}
        </div>
      </section>
    </main>
  );
}
