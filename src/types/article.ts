export interface ArticleReference {
  index: number;
  title: string;
  url: string;
  date?: string;
  publisher?: string;
}

export interface InfoboxRow {
  label: string;
  values: string[];
}

export interface ArticleReviewScore {
  outlet: string;
  score: string;
  reference: number;
}

export interface ArticleInfobox {
  title?: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  imageCredit?: string;
  imageSource?: string;
  rows: InfoboxRow[];
  reviewScores: ArticleReviewScore[];
}

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleSummary {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  subcategorySlug?: string;
  quality: string;
  qualitySlug: string;
  qualityRank: number;
  notability: string;
  notabilitySlug: string;
  notabilityRank: number;
  tags: string[];
  lastUpdated: string;
  featured: boolean;
  sourceCount: number;
  infoboxImage?: string;
  infoboxImageAlt?: string;
}

export interface Article extends ArticleSummary {
  infobox: ArticleInfobox;
  references: ArticleReference[];
  toc: TocItem[];
  html: string;
  citedReferenceIndices: number[];
}

export interface SubcategoryGroup {
  name: string;
  slug: string;
  count: number;
  articles: ArticleSummary[];
}

export interface CategoryInfo {
  name: string;
  slug: string;
  description: string;
  count: number;
  articles: ArticleSummary[];
  subcategories: SubcategoryGroup[];
  plannedSubcategories: string[];
  tags: string[];
  isCanonical: boolean;
}

export interface TierGroup {
  name: string;
  slug: string;
  rank: number;
  tagline: string;
  description: string;
  count: number;
  articles: ArticleSummary[];
}

export interface SearchIndexItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  quality: string;
  qualitySlug: string;
  notability: string;
  notabilitySlug: string;
  tags: string[];
  lastUpdated: string;
  sourceCount: number;
}
