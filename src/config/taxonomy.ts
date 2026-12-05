import { slugify } from "@/lib/format";

export interface TaxonomyCategory {
  /** Canonical display name used in article frontmatter (`category:`) */
  name: string;
  /** URL slug for `/category/[slug]` */
  slug: string;
  /** Concise scope description to keep categorization consistent as the site grows */
  description: string;
  /** Recommended subcategories used in article frontmatter (`subcategory:`) */
  subcategories: readonly string[];
}

/**
 * Canonical 2-level Category Taxonomy.
 *
 * Every article belongs to one primary top-level category (Domain) and
 * one focused subcategory, plus optional cross-cutting tags.
 * Keeping top-level domains concise and non-overlapping prevents category
 * sprawl as the encyclopedia expands.
 */
export const ENCYCLOPEDIA_TAXONOMY: readonly TaxonomyCategory[] = [
  {
    name: "Science & Nature",
    slug: "science-and-nature",
    description:
      "Biology, genetics, physics, chemistry, medicine, earth science, and natural phenomena.",
    subcategories: [
      "Biology & Genetics",
      "Physics & Astronomy",
      "Chemistry",
      "Medicine & Health",
      "Earth & Environment",
    ],
  },
  {
    name: "Technology & Computing",
    slug: "technology-and-computing",
    description:
      "Software, hardware, artificial intelligence, engineering, and telecommunications.",
    subcategories: [
      "Computing & Software",
      "Internet & Web",
      "Artificial Intelligence",
      "Hardware & Electronics",
      "Engineering",
    ],
  },
  {
    name: "History & Society",
    slug: "history-and-society",
    description:
      "Historical eras, internet history, politics, law, economics, and civic institutions.",
    subcategories: [
      "World History",
      "Internet History",
      "Politics & Law",
      "Economics",
      "Social Movements",
    ],
  },
  {
    name: "Culture & Media",
    slug: "culture-and-media",
    description:
      "Video games, film, music, literature, visual arts, and digital culture.",
    subcategories: [
      "Video Games",
      "Film & Television",
      "Music",
      "Literature",
      "Visual Arts & Design",
      "Digital Culture",
    ],
  },
  {
    name: "People & Biographies",
    slug: "people-and-biographies",
    description:
      "Scientists, creators, thinkers, pioneers, and notable historical or modern figures.",
    subcategories: [
      "Scientists & Inventors",
      "Artists & Creators",
      "Technologists",
      "Historical Figures",
    ],
  },
  {
    name: "Philosophy & Ideas",
    slug: "philosophy-and-ideas",
    description:
      "Philosophy, ethics, mathematics, logic, linguistics, and major intellectual frameworks.",
    subcategories: [
      "Philosophy & Ethics",
      "Mathematics & Logic",
      "Linguistics",
      "Psychology",
    ],
  },
  {
    name: "Geography & Places",
    slug: "geography-and-places",
    description:
      "Countries, cities, geographic regions, ecosystems, and notable landmarks.",
    subcategories: [
      "Countries & Regions",
      "Cities & Landmarks",
      "Natural Features",
    ],
  },
  {
    name: "Everyday Life & Games",
    slug: "everyday-life-and-games",
    description:
      "Sports, tabletop games, food, architecture, transport, and practical reference subjects.",
    subcategories: [
      "Sports & Recreation",
      "Tabletop & Puzzles",
      "Food & Drink",
      "Architecture & Transport",
    ],
  },
] as const;

export function findTaxonomyCategoryByName(name: string): TaxonomyCategory | undefined {
  const targetSlug = slugify(name);
  return ENCYCLOPEDIA_TAXONOMY.find((cat) => cat.slug === targetSlug);
}

export function findTaxonomyCategoryBySlug(slug: string): TaxonomyCategory | undefined {
  return ENCYCLOPEDIA_TAXONOMY.find((cat) => cat.slug === slug);
}
