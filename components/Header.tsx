'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, Search, X } from 'lucide-react';
import { formatTodaySwedishHeader } from '@/lib/articles';
import { siteConfig } from '@/lib/siteConfig';
import SearchModal from './SearchModal';

const categories = [
  { title: 'Nyheter', href: '/kategori/nyheter' },
  { title: 'Näringsliv', href: '/kategori/naringsliv' },
  { title: 'Företagande', href: '/kategori/foretagande' },
  { title: 'Ekonomi & marknad', href: '/kategori/ekonomi-politik' },
  { title: 'Tech & AI', href: '/kategori/tech-innovation' },
  { title: 'Analys & tester', href: '/kategori/debatt-analys' },
] as const;

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [todayLabel] = useState(() => formatTodaySwedishHeader());

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="border-b border-[#E5ECF2] bg-[#F3F7FA] text-[11px] text-slate-600">
          <div className="mx-auto flex min-h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap sm:gap-4">
              <span className="font-medium text-slate-800">{todayLabel}</span>
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#173D58]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#315F7F]" /> Just nu
              </span>
              <Link className="transition-colors hover:text-[#173D58]" href="/kategori/ekonomi-politik">Ränteläget</Link>
              <Link className="hidden transition-colors hover:text-[#173D58] sm:inline" href="/kategori/foretagande">Skatt & moms</Link>
              <Link className="hidden transition-colors hover:text-[#173D58] md:inline" href="/kategori/naringsliv">Svenskt näringsliv</Link>
            </div>
            <a className="hidden whitespace-nowrap font-semibold text-[#173D58] transition-colors hover:text-[#315F7F] sm:inline" href={`mailto:${siteConfig.contactEmail}`}>Tipsa redaktionen</a>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="flex min-h-[68px] items-center justify-between gap-2 sm:min-h-[72px] sm:gap-4">
            <div className="flex min-w-0 shrink-0 items-center gap-1 sm:gap-2">
              <button onClick={() => setMobileOpen(true)} className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-[#102B3F] hover:bg-[#F1F4F7] lg:hidden" aria-label="Öppna ämnesmeny">
                <Menu className="h-5 w-5 text-[#102B3F]" />
              </button>
              <Link href="/" className="group whitespace-nowrap leading-none" aria-label="Bolagsrummet – startsida">
                <span className="font-headline text-[21px] font-bold tracking-[-.045em] text-[#2563EB] sm:text-[25px]">BOLAGSRUMMET</span>
              </Link>
            </div>

            <nav aria-label="Ämnen" className="hidden min-w-0 flex-1 items-center justify-center gap-2 xl:flex xl:gap-3 2xl:gap-5">
              {categories.map((category) => (
                <Link key={category.href} className="whitespace-nowrap text-[12px] font-semibold text-[#202A32] transition-colors hover:text-[#2563EB] 2xl:text-[13px]" href={category.href}>
                  {category.title}
                </Link>
              ))}
            </nav>

            <div className="flex shrink-0 items-center gap-0.5 sm:gap-2">
              <button onClick={() => setSearchOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-full text-[#102B3F] hover:bg-slate-100" aria-label="Sök artiklar" title="Sök (⌘K)">
                <Search className="h-5 w-5" />
              </button>
              <Link href="/logga-in" className="whitespace-nowrap rounded-md px-2 py-2.5 text-[11px] font-semibold text-[#102B3F] transition-colors hover:bg-[#F1F4F7] sm:px-3 sm:text-xs">Logga in</Link>
              <Link href="/anmalan" className="whitespace-nowrap rounded-md bg-[#2563EB] px-3 py-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:px-4 sm:text-xs">
                <span className="sm:hidden">Prenumerera</span><span className="hidden sm:inline">Prenumerera</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-slate-950/40" onClick={closeMenu} aria-label="Stäng meny" />
          <div className="absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5">
              <Link href="/" onClick={closeMenu} className="font-headline text-lg font-bold text-[#2563EB]">BOLAGSRUMMET</Link>
              <button onClick={closeMenu} aria-label="Stäng meny" className="rounded-full p-2 text-slate-600 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <nav aria-label="Ämnen" className="flex-1 overflow-y-auto p-4">
              <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Utforska ämnen</p>
              {categories.map((category) => (
                <Link key={category.href} onClick={closeMenu} href={category.href} className="flex items-center justify-between border-b border-slate-100 px-3 py-3.5 text-sm font-semibold text-[#202A32] hover:text-[#2563EB]">
                  {category.title}<span aria-hidden="true" className="text-slate-300">→</span>
                </Link>
              ))}
              <div className="mt-5 grid grid-cols-2 gap-2">
                <Link href="/logga-in" onClick={closeMenu} className="rounded-md border border-slate-200 px-3 py-2.5 text-center text-xs font-semibold text-slate-700">Logga in</Link>
                <Link href="/anmalan" onClick={closeMenu} className="rounded-md bg-[#2563EB] px-3 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#1D4ED8]">Prenumerera</Link>
              </div>
            </nav>
          </div>
        </div>
      )}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
