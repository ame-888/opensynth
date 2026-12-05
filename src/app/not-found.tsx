import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-editorial border-b border-[var(--border-strong)] pb-1.5 text-3xl font-normal text-[var(--ink)]">
        Page not found (404)
      </h1>
      <p className="mt-2 text-xs text-[var(--ink-muted)]">
        From {SITE_CONFIG.title}, the solo AI-accelerated encyclopedia
      </p>

      <div className="mt-6 border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-5 text-sm leading-relaxed text-[var(--ink)]">
        <p className="font-semibold">
          {SITE_CONFIG.title} does not have a page at this address yet.
        </p>
        <p className="mt-2 text-[var(--ink-secondary)]">
          Press <kbd className="kbd-key">/</kbd> to search existing entries, return to the{" "}
          <Link href="/" className="text-[var(--link)] hover:underline">
            Main page
          </Link>
          , or browse{" "}
          <Link href="/categories" className="text-[var(--link)] hover:underline">
            Categories &amp; A–Z index
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
