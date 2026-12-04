import React from 'react';
import { getSeedArticles } from '@/lib/articles';
import HomePortal from '@/components/HomePortal';

export default function HomePage() {
  const articles = getSeedArticles();
  return <HomePortal initialArticles={articles} />;
}
