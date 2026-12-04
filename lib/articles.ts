import { SEED_ARTICLES } from './seedArticles';
import type { Article } from './types';

export const STORAGE_KEY = 'bolagsrummet_articles_v1';
const LEGACY_STORAGE_KEY = 'dagensbolag_articles_v1';
export const ARTICLES_UPDATED_EVENT = 'bolagsrummet:articles-updated';

/**
 * Konverterar svensk titel till SEO-vänlig slug (å, ä -> a, ö -> o)
 */
export function slugifySwedish(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/å/g, 'a')
    .replace(/ä/g, 'a')
    .replace(/ö/g, 'o')
    .replace(/é/g, 'e')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getSeedArticles(): Article[] {
  return [...SEED_ARTICLES].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function isYouthEnterpriseFocused(article: Article): boolean {
  return /\bUF\b/i.test(`${article.title} ${article.ingress}`);
}

export function loadArticlesClient(): Article[] {
  if (typeof window === 'undefined') return getSeedArticles();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return getSeedArticles();
    const parsed = JSON.parse(raw) as Article[];
    if (!Array.isArray(parsed) || parsed.length === 0) return getSeedArticles();
    if (!window.localStorage.getItem(STORAGE_KEY)) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    return [...parsed].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  } catch {
    return getSeedArticles();
  }
}

export function saveArticlesClient(articles: Article[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    window.dispatchEvent(new CustomEvent(ARTICLES_UPDATED_EVENT));
  } catch (e) {
    console.error('Kunde inte spara artiklar till localStorage:', e);
  }
}

export function resetArticlesClient(): Article[] {
  const seed = getSeedArticles();
  saveArticlesClient(seed);
  return seed;
}

export function getArticleBySlug(slug: string, list?: Article[]): Article | undefined {
  const source = list || getSeedArticles();
  return source.find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string, list?: Article[]): Article[] {
  const source = list || getSeedArticles();
  if (categorySlug === 'nyheter') {
    return source.filter((a) => a.category === 'nyheter' || a.articleType === 'news');
  }
  return source.filter((a) => a.category === categorySlug);
}

export function searchArticles(query: string, list?: Article[]): Article[] {
  const source = list || getSeedArticles();
  const q = query.trim().toLowerCase();
  if (!q) return source;
  return source.filter((a) => {
    const inTitle = a.title.toLowerCase().includes(q);
    const inIngress = a.ingress.toLowerCase().includes(q);
    const inBody = a.body.toLowerCase().includes(q);
    const inTags = a.tags.some((t) => t.toLowerCase().includes(q));
    return inTitle || inIngress || inBody || inTags;
  });
}

export function formatSwedishDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat('sv-SE', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export function formatTodaySwedishHeader(): string {
  const formatted = new Intl.DateTimeFormat('sv-SE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

export function extractHeadings(markdown: string): { id: string; text: string }[] {
  const lines = markdown.split('\n');
  const headings: { id: string; text: string }[] = [];
  for (const line of lines) {
    const match = line.match(/^##\s+(.+)$/);
    if (match) {
      const text = match[1].trim();
      headings.push({
        id: slugifySwedish(text),
        text,
      });
    }
  }
  return headings;
}
