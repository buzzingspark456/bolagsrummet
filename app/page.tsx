import React from 'react';
import type { Metadata } from 'next';
import { getSeedArticles } from '@/lib/articles';
import HomePortal from '@/components/HomePortal';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const articles = getSeedArticles();
  return <HomePortal initialArticles={articles} />;
}
