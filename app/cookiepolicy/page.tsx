import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'Cookiepolicy',
  description: 'Information om nödvändig lagring, inloggningscookies och statistik på Bolagsrummet.',
  alternates: { canonical: '/cookiepolicy' },
};

export default function CookiepolicyPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="border-b border-[#DCE5EC] pb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#1769D2]">Dina val</p>
        <h1 className="font-headline text-3xl font-semibold tracking-tight text-[#102B3F] sm:text-4xl">Cookiepolicy</h1>
        <p className="mt-3 text-sm leading-6 text-[#526170]">Senast uppdaterad 5 december 2026. Vi använder bara statistik när du aktivt har valt att tillåta det.</p>
      </header>

      <section id="cookieinstaellningar" className="scroll-mt-24 rounded-xl border border-[#DCE5EC] bg-[#F5F8FC] p-5 sm:p-6">
        <h2 className="font-headline text-xl font-semibold text-[#102B3F]">Ändra eller återkalla ditt val</h2>
        <p className="mt-2 text-sm leading-6 text-[#425466]">Du kan när som helst öppna inställningarna och stänga av statistik. Nödvändig lagring för inloggning och för att komma ihåg ditt cookieval går inte att stänga av här.</p>
        <a href="#cookieinstaellningar" className="mt-4 inline-flex min-h-10 items-center rounded-md bg-[#1769D2] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1057B4]">Öppna cookieinställningar</a>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Vad är cookies?</h2>
        <p className="text-sm leading-6 text-[#425466]">Cookies (kakor) är små textfiler som sparas i webbläsaren. Liknande teknik, till exempel lokal lagring i webbläsaren, omfattas också av våra val. Nödvändig lagring används för att webbplatsen ska fungera och för att komma ihåg dina inställningar. Statistik är avstängd tills du säger ja.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Lagring på Bolagsrummet</h2>
        <div className="overflow-x-auto rounded-lg border border-[#DCE5EC]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-[#F4F7FA] text-xs uppercase tracking-wide text-[#526170]"><tr><th className="p-3">Namn</th><th className="p-3">Syfte</th><th className="p-3">Typ och lagringstid</th><th className="p-3">Val</th></tr></thead>
            <tbody className="divide-y divide-[#E4EAF0] text-[#425466]">
              <tr><td className="p-3 font-mono text-xs">bolagsrummet-cookie-preference</td><td className="p-3">Komma ihåg om du tillåter statistik</td><td className="p-3">Lokal lagring i webbläsaren, 180 dagar</td><td className="p-3">Nödvändig inställning</td></tr>
              <tr><td className="p-3 font-mono text-xs">sb-jfcmefgoxnsitsvcshch-auth-token (kan delas i delar)</td><td className="p-3">Hålla ett inloggat redaktionellt konto aktivt och säkert</td><td className="p-3">Förstapartscookie från Supabase; högst 400 dagar enligt klientens standardinställning, kan upphöra tidigare vid utloggning eller utgången session</td><td className="p-3">Nödvändig när du loggar in</td></tr>
              <tr><td className="p-3 font-mono text-xs">_ga, _ga_*</td><td className="p-3">Skilja besökare och mäta besöksstatistik i Google Analytics</td><td className="p-3">Förstapartscookies från Google Analytics; normalt 2 år enligt standardinställning. Webbläsare eller konfiguration kan korta tiden.</td><td className="p-3">Endast efter aktivt samtycke</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Google Analytics</h2>
        <p className="text-sm leading-6 text-[#425466]">Google Tag för statistik laddas inte innan du har valt “Tillåt statistik”. Om du nekar laddas den inte. När du återkallar ett tidigare val tar vi bort kända Google Analytics- och Google Ads-cookies i den aktuella webbläsaren och laddar om sidan. Google beskriver sina standardcookies och lagringstider i sin <a href="https://support.google.com/analytics/answer/11397207?hl=sv" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#225F9E] underline">information om Analytics-cookies</a>.</p>
        <p className="text-sm leading-6 text-[#425466]">När du klickar på en extern Bokix-länk lämnar du Bolagsrummet. Den webbplatsen kan använda egna cookies enligt sin egen policy.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Så ändrar du i webbläsaren</h2>
        <p className="text-sm leading-6 text-[#425466]">Du kan även radera eller blockera lagring i webbläsarens inställningar. Om du blockerar nödvändiga inloggningscookies kan redaktionens skyddade kontofunktioner sluta fungera. Ditt val av statistik kan alltid ändras via <a href="#cookieinstaellningar" className="font-semibold text-[#225F9E] underline">cookieinställningarna</a>.</p>
      </section>

      <nav aria-label="Fler policyer" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#DCE5EC] pt-5 text-sm font-semibold text-[#225F9E]">
        <Link href="/integritetspolicy" className="underline underline-offset-2">Integritetspolicy</Link>
        <Link href="/annonspolicy" className="underline underline-offset-2">Annons- och partnerpolicy</Link>
        <Link href="/redaktionella-riktlinjer" className="underline underline-offset-2">Redaktionella riktlinjer</Link>
        <a href={`mailto:${siteConfig.contactEmail}`} className="underline underline-offset-2">Kontakta oss</a>
      </nav>
    </main>
  );
}
