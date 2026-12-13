import { getSeedArticles } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-dynamic';

// Google News sitemaps may only contain articles published in the last two days.
const MAX_AGE_MS = 48 * 60 * 60 * 1000;
const MAX_URLS = 1000;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const now = Date.now();
  const articles = mergeArticles(getSeedArticles(), await getPublishedArticlesServer())
    .filter((article) => {
      if (article.articleType !== 'news' || article.isSponsored) return false;
      const published = new Date(article.publishedAt).getTime();
      return Number.isFinite(published) && published <= now && now - published <= MAX_AGE_MS;
    })
    .slice(0, MAX_URLS);

  const entries = articles
    .map((article) => {
      const loc = `${siteConfig.url}/artikel/${article.slug}`;
      const publicationDate = new Date(article.publishedAt).toISOString();
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <news:news>
      <news:publication>
        <news:name>${escapeXml(siteConfig.displayName)}</news:name>
        <news:language>sv</news:language>
      </news:publication>
      <news:publication_date>${publicationDate}</news:publication_date>
      <news:title>${escapeXml(article.title)}</news:title>
    </news:news>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${entries}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
