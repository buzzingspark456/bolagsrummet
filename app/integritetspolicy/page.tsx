import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Integritetspolicy',
  description: 'Så hanterar Bolagsrummet personuppgifter för nyhetsbrev, annonsförfrågningar och redaktionella konton.',
  alternates: { canonical: '/integritetspolicy' },
};

export default function IntegritetspolicyPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
      <header className="border-b border-[#DCE5EC] pb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#1769D2]">Integritet</p>
        <h1 className="font-headline text-3xl font-semibold tracking-tight text-[#102B3F] sm:text-4xl">Integritetspolicy</h1>
        <p className="mt-3 text-sm leading-6 text-[#526170]">Senast uppdaterad 5 december 2026. Policyn beskriver hur Bolagsrummet hanterar uppgifter när du läser, prenumererar eller kontaktar oss.</p>
      </header>

      <section className="rounded-xl border border-[#DCE5EC] bg-[#F5F8FC] p-5 sm:p-6">
        <h2 className="font-headline text-xl font-semibold text-[#102B3F]">Vem ansvarar för uppgifterna?</h2>
        <p className="mt-2 text-sm leading-6 text-[#425466]">Personuppgiftsansvarig: <strong>Bolagsrummet</strong>. Om du vill utöva dina rättigheter kring personuppgifter kan du skicka ett meddelande via <Link href="/redaktionen#tipsa" className="font-semibold text-[#225F9E] underline">redaktionens formulär</Link>.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Vilka uppgifter använder vi?</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#425466]">
          <li><strong>Nyhetsbrev:</strong> e-postadress, samtycke, anmälningsdatum och prenumerationsstatus.</li>
          <li><strong>Annonsförfrågan:</strong> företag, kontaktperson, e-post, eventuellt telefonnummer och webbplats, önskat upplägg, kampanjbeskrivning, budgetintervall samt samtycke.</li>
          <li><strong>Redaktionellt konto:</strong> e-postadress, konto-ID och tekniska sessionsuppgifter som behövs för inloggning och lösenordsåterställning.</li>
          <li><strong>Besöksstatistik:</strong> uppgifter om hur webbplatsen används via Google Analytics, endast om du har tillåtit statistik i cookieinställningarna.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Varför använder vi uppgifterna?</h2>
        <div className="overflow-x-auto rounded-lg border border-[#DCE5EC]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="bg-[#F4F7FA] text-xs uppercase tracking-wide text-[#526170]"><tr><th className="p-3">Ändamål</th><th className="p-3">Rättslig grund</th><th className="p-3">Hur länge</th></tr></thead>
            <tbody className="divide-y divide-[#E4EAF0] text-[#425466]">
              <tr><td className="p-3">Skicka nyhetsbrevet och hantera prenumerationen</td><td className="p-3">Ditt samtycke</td><td className="p-3">Tills du avslutar eller ber oss radera uppgiften</td></tr>
              <tr><td className="p-3">Svara på och följa upp annonsförfrågningar</td><td className="p-3">Ditt samtycke och åtgärder inför en möjlig affärsdialog</td><td className="p-3">Så länge ärendet hanteras och därefter så länge uppgifterna behövs för uppföljning</td></tr>
              <tr><td className="p-3">Skapa och skydda redaktionella konton</td><td className="p-3">Behörighetsadministration och Bolagsrummets berättigade intresse av säker åtkomst</td><td className="p-3">Så länge kontot behövs; sessionsuppgifter enligt inloggningstjänstens inställningar</td></tr>
              <tr><td className="p-3">Förstå webbplatsens användning</td><td className="p-3">Ditt samtycke till statistikcookies</td><td className="p-3">Enligt cookieinställningen och Googles konfiguration</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Tjänster som behandlar uppgifter</h2>
        <p className="text-sm leading-6 text-[#425466]">Bolagsrummet använder Supabase för konto, databas och bildlagring samt Vercel för drift av webbplatsen. Google Analytics laddas först efter att du har tillåtit statistik. Tjänsteleverantörer behandlar uppgifter enligt sina roller och avtal. Om uppgifter behandlas utanför EU/EES används de överföringsskydd som leverantören tillhandahåller och som gäller för tjänsten.</p>
        <p className="text-sm leading-6 text-[#425466]">Om du klickar på en Bokix-annons eller partnerlänk lämnar du Bolagsrummet. Bokix kan då ta emot besöket och kampanjinformation i länken. Läs Bokix egen information på <a className="font-semibold text-[#225F9E] underline" href="https://bokix.se" target="_blank" rel="noopener noreferrer">bokix.se</a>.</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-headline text-2xl font-semibold text-[#102B3F]">Dina rättigheter</h2>
        <p className="text-sm leading-6 text-[#425466]">Du kan begära tillgång till, rättelse av eller radering av dina uppgifter, invända mot behandling eller be om begränsning och dataportabilitet när reglerna ger rätt till det. Du kan när som helst återkalla ett samtycke. Återkallelsen påverkar inte behandling som redan skett. Skicka din begäran via <Link href="/redaktionen#tipsa" className="font-semibold text-[#225F9E] underline">redaktionens formulär</Link>. Du kan också lämna klagomål till <a className="font-semibold text-[#225F9E] underline" href="https://www.imy.se" target="_blank" rel="noopener noreferrer">Integritetsskyddsmyndigheten (IMY)</a>.</p>
      </section>

      <section className="rounded-xl border border-[#DCE5EC] bg-white p-5 sm:p-6">
        <h2 className="font-headline text-xl font-semibold text-[#102B3F]">Nyhetsbrev och konto är separata</h2>
        <p className="mt-2 text-sm leading-6 text-[#425466]">Nyhetsbrevet behöver inget lösenord. Redaktionellt konto skapas separat via <Link href="/logga-in" className="font-semibold text-[#225F9E] underline">inloggningssidan</Link>; ett konto ger inte automatiskt redaktionsbehörighet.</p>
      </section>

      <nav aria-label="Fler policyer" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#DCE5EC] pt-5 text-sm font-semibold text-[#225F9E]">
        <Link href="/cookiepolicy" className="underline underline-offset-2">Cookiepolicy</Link>
        <Link href="/annonspolicy" className="underline underline-offset-2">Annons- och partnerpolicy</Link>
        <Link href="/redaktionella-riktlinjer" className="underline underline-offset-2">Redaktionella riktlinjer</Link>
      </nav>
    </main>
  );
}
