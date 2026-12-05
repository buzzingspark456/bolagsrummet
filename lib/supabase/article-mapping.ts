import type { Article, ArticleType } from '@/lib/types';
import type { CategorySlug } from '@/lib/siteConfig';

export function articleToRow(article: Article, isPublished: boolean) {
  return {
    id: article.id,
    slug: article.slug,
    title: article.title,
    ingress: article.ingress,
    body: article.body,
    category: article.category,
    article_type: article.articleType,
    author: article.author,
    published_at: article.publishedAt,
    reading_time_minutes: article.readingTimeMinutes,
    cover_image: article.coverImage,
    cover_caption: article.coverCaption || '',
    tags: article.tags || [],
    seo_description: article.seoDescription || '',
    is_lead: Boolean(article.isLead),
    is_secondary_hero: Boolean(article.isSecondaryHero),
    is_wire: Boolean(article.isWire),
    is_sponsored: Boolean(article.isSponsored),
    show_bokix_tip: Boolean(article.showBokixTip),
    key_takeaways: article.keyTakeaways || [],
    sources: article.sources || [],
    comparison_rows: article.comparisonRows || [],
    faqs: article.faqs || [],
    views: article.views || 0,
    is_published: isPublished,
    updated_at: new Date().toISOString(),
  };
}

export function articleFromRow(row: Record<string, unknown>): Article {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    ingress: String(row.ingress),
    body: String(row.body),
    category: row.category as CategorySlug,
    articleType: row.article_type as ArticleType,
    author: (row.author as Article['author']) || { name: 'Bolagsrummets redaktion', role: 'Redaktionen', initials: 'BR', bio: '' },
    publishedAt: String(row.published_at),
    updatedAt: typeof row.updated_at === 'string' ? row.updated_at : undefined,
    readingTimeMinutes: typeof row.reading_time_minutes === 'number' ? row.reading_time_minutes : 1,
    coverImage: typeof row.cover_image === 'string' ? row.cover_image : '',
    coverCaption: typeof row.cover_caption === 'string' ? row.cover_caption : '',
    tags: Array.isArray(row.tags) ? row.tags as string[] : [],
    seoDescription: typeof row.seo_description === 'string' ? row.seo_description : String(row.ingress),
    isLead: Boolean(row.is_lead),
    isSecondaryHero: Boolean(row.is_secondary_hero),
    isWire: Boolean(row.is_wire),
    isSponsored: Boolean(row.is_sponsored),
    showBokixTip: Boolean(row.show_bokix_tip),
    keyTakeaways: Array.isArray(row.key_takeaways) ? row.key_takeaways as string[] : [],
    sources: Array.isArray(row.sources) ? row.sources as Article['sources'] : [],
    comparisonRows: Array.isArray(row.comparison_rows) ? row.comparison_rows as Article['comparisonRows'] : [],
    faqs: Array.isArray(row.faqs) ? row.faqs as Article['faqs'] : [],
    views: typeof row.views === 'number' ? row.views : 0,
  };
}

export function mergeArticles(localArticles: Article[], databaseArticles: Article[]) {
  const merged = new Map(localArticles.map((article) => [article.id, article]));
  for (const article of databaseArticles) merged.set(article.id, article);
  return [...merged.values()].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}
