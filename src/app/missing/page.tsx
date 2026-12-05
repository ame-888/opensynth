import type { Metadata } from "next";
import { Suspense } from "react";
import { MissingArticleClient } from "@/components/MissingArticleClient";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Article Not Yet Written",
  description: `This linked topic does not yet have an entry on ${SITE_CONFIG.title}.`,
};

export default function MissingArticlePage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5 text-sm text-[var(--ink-secondary)]">
            Loading topic information...
          </div>
        }
      >
        <MissingArticleClient />
      </Suspense>
    </main>
  );
}
