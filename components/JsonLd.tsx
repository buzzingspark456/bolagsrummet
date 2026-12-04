import React from 'react';
import type { Article } from '@/lib/types';
import { siteConfig, getCategoryMeta } from '@/lib/siteConfig';

export default function JsonLd({ article }: { article: Article }) {
  const category = getCategoryMeta(article.category);
  const articleUrl = `${siteConfig.url}/artikel/${article.slug}`;

  const newsArticleSchema = {
    '@context': 'https://schema.org',
    '@type': article.articleType === 'news' ? 'NewsArticle' : 'Article',
    headline: article.title,
    description: article.seoDescription || article.ingress,
    image: [`${siteConfig.url}${article.coverImage}`],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      '@type': 'Person',
      name: article.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.domainName,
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
