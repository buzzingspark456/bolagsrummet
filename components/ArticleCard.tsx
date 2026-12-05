import React from 'react';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import type { Article } from '@/lib/types';
import { getCategoryMeta } from '@/lib/siteConfig';
import { formatSwedishDate } from '@/lib/articles';

interface ArticleCardProps {
  article: Article;
  variant?: 'standard' | 'compact' | 'horizontal';
}

export default function ArticleCard({
  article,
  variant = 'standard',
}: ArticleCardProps) {
  const category = getCategoryMeta(article.category);
  const isNative = article.articleType === 'native' || article.isSponsored;

  if (variant === 'compact') {
    return (
      <Link
        href={`/artikel/${article.slug}`}
        className="group -mx-2.5 flex gap-3 rounded-md px-2.5 py-4 transition-colors hover:bg-white/80"
      >
        <div className="w-12 shrink-0 pt-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#49647D]">
          {article.wireTime || formatSwedishDate(article.publishedAt).slice(0, 5)}
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[.12em]">
            {isNative ? <span className="text-[#1769D2]">Annons · Partner</span> : <span className="text-[#627384]">{category?.shortName}</span>}
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#9AAEC1]" />
            <span className="font-medium tracking-normal text-[#8190A0]">{article.readingTimeMinutes} min</span>
          </div>
          <h3 className="font-headline text-[16px] font-semibold leading-snug text-[#202A32] transition-colors group-hover:text-[#174E83]">
            {article.title}
          </h3>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link
        href={`/artikel/${article.slug}`}
        className={`group grid grid-cols-12 gap-4 rounded-md bg-white border p-4 transition-all hover:shadow-sm ${
          isNative
            ? 'border-blue-200 bg-blue-50/30 hover:border-blue-300'
            : 'border-[#D9E0E2] hover:border-[#B8CBD9]'
        }`}
      >
        <div className="col-span-4 aspect-[16/10] overflow-hidden bg-stone-100">
          <img
            src={article.coverImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
          />
        </div>
        <div className="col-span-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              {isNative ? (
                <span className="bg-blue-50 text-blue-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  ANNONS • I samarbete med Bokix
                </span>
              ) : (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#173D58]">
                  {category?.name}
                </span>
              )}
            </div>
            <h3 className="font-headline text-base sm:text-lg font-bold text-[#102B3F] leading-snug">
              {article.title}
            </h3>
          </div>
          <div className="mt-2 text-xs text-[#68757E] flex items-center gap-2">
            <span>{article.author.name}</span>
            <span>•</span>
            <span>{formatSwedishDate(article.publishedAt)}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/artikel/${article.slug}`}
      className={`group flex flex-col bg-white border rounded-md overflow-hidden transition-all hover:shadow-md h-full ${
        isNative
          ? 'border-blue-200 bg-blue-50/30 hover:border-blue-300'
          : 'border-[#D9E0E2] hover:border-[#B8CBD9]'
      }`}
    >
      <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8ECEC] border-b border-[#D9E0E2]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            {isNative ? (
              <span className="bg-blue-50 text-blue-800 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                ANNONS • I samarbete med Bokix
              </span>
            ) : (
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#173D58]">
                {category?.name}
              </span>
            )}
            {article.articleType === 'guide' && (
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#EEF4F8] text-[#102B3F] px-2 py-0.5 rounded-sm">
                Guide
              </span>
            )}
            {article.articleType === 'comparison' && (
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-[#EEF2F4] text-[#38434B] px-2 py-0.5 rounded-sm">
                Analys & Test
              </span>
            )}
          </div>

          <h3 className="font-headline text-xl font-bold text-[#102B3F] leading-snug mb-2">
            {article.title}
          </h3>
          <p className="text-sm text-[#38434B] leading-relaxed line-clamp-3">
            {article.ingress}
          </p>
        </div>

        <div className="pt-4 mt-4 border-t border-[#D9E0E2] flex items-center justify-between text-xs text-[#68757E]">
          <span className="font-medium text-[#38434B]">{article.author.name}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readingTimeMinutes} min
          </span>
        </div>
      </div>
    </Link>
  );
}
