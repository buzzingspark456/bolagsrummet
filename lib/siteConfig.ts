export type CategorySlug =
  | 'nyheter'
  | 'naringsliv'
  | 'foretagande'
  | 'ekonomi-politik'
  | 'tech-innovation'
  | 'debatt-analys';

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export const siteConfig = {
  name: 'BOLAGSRUMMET',
  displayName: 'Bolagsrummet',
  domainName: 'Bolagsrummet.se',
  tagline: 'Ekonomi, företagande och nyheter i sitt sammanhang',
  description:
      'Nyheter om hur företag startas, drivs och växer, tillsammans med ekonomi, teknik och omvärld som påverkar företagen.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://bolagsrummet.se',
  locale: 'sv_SE',
  editorInChief: 'Henrik Lindström',
  publisherName: 'Bokix AB',
  contactEmail: 'redaktionen@bokix.se',
  adsEmail: 'annonser@bokix.se',
  partnerBrand: {
    name: 'Bokix',
    url: 'https://bokix.se',
    utmUrl: 'https://bokix.se/?utm_source=bolagsrummet&utm_medium=editorial&utm_campaign=newsroom',
  },
  tickerTags: [
    { label: 'Räntebeskedet', href: '/artikel/riksbankens-rantebesked-pressar-ner-lanekostnaderna' },
    { label: 'Skatteverkets kontroller', href: '/artikel/skatteverket-skarper-kontrollen-av-kvitton-och-utlagg' },
    { label: 'Svensk exportindustri', href: '/artikel/svensk-exportindustri-vaxlar-upp-i-tyskland-och-norden' },
    { label: 'Arbetsmarknad 2026', href: '/kategori/ekonomi-politik' },
  ],
  categories: [
    {
      slug: 'nyheter',
      name: 'Nyheter',
      shortName: 'Nyheter',
      description:
        'Senaste nytt från svenskt näringsliv, myndigheter, börs, räntor och bolagshändelser.',
      seoTitle: 'Nyheter — Senaste nytt om svenskt näringsliv',
      seoDescription:
        'Löpande nyhetsbevakning om svenska bolag, skattebeslut, makroekonomi och företagande.',
    },
    {
      slug: 'naringsliv',
      name: 'Näringsliv',
      shortName: 'Näringsliv',
      description:
        'Industri, export, handel, logistik, kompetensförsörjning och storbolagens strategier.',
      seoTitle: 'Näringsliv — Svensk industri, export och handel',
      seoDescription:
        'Fördjupande artiklar om svensk industri, e-handel, arbetsmarknad och tillväxtbolag.',
    },
    {
      slug: 'foretagande',
      name: 'Företagande',
      shortName: 'Företagande',
      description:
        'Ägarledda bolag, beskattning, bokföring, finansiering, rekrytering och ungt entreprenörskap.',
      seoTitle: 'Företagande — Bolagsstyrning, skatt och entreprenörskap',
      seoDescription:
        'Allt för dig som äger och driver företag i Sverige: aktiebolag, enskild firma, tillväxtbolag och e-handel.',
    },
    {
      slug: 'ekonomi-politik',
      name: 'Ekonomi & marknad',
      shortName: 'Ekonomi & marknad',
      description:
        'Räntor, inflation, konjunktur, skatter och beslut som påverkar företagens vardag.',
      seoTitle: 'Ekonomi & marknad — Räntor, skatter och konjunktur',
      seoDescription:
        'Nyheter om räntor, konjunktur, skatter och ekonomiska förändringar för företag och företagare.',
    },
    {
      slug: 'tech-innovation',
      name: 'Tech & Innovation',
      shortName: 'Tech & Innovation',
      description:
        'Svenska SaaS-bolag, AI i näringslivet, kapitalrundor, cybersäkerhet och digitalisering.',
      seoTitle: 'Tech & Innovation — Svenska techbolag och AI',
      seoDescription:
        'Nyheter och analyser om svenska techbolag, AI-verktyg, mjukvara och digital omställning.',
    },
    {
      slug: 'debatt-analys',
      name: 'Debatt & Analys',
      shortName: 'Debatt & Analys',
      description:
        'Ledare, krönikor, oberoende systemtester och vassa analyser om företagsklimatet i Sverige.',
      seoTitle: 'Debatt & Analys — Krönikor och oberoende analyser',
      seoDescription:
        'Bolagsrummets ledare, krönikor, granskningar och jämförelser av svenska affärsverktyg.',
    },
  ] as CategoryMeta[],
} as const;

export function getCategoryMeta(slug: string): CategoryMeta | undefined {
  return siteConfig.categories.find((c) => c.slug === slug);
}
