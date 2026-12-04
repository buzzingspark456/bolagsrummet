import Link from 'next/link';
import { ArrowUpRight, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const readingLinks = [
  ['Nyheter', '/kategori/nyheter'],
  ['Näringsliv', '/kategori/naringsliv'],
  ['Företagande', '/kategori/foretagande'],
  ['Ekonomi & marknad', '/kategori/ekonomi-politik'],
  ['Tech & innovation', '/kategori/tech-innovation'],
  ['Analys & tester', '/kategori/debatt-analys'],
] as const;

export default function Footer() {
  return (
    <footer className="mt-16 border-t-[3px] border-[#173D58] bg-[#102B3F] text-white/75">
      <div className="mx-auto max-w-7xl px-5 pb-6 pt-12 sm:px-6 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-4 sm:col-span-2 lg:col-span-5">
            <Link href="/" aria-label="Bolagsrummet – startsida" className="inline-block font-headline text-2xl font-bold tracking-tight text-white">
              BOLAGSRUMMET
            </Link>
            <p className="max-w-sm text-sm leading-6 text-white/65">Nyheter och perspektiv om företagen, ekonomin och besluten som formar Sverige.</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition hover:text-white"><Mail className="h-4 w-4 text-[#AFC2D1]" />{siteConfig.contactEmail}</a>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#AFC2D1]">Läs Bolagsrummet</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-1">
              {readingLinks.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-white">{label}</Link></li>)}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#AFC2D1]">För läsare</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/anmalan" className="transition hover:text-white">Prenumerera</Link></li>
              <li><Link href="/logga-in" className="transition hover:text-white">Logga in</Link></li>
              <li><Link href="/sok" className="transition hover:text-white">Sök i arkivet</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[.18em] text-[#AFC2D1]">Om & kontakt</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/redaktionen" className="transition hover:text-white">Om redaktionen</Link></li>
              <li><Link href="/redaktionen#integritet" className="transition hover:text-white">Integritet & policy</Link></li>
              <li><Link href="/annonsera" className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#D8E4ED]">Annonsera <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-5 text-[11px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.publisherName} · {siteConfig.domainName}</p>
          <p>Redaktionellt innehåll och annonser hålls tydligt åtskilda.</p>
        </div>
      </div>
    </footer>
  );
}
