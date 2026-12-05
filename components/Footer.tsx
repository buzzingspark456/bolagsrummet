import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const topicLinks = [
  ['Nyheter', '/kategori/nyheter'],
  ['Näringsliv', '/kategori/naringsliv'],
  ['Företagande', '/kategori/foretagande'],
  ['Ekonomi & marknad', '/kategori/ekonomi-politik'],
  ['Tech & AI', '/kategori/tech-innovation'],
  ['Analys & tester', '/kategori/debatt-analys'],
] as const;

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#DCE5EC] bg-white text-[#334B5C]">
      <div className="bg-[#102B3F] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-6 md:flex-row md:items-center md:justify-between md:py-9">
          <div>
            <p className="font-headline text-xl font-semibold">Följ det som påverkar företag.</p>
            <p className="mt-1 text-sm text-white/65">Nyheter, analyser och guider från Bolagsrummet.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/anmalan" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]">Prenumerera <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/annonsera" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/25 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10">Annonsera <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-5 py-10 sm:px-6 md:grid-cols-12 md:gap-8 md:py-12">
        <div className="col-span-2 md:col-span-4">
          <Link href="/" aria-label="Bolagsrummet – startsida" className="inline-block font-headline text-xl font-bold tracking-tight text-[#2563EB]">BOLAGSRUMMET</Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">Sakliga nyheter och perspektiv om företagen, ekonomin och tekniken som formar Sverige.</p>
          <a href={`mailto:${siteConfig.contactEmail}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#315F7F] transition hover:text-[#2563EB]"><Mail className="h-4 w-4" />{siteConfig.contactEmail}</a>
        </div>

        <nav aria-label="Ämnen" className="col-span-2 md:col-span-4">
          <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[.17em] text-slate-400">Utforska ämnen</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {topicLinks.map(([label, href]) => <li key={href}><Link href={href} className="transition hover:text-[#2563EB]">{label}</Link></li>)}
          </ul>
        </nav>

        <nav aria-label="Tjänster" className="col-span-1 md:col-span-2">
          <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[.17em] text-slate-400">För läsare</h2>
          <ul className="space-y-3 text-sm">
            <li><Link href="/anmalan" className="transition hover:text-[#2563EB]">Nyhetsbrevet</Link></li>
            <li><Link href="/sok" className="transition hover:text-[#2563EB]">Sök i arkivet</Link></li>
            <li><Link href="/logga-in" className="transition hover:text-[#2563EB]">Logga in</Link></li>
          </ul>
        </nav>

        <nav aria-label="Om Bolagsrummet" className="col-span-1 md:col-span-2">
          <h2 className="mb-4 text-[10px] font-bold uppercase tracking-[.17em] text-slate-400">Om oss</h2>
          <ul className="space-y-3 text-sm">
            <li><Link href="/redaktionen" className="transition hover:text-[#2563EB]">Redaktionen</Link></li>
            <li><Link href="/integritetspolicy" className="transition hover:text-[#2563EB]">Integritetspolicy</Link></li>
            <li><Link href="/cookiepolicy" className="transition hover:text-[#2563EB]">Cookiepolicy</Link></li>
            <li><Link href="/annonspolicy" className="transition hover:text-[#2563EB]">Annonsmärkning</Link></li>
            <li><Link href="/redaktionella-riktlinjer" className="transition hover:text-[#2563EB]">Redaktionella riktlinjer</Link></li>
            <li><Link href="/cookiepolicy#cookieinstaellningar" className="transition hover:text-[#2563EB]">Cookieinställningar</Link></li>
            <li><Link href="/annonsera" className="transition hover:text-[#2563EB]">För företag</Link></li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-slate-200 bg-[#F8FAFC]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-[11px] text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.publisherName} · {siteConfig.domainName}</p>
          <p>Redaktionellt innehåll och annonser hålls tydligt åtskilda.</p>
        </div>
      </div>
    </footer>
  );
}
