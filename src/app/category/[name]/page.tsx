import type { Metadata } from "next";
import { ArrowLeft, ChevronRight } from "lucide-react";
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
    title: category.name,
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
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex items-center gap-1.5 text-xs text-[var(--ink-muted)]"
      >
        <Link href="/" className="hover:text-[var(--accent)] transition-colors">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/categories" className="hover:text-[var(--accent)] transition-colors">
          Categories
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="font-medium text-[var(--ink-secondary)]">{category.name}</span>
      </nav>

      {/* Header */}
      <header className="border-b border-[var(--border)] pb-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              {category.description}
            </p>
            <p className="mt-2 font-mono-meta text-xs text-[var(--ink-muted)]">
              {category.count} {category.count === 1 ? "published entry" : "published entries"}
            </p>
          </div>

          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All categories</span>
          </Link>
        </div>
      </header>

      {/* Articles or Planned Expansion Slot */}
      <section aria-label={`Articles in ${category.name}`} className="mt-8">
        {category.articles.length > 0 ? (
          <CategoryArticleList
            articles={category.articles}
            subcategories={category.subcategories}
          />
        ) : (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
            <h2 className="font-editorial text-xl font-semibold text-[var(--ink)]">
              No entries published in {category.name} yet
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              This domain is reserved in the {SITE_CONFIG.title} taxonomy for upcoming articles.
              Add a Markdown file under <code>/content/articles/</code> with{" "}
              <code>category: &quot;{category.name}&quot;</code> to publish the first entry here.
            </p>
            {category.plannedSubcategories.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                <span className="font-mono-meta text-xs text-[var(--ink-muted)] mr-1">
                  Subcategories:
                </span>
                {category.plannedSubcategories.map((sub) => (
                  <span
                    key={sub}
                    className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-meta text-xs text-[var(--ink-secondary)]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Other Domains */}
      <section className="mt-14 border-t border-[var(--border)] pt-7">
        <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
          Other Domains
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {allCategories
            .filter((cat) => cat.slug !== category.slug)
            .map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>{cat.name}</span>
                <span className="font-mono-meta text-[11px] text-[var(--ink-muted)]">
                  {cat.count}
                </span>
              </Link>
            ))}
        </div>
      </section>
    </main>
  );
}
