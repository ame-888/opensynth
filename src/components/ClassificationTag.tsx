import Link from "next/link";
import { findNotabilityTier, findQualityTier } from "@/config/classification";

interface ClassificationTagProps {
  axis: "quality" | "notability";
  name: string;
  slug: string;
  /** Optional click-through to the Directory filtered to this tier */
  linked?: boolean;
  /** Show axis prefix (e.g. "Quality · Opus") for extra clarity in headers */
  showAxis?: boolean;
  className?: string;
}

export function ClassificationTag({
  axis,
  name,
  slug,
  linked = false,
  showAxis = false,
  className = "",
}: ClassificationTagProps) {
  const tier = axis === "quality" ? findQualityTier(slug) : findNotabilityTier(slug);
  const axisLabel = axis === "quality" ? "Quality" : "Notability";
  const tooltip = tier
    ? `${axisLabel}: ${tier.name} — ${tier.description}`
    : `${axisLabel}: ${name}`;

  const content = (
    <>
      {showAxis && <span className="classification-tag-axis">{axisLabel}</span>}
      <span className="classification-tag-value">{name}</span>
    </>
  );

  if (linked) {
    return (
      <Link
        href={`/categories?view=${axis}&tier=${encodeURIComponent(slug)}`}
        title={tooltip}
        data-axis={axis}
        data-tier={slug}
        className={`classification-tag classification-tag-link ${className}`}
      >
        {content}
      </Link>
    );
  }

  return (
    <span
      title={tooltip}
      data-axis={axis}
      data-tier={slug}
      className={`classification-tag ${className}`}
    >
      {content}
    </span>
  );
}
