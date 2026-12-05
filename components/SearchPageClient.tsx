'use client';

import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import type { Article } from '@/lib/types';
import { searchArticles } from '@/lib/articles';
import ArticleCard from './ArticleCard';
import { getAllClientArticles } from '@/lib/supabase/articles-client';

export default function SearchPageClient({
  initialQuery,
  initialArticles,
}: {
  initialQuery: string;
  initialArticles: Article[];
}) {
  const [query, setQuery] = useState(initialQuery);
  const [articles, setArticles] = useState<Article[]>(initialArticles);

  useEffect(() => {
    let active = true;
    void getAllClientArticles().then((refreshed) => { if (active) setArticles(refreshed); });
    return () => { active = false; };
  }, []);

  const results = searchArticles(query, articles);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="bg-white border border-[#DCD8D0] p-6 sm:p-8 space-y-4">
        <h1 className="font-headline text-3xl font-bold text-[#111111]">
          Sök i tidningens arkiv
        </h1>
        <p className="text-sm text-[#57534E]">
          Sök bland nyheter, analyser, guider och näringslivsartiklar.
        </p>

        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#57534E]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Skriv sökord t.ex. Riksbanken, 3:12, export, Bokix, moms..."
            className="w-full pl-10 pr-4 py-3 text-sm bg-[#F7F5F0] border border-[#DCD8D0] text-[#111111] focus:outline-none focus:border-[#173D58]"
          />
        </div>

        <div className="text-xs text-[#57534E]">
          Visar <strong className="text-[#111111]">{results.length}</strong>{' '}
          {results.length === 1 ? 'träff' : 'träffar'}
          {query.trim() ? ` för "${query.trim()}"` : ''}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {results.map((art) => (
          <ArticleCard key={art.id} article={art} />
        ))}
      </div>
    </main>
  );
}
