import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { adConfig, bokixCreatives, type AdPosition, type AdTheme } from '@/lib/ads';

const logo = '/brand/bokix-ordmarke.svg';

function Label() {
  return (
    <span className="inline-flex items-center rounded-full border border-[#A9CEB7] bg-white/70 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.15em] text-[#195D38] shadow-sm">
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
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-[#08783E] px-5 py-3.5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(8,120,62,.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#066431] hover:shadow-[0_12px_24px_rgba(8,120,62,.28)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#064E2B] sm:px-6 ${compact ? 'w-full' : 'w-full sm:w-auto'}`}
    >
      Kom igång gratis <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
    <div aria-hidden="true" className="rounded-2xl border border-[#C7E2D0] bg-white/55 p-3 sm:p-4">
      <div className="rounded-xl border border-[#E6EEE8] bg-white p-4 shadow-[0_12px_32px_rgba(12,75,46,.10)] sm:p-5">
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
    <div className="mt-3 inline-flex min-h-10 max-w-full items-center gap-2 rounded-full border border-[#C5DDCC] bg-white/80 py-1.5 pl-3 pr-4 shadow-sm">
      <Clock3 aria-hidden="true" className="h-4 w-4 text-[#08783E]" />
      <span className="text-xs font-bold leading-5 text-[#195D38]">30 dagars kostnadsfri provperiod</span>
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
    <aside aria-label="Annons från Bokix" className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-[#B7D6C1] bg-[#DFF2E6] shadow-[0_14px_38px_rgba(16,65,39,.10)]">
      <div className={`grid gap-5 overflow-hidden bg-[#DFF2E6] p-5 sm:gap-7 sm:p-7 lg:p-8 ${compact ? 'grid-cols-1' : 'md:grid-cols-[minmax(0,1fr)_minmax(240px,.82fr)] md:items-center'}`}>
        <div className="relative z-10 min-w-0">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><Brand /><Label /></div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#08783E]">{ad.eyebrow}</p>
          <h2 className="max-w-[28ch] font-headline text-2xl font-semibold leading-[1.12] tracking-tight text-[#102B3F] sm:text-3xl">{ad.headline}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#42564B] sm:text-[15px] sm:leading-7">{ad.copy}</p>
          <div className="mt-5"><FeatureList features={ad.features} /></div>
          <div className="mt-6 border-t border-[#C7DDCE] pt-5">
            <div className={`flex flex-col items-start gap-1 ${compact ? 'w-full' : ''}`}>
              <Cta href={ad.href} compact={compact} />
            </div>
            <TrialBadge />
          </div>
        </div>
        <div className="relative z-10"><ProductPreview theme={ad.theme} /></div>
      </div>
    </aside>
  );
}
