import React from 'react';
import type { Metadata } from 'next';
import { getArticleBySlug, getSeedArticles } from '@/lib/articles';
import { siteConfig } from '@/lib/siteConfig';
import ArticleView from '@/components/ArticleView';
import JsonLd from '@/components/JsonLd';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: 'Artikel',
      description: siteConfig.description,
    };
  }

  return {
    title: article.title,
    description: article.seoDescription || article.ingress,
    openGraph: {
      type: 'article',
      title: article.title,
      description: article.seoDescription || article.ingress,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [article.author.name],
      images: [article.coverImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.seoDescription || article.ingress,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getSeedArticles();
  const article = getArticleBySlug(slug, all);

  return (
    <>
      {article && <JsonLd article={article} />}
      <ArticleView
        slug={slug}
        initialArticle={article}
        initialAllArticles={all}
      />
    </>
  );
}
