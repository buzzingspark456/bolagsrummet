import type { CategorySlug } from './siteConfig';

export type ArticleType = 'news' | 'guide' | 'comparison' | 'native';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface ComparisonRow {
  feature: string;
  bokix: string;
  bokio: string;
  spiris: string;
  fortnox: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  ingress: string;
  body: string; // Markdown with optional custom directives like :::fakta or :::comparison
  category: CategorySlug;
  articleType: ArticleType;
  author: {
    name: string;
    role: string;
    bio: string;
    initials: string;
  };
  publishedAt: string; // ISO date e.g. '2026-12-03T16:42:00+01:00'
  updatedAt?: string;
  wireTime?: string; // e.g. '16:42'
  readingTimeMinutes: number;
  coverImage: string;
  coverCaption?: string;
  tags: string[];
  seoDescription: string;
  sources?: ArticleSource[];
  isLead?: boolean;
  isSecondaryHero?: boolean;
  isWire?: boolean;
  isSponsored?: boolean;
  showBokixTip?: boolean;
  keyTakeaways?: string[];
  comparisonRows?: ComparisonRow[];
  faqs?: FaqItem[];
  views?: number;
}
