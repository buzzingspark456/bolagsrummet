import type { Article } from './types';

const editor = {
  name: 'Bolagsrummets redaktion',
  role: 'Redaktionen',
  initials: 'BR',
  bio: 'Bolagsrummets redaktion bevakar företagande och näringsliv.',
};

export const BOKIX_NEWS_ARTICLES: Article[] = [
  {
    id: 'news-bokix-stripe-payment-flow',
    slug: 'bokix-kortbetalning-pa-fakturan-och-bokforingen',
    title: 'Bokix kopplar Stripe-betalning till kundfakturor',
    ingress: 'I en produktuppdatering den 25 september beskriver Bokix hur kortbetalning kan prickas av mot fakturan och föras vidare till bokföringen.',
    body: `Bokix meddelade den 25 september 2026 att kunder kan betala företagets fakturor med kort genom en koppling till Stripe. Enligt bolaget kan även Apple Pay och Google Pay användas via anslutningen.

## Från betalning till bokföring

När Stripe är anslutet kan betalningen markeras mot fakturan. Bokix uppger att intäkt, moms och transaktionsavgift då bokförs i samma flöde. Företaget behöver fortfarande stämma av utbetalningen från betaltjänsten mot kontoutdraget.

## Kontrollera avgifter och inställningar

Kortbetalning kräver ett eget Stripe-konto och omfattas av betaltjänstens villkor och avgifter. Kostnaderna kan variera. Företaget bör kontrollera bokföringsposterna och utbetalningen innan perioden avslutas.

Uppgifterna kommer från Bokix produktbesked. Bolagsrummet har inte gjort ett eget test av Stripe-kopplingen.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-08T21:30:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-charts.jpg',
    coverCaption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash. Bilden visar inte Bokix eller Stripe.',
    tags: ['Bokix', 'Fakturering', 'Stripe', 'Betalningar'],
    seoDescription: 'Bokix beskriver hur kortbetalningar via Stripe kan registreras mot kundfakturor och föras vidare till bokföringen.',
    isWire: true,
    sources: [
      { label: 'Bokix: ta betalt med kort och Stripe', url: 'https://www.bokix.se/nyheter/ta-betalt-med-kort-och-stripe' },
      { label: 'Bokix: funktioner för fakturering', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'news-bokix-zettle-daily-sales',
    slug: 'bokix-zettle-dagsforsaljning-i-bokforingen',
    title: 'Bokix kopplar Zettle-försäljning till ett dagsavslut',
    ingress: 'En uppdatering från den 25 september beskriver hur dagsförsäljning från Zettle kan hämtas till bokföringen med moms och avgifter.',
    body: `Bokix meddelade den 25 september 2026 att Zettle-försäljning kan hämtas in och sammanställas som ett dagsavslut i bokföringen. Funktionen riktar sig bland annat till verksamheter som tar betalt i butik, café eller salong.

## Ett samlat dagsavslut

Enligt Bokix hämtar kopplingen dagens försäljning och skapar ett dagsavslut där försäljning, momssatser och avgifter redovisas. Underlaget behöver stämmas av mot Zettles utbetalning och företagets kontoutdrag.

Det är fortfarande viktigt att kontrollera att dagsavslutet motsvarar kassans rapport och att returer eller andra justeringar har kommit med. En automatisk överföring gör inte avstämningen överflödig.

## Kontrollera kopplingen före rutin

Företaget behöver ansluta sina konton och kontrollera hur betalavgifter och utbetalningar visas i bokföringen. Bolagsrummet har inte testat integrationen.

Uppgifterna bygger på Bokix produktbesked från september.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-11T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/small-shop.jpg',
    coverCaption: 'Illustrationsbild: Zhen Yao / Unsplash. Bilden visar inte en Bokix-kund eller Zettle-kassa.',
    tags: ['Bokix', 'Zettle', 'Butik', 'Bokföring'],
    seoDescription: 'Bokix uppger att dagsförsäljning från Zettle kan hämtas till bokföringen med uppgifter om moms och avgifter.',
    isWire: true,
    sources: [
      { label: 'Bokix: kassaförsäljning och dagsavslut med Zettle', url: 'https://www.bokix.se/nyheter/kassaforsaljning-och-dagsavslut-med-zettle' },
      { label: 'Bokix: funktioner och integrationer', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'news-bokix-gmail-invoices',
    slug: 'bokix-fakturor-fran-gmail-och-svar-i-inkorgen',
    title: 'Bokix lägger till fakturautskick via Gmail',
    ingress: 'I en uppdatering den 28 september presenterade bolaget en koppling för att skicka fakturor, offerter och påminnelser från företagets egen adress.',
    body: `Bokix presenterade den 28 september 2026 en koppling till Gmail. Enligt bolaget kan användaren skicka fakturor, offerter och betalningspåminnelser från sin egen e-postadress.

## Samma avsändare i kunddialogen

Bokix uppger att kundernas svar då kommer tillbaka till den anslutna inkorgen. Innan ett utskick görs behöver företaget fortfarande kontrollera mottagare, belopp, betalningsvillkor och bilagor.

## Gå igenom behörigheten

En e-postkoppling kräver att användaren godkänner åtkomst mellan tjänsterna. Bokix uppger att kopplingen inte ger företaget möjlighet att läsa användarens e-post. Den som ansluter tjänsten bör kontrollera de behörigheter som visas och läsa den aktuella integritetsinformationen.

Uppgifterna kommer från Bokix produktbesked. Bolagsrummet har inte gjort en egen granskning av integrationens behörigheter.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-13T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/desk-business.jpg',
    coverCaption: 'Illustrationsbild: Andrew Neel / Unsplash. Bilden visar inte Bokix fakturering.',
    tags: ['Bokix', 'Gmail', 'Fakturering', 'E-post'],
    seoDescription: 'Bokix uppger att Gmail-kopplingen kan användas för att skicka fakturor, offerter och påminnelser från företagets egen adress.',
    isWire: true,
    sources: [
      { label: 'Bokix: skicka fakturor från din egen Gmail', url: 'https://www.bokix.se/nyheter/skicka-fakturor-fran-din-egen-gmail' },
      { label: 'Bokix: integrationer', url: 'https://www.bokix.se/integrationer' },
    ],
  },
  {
    id: 'news-bokix-face-id-login',
    slug: 'bokix-logga-in-med-face-id-eller-fingeravtryck',
    title: 'Bokix öppnar för inloggning med Face ID',
    ingress: 'Bolaget meddelade den 8 november att användare kan logga in med Face ID eller fingeravtryck på enheter som stöder funktionen.',
    body: `Bokix meddelade den 8 november 2026 att lösenordsfri inloggning med Face ID eller fingeravtryck har lagts till som ett alternativ. Funktionen används på enheter där biometrisk inloggning finns tillgänglig.

## Biometri på den egna enheten

Face ID och fingeravtryck används för att bekräfta användarens identitet på enheten. Om funktionen saknas eller inte kan användas behöver användaren välja ett annat inloggningssätt. Tillgängligheten kan därför bero på både enhetens stöd och hur kontot är inställt.

## Säkerhet är mer än en knapp

En snabbare inloggning ersätter inte grundläggande kontoskydd. Använd en säker enhet, håll operativsystemet uppdaterat och skydda återställningsmetoderna för kontot.

Uppgifterna om funktionen kommer från Bokix. Bolagsrummet har inte gjort en teknisk granskning av inloggningslösningen.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-15T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg',
    coverCaption: 'Illustrationsbild: Cherrydeck / Unsplash. Bilden visar inte Bokix inloggning.',
    tags: ['Bokix', 'Säkerhet', 'Inloggning', 'Face ID'],
    seoDescription: 'Bokix meddelade i november att användare kan logga in med Face ID eller fingeravtryck på enheter som stöder funktionen.',
    isWire: true,
    sources: [{ label: 'Bokix: logga in med Face ID', url: 'https://www.bokix.se/nyheter/logga-in-med-face-id' }],
  },
];
