'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Search, X, ArrowRight, Clock } from 'lucide-react';
import { searchArticles, formatSwedishDate } from '@/lib/articles';
import { getCategoryMeta } from '@/lib/siteConfig';
import type { Article } from '@/lib/types';
import { getAllClientArticles } from '@/lib/supabase/articles-client';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    if (open) {
      void getAllClientArticles().then(setArticles);
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const results = query.trim()
    ? searchArticles(query, articles).slice(0, 6)
    : articles.slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#102B3F]/55 backdrop-blur-sm px-4 pt-16 sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-[#F7F6F2] border border-[#D9E0E2] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-4 border-b border-[#D9E0E2] bg-white">
          <Search className="w-5 h-5 text-[#173D58]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sök företag, ekonomi, börs och mer"
            className="flex-1 text-sm text-[#202A32] placeholder-[#87939A] focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-2 rounded-md text-[#68757E] hover:text-[#102B3F] hover:bg-[#EEF2F4]"
            aria-label="Stäng sök"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[420px] overflow-y-auto divide-y divide-[#D9E0E2] bg-white">
          <div className="px-4 py-2.5 bg-[#EEF2F4] text-[11px] font-semibold uppercase tracking-wider text-[#68757E]">
            {query.trim() ? `Träffar (${results.length})` : 'Senaste artiklarna'}
          </div>
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#68757E]">
              Inga artiklar matchade &ldquo;{query}&rdquo;. Testa ett annat sökord.
            </div>
          ) : (
            results.map((art) => {
              const cat = getCategoryMeta(art.category);
              return (
                  <Link
                  key={art.id}
                  href={`/artikel/${art.slug}`}
                  onClick={onClose}
                  className="block px-4 py-3.5 hover:bg-[#F7F6F2] transition-colors group"
                >
                  <div className="flex items-center gap-2 text-[11px] mb-1">
                    {art.isSponsored ? (
                      <span className="bg-blue-50 text-blue-800 px-1.5 py-0.5 font-semibold uppercase tracking-wide">
                        ANNONS • I samarbete med Bokix
                      </span>
                    ) : (
                      <span className="font-bold uppercase tracking-wider text-[#173D58]">
                        {cat?.name}
                      </span>
                    )}
                    <span className="text-[#68757E] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatSwedishDate(art.publishedAt)}
                    </span>
                  </div>
                  <div className="font-headline text-base font-bold text-[#102B3F] leading-snug">
                    {art.title}
                  </div>
                </Link>
              );
            })
          )}
        </div>

        <div className="px-4 py-3 bg-[#EEF2F4] border-t border-[#D9E0E2] flex items-center justify-between text-xs text-[#68757E]">
          <span>Tryck ESC för att stänga</span>
          <Link
            href={query.trim() ? `/sok?q=${encodeURIComponent(query)}` : '/sok'}
            onClick={onClose}
            className="inline-flex items-center gap-1 font-semibold text-[#102B3F] hover:underline"
          >
            Visa fullständig söksida
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
