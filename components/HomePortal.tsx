'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import type { Article } from '@/lib/types';
import { getCategoryMeta } from '@/lib/siteConfig';
import { ARTICLES_UPDATED_EVENT, formatSwedishDate, isYouthEnterpriseFocused } from '@/lib/articles';
import ArticleCard from './ArticleCard';
import AdSlot from './AdSlot';
import { getAllClientArticles } from '@/lib/supabase/articles-client';

export default function HomePortal({ initialArticles }: { initialArticles: Article[] }) {
  const [articles, setArticles] = useState(initialArticles);
  useEffect(() => {
    let active = true;
    const refresh = async () => {
      const refreshed = await getAllClientArticles();
      if (active) setArticles(refreshed);
    };
    void refresh();
    window.addEventListener(ARTICLES_UPDATED_EVENT, refresh);
    return () => { active = false; window.removeEventListener(ARTICLES_UPDATED_EVENT, refresh); };
  }, []);

  const { lead, latest, featured, partners, business, economy, innovation, more } = useMemo(() => {
    const editorial = articles.filter((article) => !article.isSponsored);
    // Keep the hero current: the newest published editorial item becomes lead.
    // A manually pinned lead only wins when it is at least as recent.
    const newestEditorial = editorial[0];
    const pinnedLead = editorial.find((article) => article.isLead);
    const leadArticle = pinnedLead && newestEditorial &&
      new Date(pinnedLead.publishedAt).getTime() >= new Date(newestEditorial.publishedAt).getTime()
      ? pinnedLead
      : newestEditorial;
    const used = new Set(leadArticle ? [leadArticle.id] : []);
    const newsEligible = (article: Article) => !article.isSponsored && !isYouthEnterpriseFocused(article);
    const wire = articles.filter((article) => article.id !== leadArticle?.id && article.isWire && newsEligible(article));
    const latestArticles = [...wire, ...editorial.filter((article) => article.id !== leadArticle?.id && !wire.some((item) => item.id === article.id) && newsEligible(article))].slice(0, 5);
    latestArticles.forEach((article) => used.add(article.id));
    const remaining = articles.filter((article) => !used.has(article.id));
    const ordinary = remaining.filter((article) => !article.isSponsored && newsEligible(article)).slice(0, 2);
    ordinary.forEach((article) => used.add(article.id));
    const partnerArticles = articles.filter((article) => article.isSponsored && !isYouthEnterpriseFocused(article)).slice(0, 3);
    const featuredArticles = ordinary;
    const rest = articles.filter((article) => !used.has(article.id) && newsEligible(article));
    const businessArticles = rest.filter((article) => article.category === 'foretagande' || article.category === 'naringsliv').slice(0, 4);
    const economyArticles = rest.filter((article) => article.category === 'ekonomi-politik').slice(0, 4);
    const innovationArticles = rest.filter((article) => article.category === 'tech-innovation' || article.category === 'debatt-analys').slice(0, 4);
    const sectionIds = new Set([...businessArticles, ...economyArticles, ...innovationArticles].map((article) => article.id));
    return {
      lead: leadArticle,
      latest: latestArticles,
      featured: featuredArticles,
      partners: partnerArticles,
      business: businessArticles,
      economy: economyArticles,
      innovation: innovationArticles,
      more: rest.filter((article) => !sectionIds.has(article.id)),
    };
  }, [articles]);

  const leadCategory = lead ? getCategoryMeta(lead.category) : undefined;
  return (
    <main className="space-y-14 pb-16 sm:space-y-20">
      <section aria-label="Huvudnyheter" className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 border-b border-slate-200 pb-5"><p className="mb-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#173D58]">Bolagsrummet · Nyheter & insikter</p><h1 className="font-headline text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Det viktiga. Förklarat.</h1></div>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {lead && <article className="lg:col-span-8"><Link href={`/artikel/${lead.slug}`} className="group block"><div className="mb-6 aspect-[16/9] overflow-hidden rounded-lg bg-slate-100"><img src={lead.coverImage} alt={lead.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" /></div><div className="mb-3 text-xs font-bold uppercase tracking-wider text-[#173D58]">{leadCategory?.name ?? 'Nyheter'}</div><h2 className="mb-4 max-w-4xl font-headline text-3xl font-semibold leading-[1.1] tracking-tight text-[#102B3F] sm:text-5xl">{lead.title}</h2><p className="mb-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">{lead.ingress}</p><div className="flex flex-wrap items-center gap-3 text-xs text-slate-500"><span className="font-semibold text-slate-800">{lead.author.name}</span><span>·</span><span>{formatSwedishDate(lead.publishedAt)}</span><span>·</span><span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{lead.readingTimeMinutes} min</span></div></Link></article>}
          <aside className="border-t-2 border-[#1769D2] bg-[#F4F7FB] px-4 pb-5 pt-4 sm:px-5 lg:col-span-4"><div className="mb-1 flex items-center justify-between border-b border-[#DDE6EF] pb-4"><div className="flex items-center gap-2.5"><span className="h-2 w-2 rounded-full bg-[#1769D2]" /><h2 className="font-headline text-lg font-semibold text-[#102B3F]">Senaste nytt</h2></div><span className="text-[10px] font-semibold uppercase tracking-[.13em] text-[#718093]">Uppdaterat</span></div><div className="divide-y divide-[#DEE6EE]">{latest.map((article) => <ArticleCard key={article.id} article={article} variant="compact" />)}</div><Link href="/kategori/nyheter" className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-[#CFDCE8] bg-white px-3 py-2 text-xs font-semibold text-[#225F9E] transition-colors hover:border-[#A9C6E2] hover:bg-[#F9FBFE]">Visa alla nyheter <ArrowRight className="h-3.5 w-3.5" /></Link></aside>
        </div>
      </section>
      {featured.length > 0 && <section className="mx-auto max-w-7xl px-4 sm:px-6"><div className="mb-7 flex items-end justify-between border-b border-slate-200 pb-4"><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#173D58]">Redaktionens urval</p><h2 className="font-headline text-3xl font-semibold text-slate-900">Utvalt just nu</h2></div><Link href="/kategori/nyheter" className="hidden items-center gap-1 text-sm font-medium text-slate-600 hover:text-[#173D58] sm:flex">Fler artiklar <ArrowRight className="h-4 w-4" /></Link></div><div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">{featured.map((article) => <ArticleCard key={article.id} article={article} />)}</div></section>}
      <section aria-label="Annons" className="mx-auto w-full max-w-7xl px-4 sm:px-6"><AdSlot position="mid-rectangle" /></section>
      {business.length > 0 && <section className="mx-auto max-w-7xl px-4 sm:px-6"><div className="mb-7 flex items-end justify-between border-b border-slate-200 pb-4"><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#173D58]">Bolagen och människorna bakom</p><h2 className="font-headline text-3xl font-semibold text-slate-900">Så drivs och utvecklas företag</h2></div><Link href="/kategori/foretagande" className="inline-flex items-center gap-1 text-sm font-semibold text-[#173D58]">Allt om företagande <ArrowRight className="h-4 w-4" /></Link></div><div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">{business.map((article) => <ArticleCard key={article.id} article={article} />)}</div></section>}
      {economy.length > 0 && <section className="bg-[#F8FAFC] py-12 sm:py-16"><div className="mx-auto max-w-7xl px-4 sm:px-6"><div className="mb-7 flex items-end justify-between border-b border-slate-200 pb-4"><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#173D58]">Räntor, skatter & konjunktur</p><h2 className="font-headline text-3xl font-semibold text-slate-900">Ekonomi & marknad</h2></div><Link href="/kategori/ekonomi-politik" className="inline-flex items-center gap-1 text-sm font-semibold text-[#173D58]">Utforska ämnet <ArrowRight className="h-4 w-4" /></Link></div><div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">{economy.map((article) => <ArticleCard key={article.id} article={article} />)}</div></div></section>}
      {innovation.length > 0 && <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><div className="mb-7 flex items-end justify-between border-b border-slate-200 pb-4"><div><p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#173D58]">Digitalisering, AI & verktyg</p><h2 className="font-headline text-3xl font-semibold text-slate-900">Teknik & insikter</h2></div><Link href="/kategori/tech-innovation" className="inline-flex items-center gap-1 text-sm font-semibold text-[#173D58]">Fler tekniknyheter <ArrowRight className="h-4 w-4" /></Link></div><div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">{innovation.map((article) => <ArticleCard key={article.id} article={article} />)}</div></section>}
      {more.length > 0 && <section className="mx-auto max-w-7xl px-4 sm:px-6"><div className="mb-7 border-b border-slate-200 pb-4"><p className="mb-1 text-xs font-bold uppercase tracking-widest text-[#173D58]">Fler perspektiv</p><h2 className="font-headline text-3xl font-semibold text-slate-900">Fler artiklar</h2></div><div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">{more.map((article) => <ArticleCard key={article.id} article={article} />)}</div></section>}
      {partners.length > 0 && <section aria-label="Partnerinnehåll från Bokix" className="mx-auto w-full max-w-7xl px-4 sm:px-6"><div className="grid items-start gap-6 border-y border-slate-200 py-7 md:grid-cols-12"><div className="md:col-span-4"><p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-slate-500">Annons · Partnerstudio</p><h2 className="font-headline text-2xl font-semibold text-slate-900">Företagstips från Bokix</h2><p className="mt-2 text-sm leading-6 text-slate-600">Kommersiella artiklar framtagna tillsammans med Bokix.</p></div><div className="grid gap-5 sm:grid-cols-2 md:col-span-8">{partners.map((article) => <ArticleCard key={article.id} article={article} />)}</div></div></section>}
    </main>
  );
}
