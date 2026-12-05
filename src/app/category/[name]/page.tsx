import type { Metadata } from "next";
import { ArrowLeft, ChevronRight, Tag } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { SITE_CONFIG } from "@/config/site";
import { getAllCategories, getCategoryBySlug } from "@/lib/articles";

interface CategoryPageProps {
  params: Promise<{ name: string }>;
}

export async function generateStaticParams() {
  return getAllCategories().map((category) => ({ name: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { name } = await params;
  const category = getCategoryBySlug(name);
  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: category.name,
    description: `Browse ${category.count} encyclopedia ${
      category.count === 1 ? "article" : "articles"
    } in ${category.name} on ${SITE_CONFIG.title}.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { name } = await params;
  const category = getCategoryBySlug(name);

  if (!category) {
    notFound();
  }

  const allCategories = getAllCategories();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-1.5 text-xs text-[var(--ink-muted)]"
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
      <header className="border-b border-[var(--border)] pb-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-meta text-xs uppercase tracking-[0.16em] text-[var(--accent)]">
              Category
            </p>
            <h1 className="font-editorial mt-1.5 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              {category.name}
            </h1>
            <p className="mt-2 font-mono-meta text-xs text-[var(--ink-muted)]">
              {category.count} {category.count === 1 ? "published entry" : "published entries"}
            </p>
          </div>

          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All categories</span>
          </Link>
        </div>

        {category.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-muted)] mr-1">
              <Tag className="h-3 w-3" aria-hidden="true" />
              Topics
            </span>
            {category.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono-meta text-xs text-[var(--ink-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Articles in Category */}
      <section aria-label={`Articles in ${category.name}`} className="mt-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {category.articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Other Categories Strip */}
      {allCategories.length > 1 && (
        <section className="mt-16 border-t border-[var(--border)] pt-8">
          <h2 className="font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            Other Categories
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {allCategories
              .filter((cat) => cat.slug !== category.slug)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-sm text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <span>{cat.name}</span>
                  <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                    {cat.count}
                  </span>
                </Link>
              ))}
          </div>
        </section>
      )}
    </main>
  );
}
