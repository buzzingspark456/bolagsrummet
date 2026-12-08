import React from 'react';
import type { Metadata } from 'next';
import { getCategoryMeta } from '@/lib/siteConfig';
import { getArticlesByCategory, isYouthEnterpriseFocused } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';
import CategoryView from '@/components/CategoryView';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);

  if (!meta) {
    return { title: 'Kategori saknas', robots: { index: false, follow: false } };
  }

  return {
    title: meta.seoTitle,
    description: meta.seoDescription,
    alternates: { canonical: `/kategori/${meta.slug}` },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  if (!getCategoryMeta(category)) notFound();
  const [seedArticles, databaseArticles] = await Promise.all([
    Promise.resolve(getArticlesByCategory(category)),
    getPublishedArticlesServer(),
  ]);
  const initialArticles = mergeArticles(seedArticles, databaseArticles)
    .filter((article) => article.category === category && !isYouthEnterpriseFocused(article));

  return (
    <CategoryView
      categorySlug={category}
      initialArticles={initialArticles}
    />
  );
}
