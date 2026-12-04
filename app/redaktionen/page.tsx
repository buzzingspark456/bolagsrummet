import React from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { ShieldCheck, Mail, BookOpen } from 'lucide-react';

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
          {siteConfig.displayName} publiceras av {siteConfig.publisherName} och bevakar
          företagande, näringsliv och ekonomi. Vi sammanställer nyheter och praktiska guider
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
            Bolagsrummet publiceras av Bokix AB. Betalda samarbeten märks tydligt med
            <strong> ANNONS • I samarbete med Bokix</strong> och skiljs från redaktionella
            artiklar. Partnerinnehåll ska vara användbart och får inte presenteras som en
            oberoende produktjämförelse eller som redaktionell nyhetsrapportering.
          </p>
        </div>
      </section>

      <section id="integritet" className="space-y-3 border border-[#DCD8D0] bg-[#F7F6F2] p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]">
          <BookOpen className="h-4 w-4" />
          Tipsa redaktionen och rättelser
        </div>
        <p className="text-sm leading-relaxed text-[#262626]">
          Har du ett tips, en fråga om en källa eller vill du uppmärksamma ett fel? Mejla
          redaktionen på{' '}
          <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-[#173D58] underline">
            {siteConfig.contactEmail}
          </a>
          . Bifoga gärna en länk eller ett dokument som hjälper oss att kontrollera uppgiften.
        </p>
        <a href="mailto:annonser@bokix.se" className="inline-flex items-center gap-2 text-sm font-semibold text-[#173D58] underline">
          <Mail className="h-4 w-4" />
          Kontakta annonsavdelningen
        </a>
      </section>
    </main>
  );
}
