'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  Share2,
  Check,
  Mail,
  ChevronRight,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import type { Article } from '@/lib/types';
import { getCategoryMeta, siteConfig } from '@/lib/siteConfig';
import { ARTICLES_UPDATED_EVENT, formatSwedishDate, isYouthEnterpriseFocused, loadArticlesClient } from '@/lib/articles';
import ArticleRenderer from './ArticleRenderer';
import { BokixSidebarPromo } from './BokixCallout';
import ArticleCard from './ArticleCard';
import AdSlot from './AdSlot';

interface ArticleViewProps {
  slug: string;
  initialArticle?: Article;
  initialAllArticles: Article[];
}

export default function ArticleView({
  slug,
  initialArticle,
  initialAllArticles,
}: ArticleViewProps) {
  const [allArticles, setAllArticles] = useState<Article[]>(initialAllArticles);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sync = () => setAllArticles(loadArticlesClient());
    sync();
    window.addEventListener(ARTICLES_UPDATED_EVENT, sync);
    return () => window.removeEventListener(ARTICLES_UPDATED_EVENT, sync);
  }, []);

  const article =
    allArticles.find((a) => a.slug === slug) || initialArticle;

  if (!article) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <AlertCircle className="w-10 h-10 text-[#57534E] mx-auto" />
        <h1 className="font-headline text-3xl font-bold text-[#111111]">
          Artikeln hittades inte
        </h1>
        <p className="text-sm text-[#57534E]">
          Artikeln kan ha flyttats eller tagits bort från arkivet.
        </p>
        <Link
          href="/"
          className="inline-block px-5 py-2.5 text-xs font-semibold bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
        >
          Tillbaka till startsidan
        </Link>
      </main>
    );
  }

  const category = getCategoryMeta(article.category);
  const isNative = article.articleType === 'native' || article.isSponsored;

  const mostRead = allArticles
    .filter((a) => a.id !== article.id && !isYouthEnterpriseFocused(a))
    .slice(0, 5);

  const related = allArticles
    .filter((a) => a.id !== article.id && a.category === article.category && !isYouthEnterpriseFocused(a))
    .slice(0, 3);
  if (related.length < 3) {
    for (const candidate of allArticles) {
      if (
        candidate.id !== article.id &&
        !isYouthEnterpriseFocused(candidate) &&
        !related.some((r) => r.id === candidate.id)
      ) {
        related.push(candidate);
        if (related.length >= 3) break;
      }
    }
  }

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard?.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {isNative && (
        <div className="mb-6 bg-blue-50 border border-blue-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-blue-900">
          <span className="font-bold uppercase tracking-wider">
            ANNONS
          </span>
        </div>
      )}

      {/* Breadcrumb */}
      <nav
        aria-label="Brödsmulor"
        className="flex items-center gap-1.5 text-xs text-[#57534E] mb-5 overflow-x-auto whitespace-nowrap"
      >
        <Link href="/" className="hover:text-[#111111]">
          Startsida
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          href={`/kategori/${article.category}`}
          className="hover:text-[#111111] font-medium"
        >
          {category?.name || article.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#111111] truncate max-w-xs sm:max-w-md">
          {article.title}
        </span>
      </nav>

      {/* Main 2-Column Article Grid (8 + 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <article className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            {isNative ? (
              <span className="bg-blue-50 text-blue-800 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                ANNONS • I samarbete med Bokix
              </span>
            ) : (
              <Link
                href={`/kategori/${article.category}`}
                className="text-xs font-bold uppercase tracking-wider text-[#173D58] hover:underline"
              >
                {category?.name}
              </Link>
            )}
            {article.articleType === 'guide' && (
              <span className="bg-[#F1F6F9] text-[#173D58] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                Guide
              </span>
            )}
            {article.articleType === 'comparison' && (
              <span className="bg-[#EFECE5] text-[#111111] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                Oberoende test & analys
              </span>
            )}
          </div>

          <h1 className="font-headline text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#111111] leading-[1.12] mb-4">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#262626] leading-relaxed mb-6 font-normal">
            {article.ingress}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-[#DCD8D0] mb-6">
            <div className="flex items-center gap-3">
              {isNative ? (
                <div className="flex h-10 w-24 items-center justify-center rounded-full border border-slate-200 bg-white px-2">
                  <img src="/brand/bokix-ordmarke.svg" alt="Bokix" className="h-5 w-auto" />
                </div>
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-xs">
                  {article.author.initials}
                </div>
              )}
              <div className="text-xs">
                <div className="font-bold text-[#111111] text-sm">
                  {article.author.name}
                </div>
                <div className="text-[#57534E]">{article.author.role}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#57534E]">
              <span>Publicerad {formatSwedishDate(article.publishedAt)}</span>
              {article.updatedAt && (
                <>
                  <span>•</span>
                  <span>Uppdaterad {formatSwedishDate(article.updatedAt)}</span>
                </>
              )}
              <span>•</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#111111]">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTimeMinutes} min läsning
              </span>
            </div>
          </div>

          <figure className="mb-8">
            <div className="aspect-[16/9] w-full overflow-hidden bg-stone-200 border border-[#DCD8D0]">
              <img
                src={article.coverImage}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
            {article.coverCaption && (
              <figcaption className="text-xs text-[#57534E] mt-2 italic">
                {article.coverCaption}
              </figcaption>
            )}
          </figure>

          <ArticleRenderer article={article} />
          {article.sources && article.sources.length > 0 && (
            <section aria-labelledby="article-sources-title" className="mt-8 border-y border-[#DCD8D0] py-5">
              <h2 id="article-sources-title" className="font-headline text-lg font-bold text-[#111111]">
                Källor och underlag
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#57534E]">
                Uppgifter om planer, order och ekonomiska effekter kan vara bolagens egna uppgifter eller bedömningar.
              </p>
              <ul className="mt-3 space-y-2">
                {article.sources.map((source) => (
                  <li key={`${source.url}-${source.label}`}>
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-sm font-medium text-[#173D58] underline decoration-[#B8CBD9] underline-offset-2 hover:text-[#315F7F]"
                    >
                      <span>{source.label}</span>
                      <ExternalLink aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="my-10"><AdSlot position="in-article" /></div>

          {isNative && (
            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 text-xs text-blue-900 leading-relaxed">
              <img src="/brand/bokix-ordmarke.svg" alt="Bokix" className="mb-3 h-6 w-auto" />
              <p><strong>Om partnerinnehåll:</strong> Denna artikel är producerad i samarbete med Bokix. Bolagsrummet skiljer tydligt mellan redaktionella artiklar och kommersiella samarbeten.</p>
              <a
                href={siteConfig.partnerBrand.utmUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="mt-4 inline-flex items-center gap-2 bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                Läs mer
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}

          <div className="mt-10 pt-6 border-t border-[#DCD8D0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/sok?q=${encodeURIComponent(tag)}`}
                  className="text-xs bg-[#EFECE5] hover:bg-stone-300/60 text-[#262626] px-2.5 py-1 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DCD8D0] hover:bg-[#F7F5F0] font-medium text-[#111111]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#173D58]" />
                    Kopierad!
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    Kopiera länk
                  </>
                )}
              </button>
              <a
                href={`mailto:?subject=${encodeURIComponent(article.title)}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-[#DCD8D0] hover:bg-[#F7F5F0] font-medium text-[#111111]"
              >
                <Mail className="w-3.5 h-3.5" />
                Mejla
              </a>
            </div>
          </div>

          <div className="mt-8 bg-white border border-[#DCD8D0] p-5 flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center font-bold text-sm flex-shrink-0">
              {article.author.initials}
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#57534E]">
                Om skribenten
              </div>
              <div className="font-headline text-lg font-bold text-[#111111]">
                {article.author.name} — {article.author.role}
              </div>
              <p className="text-xs sm:text-sm text-[#262626] mt-1 leading-relaxed">
                {article.author.bio}
              </p>
            </div>
          </div>
        </article>

        {/* Sticky Right Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-6">
          <AdSlot position="sidebar-sticky" />
          <div className="lg:sticky lg:top-36 space-y-6">
            <div className="bg-white border border-[#DCD8D0] p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#111111] pb-3 border-b-2 border-[#111111]">
                Mest läst i dag
              </h3>
              <ol className="divide-y divide-[#DCD8D0]">
                {mostRead.map((item, idx) => (
                  <li key={item.id} className="py-3">
                    <Link
                      href={`/artikel/${item.slug}`}
                      className="group flex items-start gap-3"
                    >
                      <span className="font-headline text-2xl font-bold text-stone-300 leading-none">
                        {idx + 1}
                      </span>
                      <div>
                        {item.isSponsored && (
                          <span className="inline-block text-[9px] font-bold uppercase tracking-wider bg-blue-50 text-blue-800 px-1.5 py-0.2 mb-1">
                            Annons • Partner
                          </span>
                        )}
                        <h4 className="font-headline text-sm font-bold text-[#111111] leading-snug">
                          {item.title}
                        </h4>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            <BokixSidebarPromo />

            <div className="bg-[#EFECE5] border border-[#DCD8D0] p-5 space-y-2.5 text-xs">
              <div className="font-bold uppercase tracking-wider text-[#111111]">
                Populära analyser & guider
              </div>
              <ul className="space-y-2 text-[#173D58] font-medium">
                <li>
                  <Link
                    href="/artikel/enskild-firma-eller-aktiebolag-sa-valjer-du"
                    className="hover:underline inline-flex items-center gap-1"
                  >
                    Guide: Välja mellan enskild firma och aktiebolag
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/artikel/starta-aktiebolag-checklista-fore-forsta-fakturan"
                    className="hover:underline"
                  >
                    Starta aktiebolag: checklista före första fakturan
                  </Link>
                </li>
                <li>
                  <Link
                    href="/artikel/starta-ehandel-checklista-betalning-leverans-retur"
                    className="hover:underline"
                  >
                    Starta e-handel: betalning, leverans och returer
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Articles ("Läs också") */}
      <section className="mt-14 pt-8 border-t-2 border-[#111111]">
        <h2 className="font-headline text-2xl font-bold text-[#111111] mb-6">
          Läs också
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((rel) => (
            <ArticleCard key={rel.id} article={rel} />
          ))}
        </div>
      </section>

    </main>
  );
}
