import { ArrowLeft, FolderOpen } from "lucide-react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono-meta text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
        Entry Not Found · 404
      </p>
      <h1 className="font-editorial mt-3 text-4xl font-semibold tracking-tight text-[var(--ink)]">
        This article hasn&apos;t been written yet.
      </h1>
      <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
        {SITE_CONFIG.title} expands one Git-committed article at a time. Try searching with{" "}
        <kbd className="kbd-key">/</kbd> or browse the full category index.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-[#faf9f6] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FolderOpen className="h-4 w-4" aria-hidden="true" />
          <span>Browse Categories</span>
        </Link>
      </div>
    </main>
  );
}
