import { slugify } from "@/lib/format";

export interface QualityTier {
  /** Canonical display name used in article frontmatter (`quality:`) */
  name: string;
  /** URL-safe identifier used in query params and anchors */
  slug: string;
  /** Numeric rank from 5 (highest craft) down to 1 (earliest draft) */
  rank: 1 | 2 | 3 | 4 | 5;
  /** Short evocative cue displayed in compact metadata lists */
  tagline: string;
  /** Clear explanation of editorial criteria for this tier */
  description: string;
}

export interface NotabilityTier {
  /** Canonical display name used in article frontmatter (`notability:`) */
  name: string;
  /** URL-safe identifier used in query params and anchors */
  slug: string;
  /** Numeric rank from 6 (broadest global reach) down to 1 (deepest niche) */
  rank: 1 | 2 | 3 | 4 | 5 | 6;
  /** Short evocative cue displayed in compact metadata lists */
  tagline: string;
  /** Clear explanation of cultural/historical reach for this tier */
  description: string;
}

/**
 * Five-tier Quality scale measuring depth, prose polish, and sourcing rigor.
 * Ordered from highest editorial craft (Opus) to earliest foundation (Sketch).
 */
export const QUALITY_TIERS: readonly QualityTier[] = [
  {
    name: "Opus",
    slug: "opus",
    rank: 5,
    tagline: "Flagship reference",
    description:
      "Definitive, exhaustive coverage written in graceful prose and anchored by broad primary sourcing.",
  },
  {
    name: "Monograph",
    slug: "monograph",
    rank: 4,
    tagline: "Deep study",
    description:
      "Thorough, deeply researched article with strong narrative flow, nuance, and rich citations.",
  },
  {
    name: "Chronicle",
    slug: "chronicle",
    rank: 3,
    tagline: "Complete reference",
    description:
      "Well-rounded, readable entry covering key context, developments, and solid published sources.",
  },
  {
    name: "Primer",
    slug: "primer",
    rank: 2,
    tagline: "Focused overview",
    description:
      "Concise introductory guide laying out essential facts and core references cleanly.",
  },
  {
    name: "Sketch",
    slug: "sketch",
    rank: 1,
    tagline: "Early foundation",
    description:
      "Brief initial entry capturing verified fundamentals while awaiting fuller expansion.",
  },
] as const;

/**
 * Six-tier Notability scale mapping cultural, scientific, or historical reach—
 * without gatekeeping what belongs in the encyclopedia.
 * Ordered from universal pillars (Cornerstone) to esoteric oddities (Curio).
 */
export const NOTABILITY_TIERS: readonly NotabilityTier[] = [
  {
    name: "Cornerstone",
    slug: "cornerstone",
    rank: 6,
    tagline: "Universal pillar",
    description:
      "World-defining subjects woven into global history, foundational science, or everyday culture.",
  },
  {
    name: "Landmark",
    slug: "landmark",
    rank: 5,
    tagline: "Global icon",
    description:
      "Major institutions, figures, natural icons, genres, and breeds recognized worldwide.",
  },
  {
    name: "Touchstone",
    slug: "touchstone",
    rank: 4,
    tagline: "Domain staple",
    description:
      "Influential works, specialist concepts, and pillars respected across their field.",
  },
  {
    name: "Cult Classic",
    slug: "cult-classic",
    rank: 3,
    tagline: "Subculture icon",
    description:
      "Beloved community staples, internet folklore, and scene-defining creations.",
  },
  {
    name: "Deep Cut",
    slug: "deep-cut",
    rank: 2,
    tagline: "Enthusiast gem",
    description:
      "Niche sequels, underground works, and specialist topics prized by dedicated fans.",
  },
  {
    name: "Curio",
    slug: "curio",
    rank: 1,
    tagline: "Obscure oddity",
    description:
      "Regional legends, strange artifacts, and delightful rabbit holes documented on their own merits.",
  },
] as const;

export const QUALITY_TIER_NAMES = QUALITY_TIERS.map((tier) => tier.name);
export const NOTABILITY_TIER_NAMES = NOTABILITY_TIERS.map((tier) => tier.name);

export const DEFAULT_QUALITY_TIER: QualityTier = QUALITY_TIERS[2]; // Chronicle
export const DEFAULT_NOTABILITY_TIER: NotabilityTier = NOTABILITY_TIERS[2]; // Touchstone

export function findQualityTier(value: string | undefined | null): QualityTier | undefined {
  if (!value) return undefined;
  const target = slugify(value);
  return QUALITY_TIERS.find((tier) => tier.slug === target);
}

export function findNotabilityTier(value: string | undefined | null): NotabilityTier | undefined {
  if (!value) return undefined;
  const target = slugify(value);
  return NOTABILITY_TIERS.find((tier) => tier.slug === target);
}
