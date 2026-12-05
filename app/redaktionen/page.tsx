import React from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { ShieldCheck, BookOpen } from 'lucide-react';
import EditorialTipForm from '@/components/EditorialTipForm';

export const metadata: Metadata = {
  title: 'Om redaktionen och våra källor',
  description: `Så arbetar redaktionen på ${siteConfig.displayName} med källor, rättelser och annonsmärkning.`,
  alternates: { canonical: '/redaktionen' },
};

export default function RedaktionenPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-10 px-4 py-10 sm:px-6">
      <header className="border border-[#DCD8D0] bg-white p-6 sm:p-10">
        <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#173D58]">
          Om oss
        </div>
        <h1 className="mb-3 font-headline text-3xl font-bold text-[#111111] sm:text-4xl">
          Om redaktionen på {siteConfig.displayName}
        </h1>
        <p className="text-base leading-relaxed text-[#262626]">
          {siteConfig.displayName} bevakar företagande, näringsliv och ekonomi. Vi sammanställer nyheter och praktiska guider
          med tydliga källor så att läsaren kan kontrollera uppgifterna själv.
        </p>
      </header>

      <section className="border border-[#DCD8D0] bg-white p-6 sm:p-8">
        <h2 className="mb-3 font-headline text-2xl font-bold text-[#111111]">Så arbetar vi</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#262626]">
          <li>Vi länkar till myndigheter, statistikproducenter och bolagens egna rapporter när de ligger till grund för en uppgift.</li>
          <li>Vi skiljer mellan verifierade fakta, bolagens egna uppgifter och redaktionell analys.</li>
          <li>Illustrationsbilder märks som sådana och krediteras när fotografen eller bildkällan är känd.</li>
          <li>Om en uppgift behöver rättas uppdaterar vi artikeln och anger när den ändrades.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173D58]">
          <ShieldCheck className="h-4 w-4" />
          Redaktionellt och kommersiellt innehåll
        </div>
        <div className="border border-[#DCD8D0] bg-white p-6 sm:p-8">
          <h2 className="mb-3 font-headline text-2xl font-bold text-[#111111]">
            Tydlig annonsmärkning
          </h2>
          <p className="text-sm leading-relaxed text-[#262626]">
            Betalda samarbeten märks tydligt med
            <strong> ANNONS • I samarbete med Bokix</strong> och skiljs från redaktionella
            artiklar. Partnerinnehåll ska vara användbart och får inte presenteras som en
            oberoende produktjämförelse eller som redaktionell nyhetsrapportering.
          </p>
        </div>
      </section>

      <section id="tipsa" className="scroll-mt-24 space-y-3 border border-[#DCE5EC] bg-[#F5F8FC] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]">
          <BookOpen className="h-4 w-4" />
          Tipsa redaktionen
        </div>
        <p className="text-sm leading-relaxed text-[#526170]">Har du ett nyhetstips, en rättelse eller en fråga om en källa? Skicka ett meddelande här. Du behöver inte lämna namn eller e-postadress.</p>
        <div className="pt-3"><EditorialTipForm /></div>
      </section>
    </main>
  );
}
