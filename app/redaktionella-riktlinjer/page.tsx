import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Redaktionella riktlinjer',
  description: 'Principer för källor, faktakontroll, rättelser och bilder på Bolagsrummet.',
  alternates: { canonical: '/redaktionella-riktlinjer' },
};

export default function RedaktionellaRiktlinjerPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="border-b border-[#DCE5EC] pb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#1769D2]">Så arbetar vi</p>
        <h1 className="font-headline text-3xl font-semibold tracking-tight text-[#102B3F] sm:text-4xl">Redaktionella riktlinjer</h1>
        <p className="mt-3 text-sm leading-6 text-[#526170]">Bolagsrummet bevakar företag, näringsliv och ekonomi. Våra riktlinjer ska göra det lätt att förstå vad vi vet, varifrån uppgifterna kommer och när något är en analys.</p>
      </header>
      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Källor och kontroll</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#425466]">
          <li>Vi söker i första hand originalkällor som myndigheter, domstolar, bolagsrapporter och offentliga register.</li>
          <li>Vi skiljer mellan bekräftade uppgifter, bolagens egna uppgifter och bedömningar.</li>
          <li>Vi anger källor så att läsaren kan kontrollera centrala uppgifter själv.</li>
          <li>Vid osäkerhet skriver vi ut vad som ännu inte är känt och söker berörda parters kommentar när det behövs.</li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Rättelser och uppdateringar</h2>
        <p className="text-sm leading-6 text-[#425466]">Om en artikel innehåller ett sakfel rättar vi det så snart vi kan. När en ändring påverkar artikelns innebörd anger vi att texten har uppdaterats. Skicka gärna en länk eller tydlig hänvisning till {siteConfig.contactEmail}.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Bilder och innehåll från samarbeten</h2>
        <p className="text-sm leading-6 text-[#425466]">Vi använder bilder som redaktionen har rätt att publicera och anger fotograf eller bildkälla när det krävs eller är känt. Illustrationsbilder ska inte ge sken av att visa en specifik händelse om de inte gör det. Kommersiellt innehåll märks enligt vår <Link href="/annonspolicy" className="font-semibold text-[#225F9E] underline">annons- och partnerpolicy</Link>.</p>
      </section>
      <section className="rounded-xl border border-[#DCE5EC] bg-[#F5F8FC] p-5 sm:p-6">
        <h2 className="font-headline text-xl font-semibold text-[#102B3F]">Kontakta redaktionen</h2>
        <p className="mt-2 text-sm leading-6 text-[#425466]">Tips, rättelser och frågor om våra källor: <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-[#225F9E] underline">{siteConfig.contactEmail}</a>.</p>
      </section>
      <nav aria-label="Fler policyer" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#DCE5EC] pt-5 text-sm font-semibold text-[#225F9E]">
        <Link href="/integritetspolicy" className="underline underline-offset-2">Integritetspolicy</Link>
        <Link href="/cookiepolicy" className="underline underline-offset-2">Cookiepolicy</Link>
        <Link href="/annonspolicy" className="underline underline-offset-2">Annons- och partnerpolicy</Link>
      </nav>
    </main>
  );
}
