import React from 'react';
import type { Metadata } from 'next';
import { getSeedArticles } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';
import SearchPageClient from '@/components/SearchPageClient';

export const metadata: Metadata = {
  title: 'Sök i nyhetsarkivet',
  description:
    'Sök bland svenska nyheter, skatteguider, tester av bokföringsprogram och företagande.',
  robots: { index: false, follow: true },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const sp = await searchParams;
  const query = sp.q || '';
  const initialArticles = mergeArticles(getSeedArticles(), await getPublishedArticlesServer());

  return (
    <SearchPageClient initialQuery={query} initialArticles={initialArticles} />
  );
}
