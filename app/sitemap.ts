import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { getSeedArticles } from '@/lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getSeedArticles();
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
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
