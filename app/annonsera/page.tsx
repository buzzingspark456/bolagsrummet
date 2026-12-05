import React from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { Megaphone, CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import AdInquiryForm from '@/components/AdInquiryForm';

export const metadata: Metadata = {
  title: 'Annonsera & Partnerinnehåll',
  description: `Nå svenska företagsledare, ägarledda bolag och entreprenörer via native-artiklar och riktade placeringar på ${siteConfig.displayName}.`,
  alternates: { canonical: '/annonsera' },
};

export default function AnnonseraPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl border-b border-[#D9E0E2] pb-10">
        <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173D58]">
          <Megaphone className="w-3.5 h-3.5" />
          Kommersiella samarbeten
        </div>
        <h1 className="mb-4 font-headline text-4xl font-semibold tracking-tight text-[#102B3F] sm:text-5xl">
          Annonsera på {siteConfig.displayName}
        </h1>
        <p className="text-base text-[#262626] leading-relaxed">
          Nå svenska företagare, ledare och beslutsfattare. Vi hjälper dig hitta en tydlig och relevant annonslösning.
        </p>
        <a href="#annonsforfragan" className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]">
          Få ett förslag <ArrowRight className="h-4 w-4" />
        </a>
      </header>

      <section className="py-10">
        <h2 className="mb-5 text-lg font-semibold text-[#102B3F]">Välj ett enkelt upplägg</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          {
            title: 'Native-artikel i nyhetsflödet',
            desc: 'Vår partnerstudio tar fram en informativ artikel i samma seriösa tidningstypografi — tydligt märkt "ANNONS • PARTNERINNEHÅLL".',
          },
          {
            title: 'Kontextuella sidopuffar',
            desc: 'Syns i relevanta guider inom bokföring, fakturering, e-handel eller bolagsjuridik när läsaren aktivt söker lösningar.',
          },
          {
            title: 'Sponsring av nyhetsbrevet',
            desc: 'Exklusiv partnerplats i vårt nyhetsbrev som landar hos svenska företagare två gånger i veckan.',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-lg border border-[#E2E7E9] bg-white p-5 space-y-3">
            <CheckCircle2 className="w-5 h-5 text-[#173D58]" />
            <h3 className="font-semibold text-[#102B3F]">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-[#53616A]">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
      </section>

      <section className="mb-10 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
        <h2 className="font-headline text-2xl font-semibold text-[#0F172A]">Annonsformat</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Vi erbjuder synlighet på startsidan, i relevanta artiklar och genom tydligt märkta partnerartiklar. Berätta vad du vill uppnå så tar vi fram ett upplägg.</p>
        <a href="#annonsforfragan" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#173D58] hover:text-[#315F7F]">Kontakta annonsansvarig <ArrowRight className="h-4 w-4" /></a>
      </section>

      <section className="flex flex-col justify-between gap-5 rounded-lg bg-[#F0F4F4] p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">
            Så kommer du igång
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#53616A]">
            Skicka en kort beskrivning av ditt företag och vad du vill nå. Vi återkommer med format, pris och nästa steg.
          </p>
        </div>
        <a
          href="#annonsforfragan"
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          <ArrowRight className="w-4 h-4" />
          Skicka en förfrågan
        </a>
      </section>

      <section id="annonsforfragan" className="scroll-mt-8 rounded-lg border border-[#E2E7E9] bg-white p-6 sm:p-8">
        <div className="mb-6 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#173D58]">Annonsförfrågan</p>
          <h2 className="mt-2 font-headline text-2xl font-semibold text-[#102B3F] sm:text-3xl">Berätta vad ni vill nå</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Beskriv företaget och målet med er kampanj. Annonsredaktionen återkommer med ett upplägg och prisförslag.</p>
        </div>
        <AdInquiryForm />
      </section>
    </main>
  );
}
