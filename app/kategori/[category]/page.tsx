import React from 'react';
import type { Metadata } from 'next';
import { getCategoryMeta, siteConfig } from '@/lib/siteConfig';
import { getArticlesByCategory, isYouthEnterpriseFocused } from '@/lib/articles';
import CategoryView from '@/components/CategoryView';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getCategoryMeta(category);

  return {
    title: meta?.seoTitle || `${category} | ${siteConfig.domainName}`,
    description: meta?.seoDescription || siteConfig.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const initialArticles = getArticlesByCategory(category).filter((article) => !isYouthEnterpriseFocused(article));

  return (
    <CategoryView
      categorySlug={category}
      initialArticles={initialArticles}
    />
  );
}
