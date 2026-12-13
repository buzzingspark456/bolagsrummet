import React from 'react';
import type { Metadata } from 'next';
import { getSeedArticles } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';
import HomePortal from '@/components/HomePortal';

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

  return (
    <HomePortal initialArticles={articles} />
  );
}
