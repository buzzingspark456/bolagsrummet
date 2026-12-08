import React from 'react';
import type { Metadata } from 'next';
import { getSeedArticles } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';
import HomePortal from '@/components/HomePortal';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const [seedArticles, databaseArticles] = await Promise.all([
    Promise.resolve(getSeedArticles()),
    getPublishedArticlesServer(),
  ]);
  const articles = mergeArticles(seedArticles, databaseArticles);
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.displayName,
    url: siteConfig.url,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <HomePortal initialArticles={articles} />
    </>
  );
}
