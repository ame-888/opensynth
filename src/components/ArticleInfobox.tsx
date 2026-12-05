import type { ArticleInfobox as ArticleInfoboxType } from "@/types/article";

interface ArticleInfoboxProps {
  infobox: ArticleInfoboxType;
  fallbackTitle: string;
}

export function ArticleInfobox({ infobox, fallbackTitle }: ArticleInfoboxProps) {
  const hasContent = Boolean(infobox.image || infobox.rows.length > 0);
  if (!hasContent) return null;

  const heading = infobox.title || fallbackTitle;

  return (
    <aside
      aria-label={`Quick facts for ${heading}`}
      className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[var(--shadow-sm)]"
    >
      {/* Header */}
      <div className="border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 text-center">
        <h2 className="font-editorial text-lg font-semibold leading-snug text-[var(--ink)]">
          {heading}
        </h2>
        {infobox.subtitle && (
          <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">{infobox.subtitle}</p>
        )}
      </div>

      {/* Optional Plate Image & Caption */}
      {infobox.image && (
        <figure className="border-b border-[var(--border)] bg-[var(--bg-subtle)]/35 p-3">
          <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={infobox.image}
              alt={infobox.imageAlt || heading}
              className="editorial-plate-img aspect-[4/3] w-full object-cover"
            />
          </div>
          {infobox.caption && (
            <figcaption className="mt-2 px-1 text-center text-xs leading-relaxed text-[var(--ink-secondary)] italic">
              {infobox.caption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Key-Value Structured Facts */}
      {infobox.rows.length > 0 && (
        <dl className="divide-y divide-[var(--border)] text-[13px]">
          {infobox.rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[minmax(95px,36%)_1fr] gap-3 px-4 py-2.5"
            >
              <dt className="font-semibold leading-snug text-[var(--ink-secondary)]">
                {row.label}
              </dt>
              <dd className="leading-snug text-[var(--ink)]">
                {row.values.length === 1 ? (
                  row.values[0]
                ) : (
                  <ul className="space-y-1">
                    {row.values.map((val, idx) => (
                      <li key={idx}>{val}</li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </aside>
  );
}
