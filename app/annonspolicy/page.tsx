import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Annons- och partnerpolicy',
  description: 'Så märker och skiljer Bolagsrummet annonser från redaktionellt innehåll.',
  alternates: { canonical: '/annonspolicy' },
};

export default function AnnonsPolicyPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="border-b border-[#DCE5EC] pb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#1769D2]">Tydlighet för läsaren</p>
        <h1 className="font-headline text-3xl font-semibold tracking-tight text-[#102B3F] sm:text-4xl">Annons- och partnerpolicy</h1>
        <p className="mt-3 text-sm leading-6 text-[#526170]">Senast uppdaterad 5 december 2026.</p>
      </header>
      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Så märker vi annonser</h2>
        <p className="text-sm leading-6 text-[#425466]">Betalt innehåll och annonslänkar märks tydligt med “ANNONS” eller “ANNONS · PARTNERSTUDIO”. Märkningen syns i anslutning till innehållet och Bokix-logotypen används när Bokix är annonsör eller samarbetspartner.</p>
        <p className="text-sm leading-6 text-[#425466]">En partnerartikel är kommersiellt innehåll. Den ska inte misstas för en oberoende nyhet eller ett redaktionellt test. Sponsrade artiklar märks även i artikelns metadata och nyhetslistor.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Redaktionella beslut</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#425466]">
          <li>Annonsörer kan inte köpa en positiv slutsats eller styra redaktionell bevakning.</li>
          <li>Produktpåståenden ska vara sakliga och kunna kontrolleras mot leverantörens uppgifter.</li>
          <li>Jämförelser och tester som är kommersiellt finansierade märks som annonser och är inte redaktionella tester.</li>
          <li>Annonslänkar kan innehålla kampanjparametrar så att annonsören kan se att besöket kom från Bolagsrummet.</li>
        </ul>
      </section>
      <section className="rounded-xl border border-[#DCE5EC] bg-[#F5F8FC] p-5 sm:p-6">
        <h2 className="font-headline text-xl font-semibold text-[#102B3F]">Annonsera</h2>
        <p className="mt-2 text-sm leading-6 text-[#425466]">Företag kan skicka en annonsförfrågan via <Link href="/annonsera" className="font-semibold text-[#225F9E] underline">annonsidan</Link>. Uppgifterna används för att svara på förfrågan enligt vår <Link href="/integritetspolicy" className="font-semibold text-[#225F9E] underline">integritetspolicy</Link>.</p>
      </section>
      <nav aria-label="Fler policyer" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#DCE5EC] pt-5 text-sm font-semibold text-[#225F9E]">
        <Link href="/integritetspolicy" className="underline underline-offset-2">Integritetspolicy</Link>
        <Link href="/cookiepolicy" className="underline underline-offset-2">Cookiepolicy</Link>
        <Link href="/redaktionella-riktlinjer" className="underline underline-offset-2">Redaktionella riktlinjer</Link>
      </nav>
    </main>
  );
}
