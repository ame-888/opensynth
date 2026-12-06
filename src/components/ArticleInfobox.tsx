import Link from "next/link";
import type { ReactNode } from "react";
import { slugify } from "@/lib/format";
import type { ArticleInfobox as ArticleInfoboxType } from "@/types/article";

interface ArticleInfoboxProps {
  infobox: ArticleInfoboxType;
  fallbackTitle: string;
  knownSlugs?: string[];
}

function renderInfoboxText(text: string, knownSet: Set<string>): ReactNode {
  if (!text.includes("[[")) return text;

  const regex = /\[\[([^[\]|]+?)(?:\|([^[\]]+?))?\]\]/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const targetTitle = match[1].trim();
    const label = (match[2] ?? match[1]).trim();
    const targetSlug = slugify(targetTitle);
    const exists = knownSet.has(targetSlug);

    parts.push(
      exists ? (
        <Link
          key={keyIdx++}
          href={`/article/${targetSlug}`}
          className="text-[var(--link)] hover:underline"
        >
          {label}
        </Link>
      ) : (
        <Link
          key={keyIdx++}
          href={`/missing?topic=${encodeURIComponent(targetTitle)}`}
          title={`${targetTitle} (page does not exist yet)`}
          className="text-[var(--redlink)] hover:underline"
        >
          {label}
        </Link>
      )
    );

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export function ArticleInfobox({
  infobox,
  fallbackTitle,
  knownSlugs = [],
}: ArticleInfoboxProps) {
  const hasContent = Boolean(infobox.image || infobox.rows.length || infobox.reviewScores.length);
  if (!hasContent) return null;

  const heading = infobox.title || fallbackTitle;
  const knownSet = new Set(knownSlugs);
  const isTransparentDiagram = Boolean(
    infobox.image?.toLowerCase().endsWith(".png") ||
      infobox.image?.toLowerCase().endsWith(".svg")
  );

  return (
    <aside
      aria-label={`Infobox for ${heading}`}
      className="border border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[13px] leading-snug"
    >
      {/* Classic Wikipedia centered Infobox title banner */}
      <div className="border-b border-[var(--border-strong)] bg-[var(--bg-header-tint)] px-3 py-2 text-center">
        <div className="text-[15px] font-bold text-[var(--ink)]">{heading}</div>
        {infobox.subtitle && (
          <div className="mt-0.5 text-[11.5px] text-[var(--ink-secondary)]">
            {infobox.subtitle}
          </div>
        )}
      </div>

      {/* Natural-aspect uncropped canonical image + factual caption */}
      {infobox.image && (
        <figure className="border-b border-[var(--border)] px-3 py-3 text-center">
          <div
            className={`mx-auto inline-block max-w-full overflow-hidden border border-[var(--border)] ${
              isTransparentDiagram ? "bg-white p-2" : "bg-[var(--bg)]"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={infobox.image}
              alt={infobox.imageAlt || heading}
              className="mx-auto block max-h-[280px] w-auto max-w-full object-contain"
            />
          </div>
          {(infobox.caption || infobox.imageCredit) && (
            <figcaption className="mt-2 text-left text-[11.5px] leading-normal text-[var(--ink-secondary)]">
              {infobox.caption}
              {infobox.imageCredit && (
                <span className="mt-1 block">
                  {infobox.imageSource ? (
                    <a href={infobox.imageSource} className="text-[var(--link)] hover:underline">
                      {infobox.imageCredit}
                    </a>
                  ) : (
                    infobox.imageCredit
                  )}
                </span>
              )}
            </figcaption>
          )}
        </figure>
      )}

      {/* Structured Key-Value Table with [[Wikilink]] support */}
      {infobox.rows.length > 0 && (
        <table className="w-full border-collapse">
          <tbody>
            {infobox.rows.map((row) => (
              <tr key={row.label} className="border-b border-[var(--border)] last:border-b-0">
                <th
                  scope="row"
                  className="w-[37%] px-3 py-1.5 text-left align-top font-semibold text-[var(--ink)]"
                >
                  {row.label}
                </th>
                <td className="px-3 py-1.5 align-top text-[var(--ink)]">
                  {row.values.length === 1 ? (
                    renderInfoboxText(row.values[0], knownSet)
                  ) : (
                    <ul className="space-y-0.5">
                      {row.values.map((val, idx) => (
                        <li key={idx}>{renderInfoboxText(val, knownSet)}</li>
                      ))}
                    </ul>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {infobox.reviewScores.length > 0 && (
        <table className="w-full border-collapse">
          <caption className="border-y border-[var(--border)] bg-[var(--bg-header-tint)] px-3 py-2 text-left font-bold text-[var(--ink)]">
            Review scores
          </caption>
          <tbody>
            {infobox.reviewScores.map(({ outlet, score, reference }) => (
              <tr key={outlet} className="border-b border-[var(--border)] last:border-b-0">
                <th scope="row" className="px-3 py-1.5 text-left font-semibold text-[var(--ink)]">
                  {outlet}
                </th>
                <td className="whitespace-nowrap px-3 py-1.5 text-right tabular-nums text-[var(--ink)]">
                  {score}
                  <sup className="ml-0.5">
                    <a
                      href={`#ref-${reference}`}
                      aria-label={`Reference ${reference} for ${outlet}`}
                      className="text-[var(--link)] hover:underline"
                    >
                      [{reference}]
                    </a>
                  </sup>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </aside>
  );
}
