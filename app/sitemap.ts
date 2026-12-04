import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { getSeedArticles } from '@/lib/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getSeedArticles();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      lastModified: new Date('2026-12-03T17:15:00+01:00'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${siteConfig.url}/redaktionen`,
      lastModified: new Date('2026-12-03T00:00:00+01:00'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/annonsera`,
      lastModified: new Date('2026-12-03T00:00:00+01:00'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/anmalan`,
      lastModified: new Date('2026-12-04T00:00:00+01:00'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${siteConfig.url}/sok`,
      lastModified: new Date('2026-12-03T00:00:00+01:00'),
      changeFrequency: 'weekly',
      priority: 0.6,
    },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = siteConfig.categories.map((cat) => ({
    url: `${siteConfig.url}/kategori/${cat.slug}`,
    lastModified: new Date('2026-12-03T16:00:00+01:00'),
    changeFrequency: 'daily',
    priority: 0.85,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((art) => ({
    url: `${siteConfig.url}/artikel/${art.slug}`,
    lastModified: new Date(art.updatedAt || art.publishedAt),
    changeFrequency: 'weekly',
    priority: art.articleType === 'guide' || art.articleType === 'comparison' ? 0.9 : 0.8,
  }));

  return [...staticRoutes, ...categoryRoutes, ...articleRoutes];
}
