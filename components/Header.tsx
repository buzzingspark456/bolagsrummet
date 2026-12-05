'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Menu, Search, X } from 'lucide-react';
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
  const [topicsOpen, setTopicsOpen] = useState(false);
  const [todayLabel] = useState(() => formatTodaySwedishHeader());
  const menuRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!topicsOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) setTopicsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTopicsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [topicsOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="border-b border-[#E7ECF1] bg-[#F7F9FC] text-[11px] text-[#526170]">
          <div className="mx-auto flex min-h-8 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap sm:gap-4">
              <span className="font-medium text-[#354657]">{todayLabel}</span>
              <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-[#B42332]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B42332]" /> Just nu
              </span>
              <Link className="transition-colors hover:text-[#1769D2]" href="/kategori/ekonomi-politik">Ränteläget</Link>
              <Link className="hidden transition-colors hover:text-[#1769D2] sm:inline" href="/kategori/foretagande">Skatt & moms</Link>
              <Link className="hidden transition-colors hover:text-[#1769D2] md:inline" href="/kategori/naringsliv">Svenskt näringsliv</Link>
            </div>
            <a className="hidden whitespace-nowrap rounded-full border border-[#DCE5ED] bg-white px-3 py-1 font-semibold text-[#354657] transition-colors hover:border-[#B8D0E8] hover:text-[#1769D2] sm:inline" href={`mailto:${siteConfig.contactEmail}`}>Tipsa redaktionen</a>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="flex min-h-[68px] items-center justify-between gap-2 sm:min-h-[72px] sm:gap-4">
            <div className="flex min-w-0 shrink-0 items-center gap-1 sm:gap-2">
              <button onClick={() => setMobileOpen(true)} className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-[#102B3F] hover:bg-[#F1F4F7] xl:hidden" aria-label="Öppna ämnesmeny">
                <Menu className="h-5 w-5 text-[#102B3F]" />
              </button>
              <Link href="/" className="group whitespace-nowrap leading-none" aria-label="Bolagsrummet – startsida">
                <span className="font-headline text-[21px] font-bold tracking-[-.045em] text-[#2563EB] sm:text-[25px]">BOLAGSRUMMET</span>
              </Link>
            </div>

            <nav aria-label="Ämnen" className="hidden min-w-0 flex-1 items-center justify-center gap-3 xl:flex 2xl:gap-5">
              {categories.slice(0, 3).map((category) => (
                <Link key={category.href} className="whitespace-nowrap text-[12px] font-semibold text-[#202A32] transition-colors hover:text-[#1769D2] 2xl:text-[13px]" href={category.href}>
                  {category.title}
                </Link>
              ))}
            </nav>

            <div className="hidden xl:block" ref={menuRef}>
              <button
                type="button"
                aria-expanded={topicsOpen}
                aria-controls="topics-megamenu"
                onClick={() => setTopicsOpen((open) => !open)}
                className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[12px] font-semibold transition-colors ${topicsOpen ? 'border-[#C9D7E2] bg-[#F3F7FA] text-[#102B3F]' : 'border-transparent text-[#202A32] hover:border-slate-200 hover:bg-slate-50'}`}
              >
                <Menu className="h-4 w-4" /> Meny <ArrowDown className={`h-3.5 w-3.5 transition-transform ${topicsOpen ? 'rotate-180' : ''}`} />
              </button>
              {topicsOpen && (
                <div id="topics-megamenu" className="absolute inset-x-0 top-full border-b border-[#DDE6ED] bg-[#F3F7FA] shadow-[0_20px_40px_-28px_rgba(16,43,63,.35)]" role="region" aria-label="Utforska Bolagsrummet">
                  <div className="mx-auto max-w-7xl px-6 pb-8 pt-7 2xl:px-8">
                    <div className="mb-7 flex items-baseline gap-4">
                      <h2 className="font-headline text-xl font-bold tracking-tight text-[#102B3F]">Hitta din väg.</h2>
                      <p className="text-sm text-slate-500">Nyheter och insikter för dig som följer företagande.</p>
                    </div>
                    <div className="grid grid-cols-3 gap-x-10 gap-y-7">
                      {[
                        { heading: 'Företag & marknad', links: [categories[0], categories[1]] },
                        { heading: 'Driva & växa', links: [categories[2], categories[3]] },
                        { heading: 'Teknik & perspektiv', links: [categories[4], categories[5]] },
                      ].map((group) => (
                        <section key={group.heading}>
                          <h3 className="border-b border-[#D6E0E8] pb-3 font-headline text-lg font-semibold text-[#102B3F]">{group.heading}</h3>
                          <ul className="mt-2 space-y-0.5">
                            {group.links.map((category) => (
                              <li key={category.href}>
                                <Link href={category.href} onClick={() => setTopicsOpen(false)} className="group flex items-center justify-between rounded-md py-2.5 pr-1 text-[13px] text-[#334B5C] transition-colors hover:text-[#2563EB]">
                                  {category.title}<ArrowRight className="h-3.5 w-3.5 text-[#8295A4] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-[#D6E0E8] pt-4 text-xs text-slate-500">
                      <span>Bolagsrummet · Företag, ekonomi och teknik</span>
                      <Link href="/redaktionen" onClick={() => setTopicsOpen(false)} className="font-semibold text-[#173D58] transition-colors hover:text-[#2563EB]">Om redaktionen <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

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
        <div className="fixed inset-0 z-50 xl:hidden">
          <button className="absolute inset-0 bg-slate-950/40" onClick={closeMenu} aria-label="Stäng meny" />
          <div className="absolute inset-y-0 left-0 flex w-[min(25rem,92vw)] flex-col bg-[#F3F7FA] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DDE6ED] bg-white px-5 py-5">
              <Link href="/" onClick={closeMenu} className="font-headline text-lg font-bold text-[#2563EB]">BOLAGSRUMMET</Link>
              <button onClick={closeMenu} aria-label="Stäng meny" className="rounded-full p-2 text-slate-600 hover:bg-slate-100"><X className="h-5 w-5" /></button>
            </div>
            <nav aria-label="Ämnen" className="flex-1 overflow-y-auto px-5 py-6">
              <div className="mb-6">
                <h2 className="font-headline text-xl font-bold tracking-tight text-[#102B3F]">Hitta din väg.</h2>
                <p className="mt-1 text-sm text-slate-500">Följ det som påverkar företag.</p>
              </div>
              {[
                { heading: 'Företag & marknad', links: [categories[0], categories[1]] },
                { heading: 'Driva & växa', links: [categories[2], categories[3]] },
                { heading: 'Teknik & perspektiv', links: [categories[4], categories[5]] },
              ].map((group) => (
                <section key={group.heading} className="mb-5">
                  <h3 className="border-b border-[#D6E0E8] pb-2.5 font-headline text-base font-semibold text-[#102B3F]">{group.heading}</h3>
                  <ul className="mt-1">
                    {group.links.map((category) => (
                      <li key={category.href}>
                        <Link onClick={closeMenu} href={category.href} className="flex items-center justify-between py-2.5 text-[13px] font-medium text-[#334B5C] transition-colors hover:text-[#2563EB]">
                          {category.title}<ArrowRight className="h-3.5 w-3.5 text-[#8295A4]" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
              <Link href="/redaktionen" onClick={closeMenu} className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#173D58] hover:text-[#2563EB]">Om redaktionen <ArrowRight className="h-3 w-3" /></Link>
            </nav>
            <div className="grid grid-cols-2 gap-2 border-t border-[#DDE6ED] bg-white p-4">
              <Link href="/logga-in" onClick={closeMenu} className="rounded-md border border-slate-200 px-3 py-2.5 text-center text-xs font-semibold text-slate-700">Logga in</Link>
              <Link href="/anmalan" onClick={closeMenu} className="rounded-md bg-[#2563EB] px-3 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#1D4ED8]">Prenumerera</Link>
            </div>
          </div>
        </div>
      )}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
