import { ArrowUpRight, Check } from 'lucide-react';
import { adConfig, bokixCreatives, type AdPosition, type AdTheme } from '@/lib/ads';

const logo = '/brand/bokix-ordmarke.svg';

function Label() {
  return (
    <span className="inline-flex items-center rounded-full border border-[#B7D6C1] bg-[#DFF2E6] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.15em] text-[#195D38]">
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
      Kom igång gratis <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}

function FeatureList({ features }: { features: string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-[#425466] sm:text-xs">
      {features.map((feature) => (
        <li key={feature} className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Check aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[#08783E]" />
          {feature}
        </li>
      ))}
    </ul>
  );
}

function ProductPreview({ theme }: { theme: AdTheme }) {
  return (
    <div aria-hidden="true" className="rounded-2xl bg-[#DFF2E6] p-3.5 sm:p-4">
      <div className="rounded-xl bg-white p-4 shadow-[0_8px_24px_rgba(12,75,46,.10)]">
        {theme === 'startup' && (
          <>
            <p className="text-[9px] font-bold uppercase tracking-[.14em] text-[#72827A]">Nytt aktiebolag</p>
            <p className="mt-2 text-xs text-[#72827A]">Organisationsnummer</p>
            <p className="font-headline text-xl font-bold tracking-tight text-[#17221D] sm:text-2xl">559 123–4567</p>
            <div className="mt-3 space-y-2 border-t border-[#E8EEE9] pt-3">
              <PreviewRow label="Företagsuppgifter" status="Hämtade" />
              <PreviewRow label="Kontoplan" status="Klar" />
            </div>
          </>
        )}
        {theme === 'invoice' && (
          <>
            <div className="flex items-center justify-between">
              <p className="font-headline text-lg font-bold text-[#17221D]">Faktura</p>
              <span className="rounded-full bg-[#E8F7EE] px-2.5 py-1 text-[10px] font-semibold text-[#08783E]">1043</span>
            </div>
            <p className="mt-2 text-xs font-semibold text-[#17221D]">Ditt Företag AB</p>
            <p className="mt-2 text-[10px] uppercase tracking-wide text-[#72827A]">Faktureras till</p>
            <p className="text-xs font-medium text-[#17221D]">Ekbacken Bygg AB</p>
            <div className="mt-3 space-y-1.5 border-t border-[#E8EEE9] pt-2 text-[11px] text-[#50615A]">
              <div className="flex justify-between"><span>Arbete</span><span>10 000 kr</span></div>
              <div className="flex justify-between"><span>Moms</span><span>2 500 kr</span></div>
              <div className="flex justify-between border-t border-[#E8EEE9] pt-2 font-bold text-[#17221D]"><span>Att betala</span><span>12 500 kr</span></div>
            </div>
          </>
        )}
        {theme === 'payroll' && (
          <>
            <p className="text-[9px] font-bold uppercase tracking-[.14em] text-[#72827A]">Din första anställda</p>
            <p className="font-headline text-xl font-bold text-[#17221D] sm:text-2xl">Lönebesked</p>
            <p className="mt-1 text-xs text-[#72827A]">November · Månadslön</p>
            <div className="mt-3 space-y-2 border-t border-[#E8EEE9] pt-3">
              <PreviewRow label="Skatt enligt tabell" status="Klar" />
              <PreviewRow label="Arbetsgivaravgift" status="Klar" />
              <PreviewRow label="Lönebesked" status="Skickat" />
            </div>
          </>
        )}
        {theme === 'bookkeeping' && (
          <>
            <div className="flex items-center justify-between">
              <p className="font-headline text-lg font-bold text-[#17221D]">Kvitto</p>
              <span className="rounded-full bg-[#E8F7EE] px-2.5 py-1 text-[10px] font-semibold text-[#08783E]">Sparat</span>
            </div>
            <p className="mt-2 text-xs font-semibold text-[#17221D]">Kontorsmaterial</p>
            <div className="mt-3 space-y-2 border-t border-[#E8EEE9] pt-3 text-xs text-[#50615A]">
              <div className="flex justify-between"><span>Belopp</span><span>459,00 kr</span></div>
              <div className="flex justify-between"><span>Moms</span><span>91,80 kr</span></div>
            </div>
            <div className="mt-3 rounded-lg bg-[#F0FAF5] px-3 py-2 text-[10px] font-semibold text-[#08783E]">Bokföringsförslag att granska</div>
          </>
        )}
      </div>
    </div>
  );
}

function TrialBadge() {
  return (
    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#B7D6C1] bg-[#DFF2E6] py-1.5 pl-1.5 pr-3 shadow-sm">
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#08783E] text-[10px] font-bold text-white">30</span>
      <span className="text-xs font-semibold text-[#195D38]">dagars kostnadsfri provperiod</span>
    </div>
  );
}

function PreviewRow({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px]">
      <span className="inline-flex items-center gap-2 text-[#27352E]"><span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#07852F] text-white"><Check aria-hidden="true" className="h-3 w-3" /></span>{label}</span>
      <span className="shrink-0 font-semibold text-[#27352E]">{status}</span>
    </div>
  );
}

export default function AdSlot({ position, theme }: { position: AdPosition; theme?: AdTheme }) {
  const ad = theme ? bokixCreatives[theme] : adConfig[position];
  if (!ad.enabled) return null;

  const compact = position === 'sidebar-sticky';

  return (
    <aside aria-label="Annons från Bokix" className="mx-auto w-full max-w-6xl overflow-hidden rounded-xl border border-[#B7D6C1] bg-[#DFF2E6] shadow-sm">
      <div className={`grid gap-5 overflow-hidden bg-[#DFF2E6] p-4 sm:gap-6 sm:p-6 ${compact ? 'grid-cols-1' : 'md:grid-cols-[minmax(0,1fr)_minmax(240px,.82fr)] md:items-center'}`}>
        <div className="relative z-10 min-w-0">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><Brand /><Label /></div>
          <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#08783E]">{ad.eyebrow}</p>
          <h2 className="font-headline text-xl font-semibold tracking-tight text-[#102B3F] sm:text-2xl">{ad.headline}</h2>
          <p className="mt-2 text-sm leading-6 text-[#52616E]">{ad.copy}</p>
          <div className="mt-4"><FeatureList features={ad.features} /></div>
          <div className="mt-5 border-t border-[#D9E9DF] pt-4">
            <Cta href={ad.href} compact={compact} />
            <TrialBadge />
          </div>
        </div>
        <div className="relative z-10"><ProductPreview theme={ad.theme} /></div>
      </div>
    </aside>
  );
}
