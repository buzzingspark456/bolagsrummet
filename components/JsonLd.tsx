import React from 'react';
import type { Article } from '@/lib/types';
import { siteConfig, getCategoryMeta } from '@/lib/siteConfig';

export default function JsonLd({ article }: { article: Article }) {
  const category = getCategoryMeta(article.category);
  const articleUrl = `${siteConfig.url}/artikel/${article.slug}`;
  const imageUrl = new URL(article.coverImage, siteConfig.url).toString();

  const newsArticleSchema = {
    '@context': 'https://schema.org',
    '@type': article.articleType === 'news' ? 'NewsArticle' : 'Article',
    '@id': `${articleUrl}#article`,
    url: articleUrl,
    headline: article.title,
    description: article.seoDescription || article.ingress,
    image: [imageUrl],
    articleSection: category?.name || article.category,
    keywords: article.tags,
    inLanguage: 'sv-SE',
    isAccessibleForFree: true,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: article.author.role.toLowerCase().includes('redaktion')
      ? { '@type': 'Organization', name: article.author.name }
      : { '@type': 'Person', name: article.author.name },
    publisher: {
      '@type': 'Organization',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.displayName,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/brand/bolagsrummet-logo.png`,
        width: 600,
        height: 600,
      },
    },
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${siteConfig.url}/#website`,
      name: siteConfig.displayName,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Hem',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: category?.name || article.category,
        item: `${siteConfig.url}/kategori/${article.category}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };

  const faqSchema =
    article.faqs && article.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: article.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsArticleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
