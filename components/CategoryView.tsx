'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Article, ArticleType } from '@/lib/types';
import { getCategoryMeta } from '@/lib/siteConfig';
import { ARTICLES_UPDATED_EVENT, getArticlesByCategory, isYouthEnterpriseFocused } from '@/lib/articles';
import ArticleCard from './ArticleCard';
import { getAllClientArticles } from '@/lib/supabase/articles-client';

export default function CategoryView({
  categorySlug,
  initialArticles,
}: {
  categorySlug: string;
  initialArticles: Article[];
}) {
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [typeFilter, setTypeFilter] = useState<'all' | ArticleType>('all');
  const [visibleCount, setVisibleCount] = useState(9);

  useEffect(() => {
    let active = true;
    const sync = async () => {
      const all = await getAllClientArticles();
      if (!active) return;
      setArticles(getArticlesByCategory(categorySlug, all).filter((article) => !isYouthEnterpriseFocused(article)));
    };
    void sync();
    window.addEventListener(ARTICLES_UPDATED_EVENT, sync);
    return () => { active = false; window.removeEventListener(ARTICLES_UPDATED_EVENT, sync); };
  }, [categorySlug]);

  const category = getCategoryMeta(categorySlug);
  useEffect(() => setVisibleCount(9), [categorySlug, typeFilter]);
  const filtered =
    typeFilter === 'all'
      ? articles
      : articles.filter((a) => a.articleType === typeFilter);
  const visibleArticles = filtered.slice(0, visibleCount);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <header className="bg-white border border-[#DCD8D0] p-6 sm:p-8">
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-[#111111] mb-2">
          {category?.name || categorySlug}
        </h1>
        <p className="text-sm sm:text-base text-[#262626] max-w-3xl leading-relaxed">
          {category?.description}
        </p>

        <div aria-label="Filtrera artiklar" className="flex flex-wrap items-center gap-2 mt-6 pt-5 border-t border-[#DCD8D0] text-xs font-semibold">
          {[
            { id: 'all', label: 'Alla' },
            { id: 'news', label: 'Nyheter' },
            { id: 'guide', label: 'Guider' },
            { id: 'comparison', label: 'Tester & Analys' },
            { id: 'native', label: 'Partnerinnehåll' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setTypeFilter(f.id as 'all' | ArticleType)}
              aria-pressed={typeFilter === f.id}
              className={`rounded-full border px-4 py-2 transition-colors ${
                typeFilter === f.id
                  ? 'border-[#102B3F] bg-[#102B3F] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-[#173D58] hover:text-[#102B3F]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#DCD8D0] p-12 text-center space-y-3">
          <p className="text-sm text-[#57534E]">
            Inga artiklar hittades under detta filter i avdelningen.
          </p>
          <button
            onClick={() => setTypeFilter('all')}
            className="text-xs font-semibold text-[#173D58] hover:underline"
          >
            Visa alla artiklar i {category?.name}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleArticles.map((art) => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      )}

      {filtered.length > visibleCount && (
        <div className="flex flex-col items-center gap-2 pt-2">
          <p className="text-xs text-slate-500">Visar {visibleArticles.length} av {filtered.length} artiklar</p>
          <button onClick={() => setVisibleCount((count) => count + 9)} className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102B3F] transition-colors hover:border-[#173D58] hover:text-[#102B3F]">
            Visa fler artiklar
          </button>
        </div>
      )}

      <div className="pt-4">
        <Link href="/" className="text-xs font-semibold text-[#173D58] hover:underline">
          ← Tillbaka till startsidan
        </Link>
      </div>

    </main>
  );
}
