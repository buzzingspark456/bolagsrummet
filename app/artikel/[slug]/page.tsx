import React from 'react';
import type { Metadata } from 'next';
import { getArticleBySlug, getSeedArticles } from '@/lib/articles';
import { getPublishedArticlesServer } from '@/lib/supabase/articles';
import { mergeArticles } from '@/lib/supabase/article-mapping';
import { siteConfig } from '@/lib/siteConfig';
import ArticleView from '@/components/ArticleView';
import JsonLd from '@/components/JsonLd';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const articles = mergeArticles(getSeedArticles(), await getPublishedArticlesServer());
  const article = getArticleBySlug(slug, articles);

  if (!article) {
    return {
      title: 'Artikel',
      description: siteConfig.description,
      robots: { index: false, follow: false },
    };
  }

  return {
    title: article.title,
    description: article.seoDescription || article.ingress,
    alternates: { canonical: `/artikel/${article.slug}` },
    keywords: article.tags,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.seoDescription || article.ingress,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [article.author.name],
      images: [{
        url: article.coverImage,
        alt: article.coverCaption || article.title,
      }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.seoDescription || article.ingress,
      images: [article.coverImage],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = mergeArticles(getSeedArticles(), await getPublishedArticlesServer());
  const article = getArticleBySlug(slug, all);

  if (!article) notFound();

  return (
    <>
      <JsonLd article={article} />
      <ArticleView
        slug={slug}
        initialArticle={article}
        initialAllArticles={all}
      />
    </>
  );
}
