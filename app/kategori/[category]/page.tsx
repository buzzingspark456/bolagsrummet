import React from 'react';
import type { Metadata } from 'next';
import { getCategoryMeta } from '@/lib/siteConfig';
import { getArticlesByCategory, isYouthEnterpriseFocused } from '@/lib/articles';
import CategoryView from '@/components/CategoryView';
import { notFound } from 'next/navigation';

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
  const initialArticles = getArticlesByCategory(category).filter((article) => !isYouthEnterpriseFocused(article));

  return (
    <CategoryView
      categorySlug={category}
      initialArticles={initialArticles}
    />
  );
}
