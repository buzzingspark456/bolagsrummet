import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { getSeedArticles } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = Date.now();
  const articles = mergeArticles(getSeedArticles(), await getPublishedArticlesServer())
    .filter((article) => new Date(article.publishedAt).getTime() <= now);
  const latestArticleDate = articles.reduce<Date | undefined>((latest, article) => {
    const date = new Date(article.updatedAt || article.publishedAt);
    return !latest || date > latest ? date : latest;
  }, undefined);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      ...(latestArticleDate ? { lastModified: latestArticleDate } : {}),
    },
    { url: `${siteConfig.url}/redaktionen` },
    { url: `${siteConfig.url}/annonsera` },
    { url: `${siteConfig.url}/anmalan` },
    { url: `${siteConfig.url}/integritetspolicy` },
    { url: `${siteConfig.url}/cookiepolicy` },
    { url: `${siteConfig.url}/annonspolicy` },
    { url: `${siteConfig.url}/redaktionella-riktlinjer` },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = siteConfig.categories.map((cat) => {
    const categoryArticles = articles.filter((article) => article.category === cat.slug);
    const lastModified = categoryArticles.reduce<Date | undefined>((latest, article) => {
      const date = new Date(article.updatedAt || article.publishedAt);
      return !latest || date > latest ? date : latest;
    }, undefined);

    return {
      url: `${siteConfig.url}/kategori/${cat.slug}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });

  const articleRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `${siteConfig.url}/artikel/${art.slug}`,
    lastModified: new Date(art.updatedAt || art.publishedAt),
    images: art.coverImage ? [new URL(art.coverImage, siteConfig.url).toString()] : undefined,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
