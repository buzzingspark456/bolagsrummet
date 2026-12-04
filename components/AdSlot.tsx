import { ArrowUpRight, Check } from 'lucide-react';
import { adConfig, type AdPosition } from '@/lib/ads';

export default function AdSlot({ position }: { position: AdPosition }) {
  const ad = adConfig[position];
  if (!ad.enabled) return null;

  return (
    <aside aria-label="Annons från Bokix" className="mx-auto w-full">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="h-1 w-full bg-gradient-to-r from-[#1675D1] via-[#08A9BA] to-[#8ABF54]" />
        <div className="grid gap-6 p-5 sm:p-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <img src="/brand/bokix-ordmarke.svg" alt="Bokix" className="h-7 w-auto" />
              <span className="rounded-sm bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase tracking-[.16em] text-slate-500">
                {ad.label}
              </span>
            </div>
            <h2 className="font-headline text-xl font-semibold tracking-tight text-[#102B3F] sm:text-2xl">
              {ad.headline}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{ad.copy}</p>
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-slate-600">
              {['Fakturor', 'Kvitton', 'Bokföring'].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#16836B]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <a
            href={ad.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#1675D1] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#105EAD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1675D1]"
          >
            Testa Bokix gratis
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </aside>
  );
}
