import React from 'react';
import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { ShieldCheck, Mail, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Om redaktionen & Redaktionell policy',
  description: `Lär känna redaktionen bakom ${siteConfig.displayName}, vår pressetiska policy och hur vi arbetar med oberoende affärsjournalistik.`,
};

export default function RedaktionenPage() {
  const staff = [
    {
      name: 'Henrik Lindström',
      role: 'Chefredaktör & Ansvarig utgivare',
      email: 'henrik@dagensbolag.se',
      bio: 'Ansvarar för redaktionell linje, makroekonomiska analyser och krönikor om svenskt näringsliv.',
    },
    {
      name: 'Astrid Bergqvist',
      role: 'Ekonomiredaktör',
      email: 'astrid@dagensbolag.se',
      bio: 'Specialist på skatterätt, moms, årsredovisning och jämförelser av bokföringssystem.',
    },
    {
      name: 'Johan Lindholm',
      role: 'Näringslivsreporter',
      email: 'johan@dagensbolag.se',
      bio: 'Bevakar svensk tillverkningsindustri, exportmarknader, handel och arbetsmarknad.',
    },
    {
      name: 'Erik Nyström',
      role: 'Techreporter',
      email: 'erik@dagensbolag.se',
      bio: 'Bevakar svenska SaaS-bolag, AI-verktyg och kapitalmarknadens teknikskiften.',
    },
    {
      name: 'Linnea Forsberg',
      role: 'Handels- & Företagsreporter',
      email: 'linnea@dagensbolag.se',
      bio: 'Följer e-handel, logistik, betalningslösningar och ungt entreprenörskap.',
    },
  ];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <header className="bg-white border border-[#DCD8D0] p-6 sm:p-10">
        <div className="text-xs font-bold uppercase tracking-wider text-[#173D58] mb-2">
          Oberoende Affärsjournalistik
        </div>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-[#111111] mb-3">
          Om redaktionen på {siteConfig.displayName}
        </h1>
        <p className="text-base text-[#262626] leading-relaxed">
          {siteConfig.displayName} ges ut av {siteConfig.publisherName} med uppdraget att ge
          svenska företagare, beslutsfattare och ekonomiskt intresserade läsare snabb,
          trovärdig och oberoende nyhetsbevakning om näringsliv, politik och tillväxt.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="font-headline text-2xl font-bold text-[#111111]">
          Redaktionens medarbetare
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {staff.map((person) => (
            <div key={person.email} className="bg-white border border-[#DCD8D0] p-5">
              <div className="font-headline text-lg font-bold text-[#111111]">
                {person.name}
              </div>
              <div className="text-xs font-semibold text-[#173D58] mb-2">
                {person.role}
              </div>
              <p className="text-xs sm:text-sm text-[#262626] leading-relaxed mb-3">
                {person.bio}
              </p>
              <a
                href={`mailto:${person.email}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#111111]"
              >
                <Mail className="w-3.5 h-3.5" />
                {person.email}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border border-[#DCD8D0] p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#173D58]">
          <ShieldCheck className="w-4 h-4" />
          Redaktionell policy & reklammärkning
        </div>
        <h2 className="font-headline text-2xl font-bold text-[#111111]">
          Tydlig gräns mellan journalistik och annonser
        </h2>
        <p className="text-sm text-[#262626] leading-relaxed">
          All journalistik på {siteConfig.displayName} fattas på självständig redaktionell grund.
          Kommersiella samarbeten och native-artiklar märks alltid tydligt i både rubrikmiljö
          och brödtext med etiketten <strong>&ldquo;ANNONS • I samarbete med...&rdquo;</strong> i
          enlighet med marknadsföringslagen och svensk pressetik.
        </p>
      </section>

      <section
        id="integritet"
        className="bg-[#EFECE5] border border-[#DCD8D0] p-6 sm:p-8 space-y-3"
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]">
          <BookOpen className="w-4 h-4" />
          Integritetspolicy & Tipsa redaktionen
        </div>
        <p className="text-sm text-[#262626] leading-relaxed">
          Vi samlar endast in e-postadresser som frivilligt anges vid prenumeration på vårt
          nyhetsbrev och säljer aldrig personuppgifter till tredje part. Har du ett nyhetstips
          om svenskt näringsliv? Mejla oss på{' '}
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="text-[#173D58] font-semibold underline"
          >
            {siteConfig.contactEmail}
          </a>
          .
        </p>
      </section>
    </main>
  );
}
