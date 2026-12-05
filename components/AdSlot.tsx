import { ArrowUpRight, Check } from 'lucide-react';
import { adConfig, type AdPosition } from '@/lib/ads';

const logo = '/brand/bokix-ordmarke.svg';

function Label() {
  return (
    <span className="inline-flex items-center rounded-full border border-[#D8E1EA] bg-white/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.15em] text-[#526477]">
      Annons
    </span>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return <img src={logo} alt="Bokix" className={`${compact ? 'h-5' : 'h-6'} w-auto`} />;
}

function Cta({ href, compact = false }: { href: string; compact?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#1769D2] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1057B4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1769D2] ${compact ? 'w-full' : ''}`}
    >
      Prova Bokix gratis <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function FeatureList() {
  const features = ['Fakturor', 'Kvitton', 'Bokföring'];
  return (
    <ul className="flex w-full flex-nowrap items-center justify-between gap-2 text-[11px] font-medium text-[#425466] sm:justify-start sm:gap-x-5 sm:text-xs">
      {features.map((feature) => (
        <li key={feature} className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap sm:gap-2">
          <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#1769D2]" />
          {feature}
        </li>
      ))}
    </ul>
  );
}

export default function AdSlot({ position }: { position: AdPosition }) {
  const ad = adConfig[position];
  if (!ad.enabled) return null;

  if (position === 'sidebar-sticky') {
    return (
      <aside aria-label="Annons från Bokix" className="overflow-hidden rounded-xl border border-[#DCE5EC] bg-white shadow-sm">
        <div className="h-1 w-full bg-[#1769D2]" />
        <div className="p-5">
          <div className="mb-5 flex items-center justify-between gap-3"><Brand compact /><Label /></div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#1769D2]">Företagsekonomi, samlad</p>
          <h2 className="font-headline text-xl font-semibold leading-snug text-[#102B3F]">{ad.headline}</h2>
          <p className="mt-2 text-sm leading-6 text-[#5B6874]">{ad.copy}</p>
          <div className="my-4 border-y border-[#E8EDF2] py-3"><FeatureList /></div>
          <Cta href={ad.href} compact />
          <p className="mt-3 text-center text-[10px] leading-4 text-slate-400">Prova gratis i 30 dagar · Bokix villkor gäller</p>
        </div>
      </aside>
    );
  }

  if (position === 'in-article') {
    return (
      <aside aria-label="Annons från Bokix" className="my-9 rounded-xl border border-[#DCE5EC] bg-[#F4F8FC] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><Brand /><Label /></div>
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#1769D2]">För en smidigare vardag som företagare</p>
        <h2 className="font-headline text-xl font-semibold leading-snug text-[#102B3F]">{ad.headline}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52616E]">{ad.copy}</p>
        <div className="mt-4 flex flex-col gap-4 border-t border-[#DCE5EC] pt-4 sm:flex-row sm:items-center sm:justify-between"><FeatureList /><Cta href={ad.href} /></div>
      </aside>
    );
  }

  if (position === 'mid-rectangle') {
    return (
      <aside aria-label="Annons från Bokix" className="mx-auto grid max-w-5xl overflow-hidden rounded-xl border border-[#D9E4EF] bg-[#F1F6FC] shadow-sm md:grid-cols-[1fr_auto]">
        <div className="p-5 sm:p-7">
          <div className="mb-4 flex items-center gap-3"><Brand /><Label /></div>
          <h2 className="font-headline text-xl font-semibold tracking-tight text-[#102B3F] sm:text-2xl">{ad.headline}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52616E]">{ad.copy}</p>
          <div className="mt-4"><FeatureList /></div>
        </div>
        <div className="flex items-center justify-start border-t border-[#D9E4EF] bg-white/70 p-5 md:border-l md:border-t-0 md:px-7"><Cta href={ad.href} /></div>
      </aside>
    );
  }

  return (
    <aside aria-label="Annons från Bokix" className="mx-auto w-full max-w-6xl overflow-hidden rounded-xl border border-[#DCE5EC] bg-white shadow-sm">
      <div className="grid gap-6 bg-gradient-to-br from-[#F5F9FD] via-white to-[#EDF4FB] p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
        <div>
          <div className="mb-5 flex flex-wrap items-center gap-3"><Brand /><Label /></div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#1769D2]">Bokföring för företagare</p>
          <h2 className="font-headline text-2xl font-semibold tracking-tight text-[#102B3F] sm:text-3xl">{ad.headline}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52616E]">{ad.copy}</p>
          <div className="mt-4"><FeatureList /></div>
        </div>
        <div className="flex flex-col items-start gap-3 border-t border-[#DCE5EC] pt-5 md:items-end md:border-l md:border-t-0 md:pl-8 md:pt-0">
          <Cta href={ad.href} />
          <span className="text-[10px] text-slate-400">30 dagar kostnadsfri provperiod</span>
        </div>
      </div>
    </aside>
  );
}
