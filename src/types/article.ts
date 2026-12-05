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

export interface ArticleInfobox {
  title?: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  rows: InfoboxRow[];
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
  tags: string[];
  lastUpdated: string;
  verificationStatus: string;
  featured: boolean;
  sourceCount: number;
  readingTimeMinutes: number;
  infoboxImage?: string;
  infoboxImageAlt?: string;
}

export interface Article extends ArticleSummary {
  infobox: ArticleInfobox;
  references: ArticleReference[];
  toc: TocItem[];
  html: string;
  wordCount: number;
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

export interface SearchIndexItem {
  slug: string;
  title: string;
  summary: string;
  category: string;
  categorySlug: string;
  subcategory?: string;
  tags: string[];
  lastUpdated: string;
  verificationStatus: string;
  sourceCount: number;
  readingTimeMinutes: number;
}
