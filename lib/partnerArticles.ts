import type { Article } from './types';

const bokixStudio = {
  name: 'Bokix Partnerstudio',
  role: 'Annonsör',
  initials: 'BX',
  bio: 'Kommersiellt innehåll framtaget tillsammans med Bokix och granskat för tydlig annonsmärkning.',
};

export const BOKIX_PARTNER_ARTICLES: Article[] = [
  {
    id: 'partner-bokix-stripe-payment-flow',
    slug: 'bokix-kortbetalning-pa-fakturan-och-bokforingen',
    title: 'Bokix: när kunden betalar fakturan följer bokföringen med',
    ingress: 'Med Stripe kan kunden betala en Bokix-faktura med kort. Bokix beskriver hur betalningen prickas av och förs vidare till bokföringen.',
    body: `En kundfaktura behöver följas hela vägen från utskick till betalning och bokföring. Bokix erbjuder en Stripe-koppling där kunden kan betala direkt från fakturan med kort. Bokix uppger också att Apple Pay och Google Pay kan användas när betalningen sker via den anslutningen.

## Från betalning till avstämning

När Stripe är anslutet kan betalningshändelsen markeras mot fakturan. Bokix beskriver att intäkt, moms och transaktionsavgift då bokförs i samma flöde. Det kan minska behovet av att registrera varje led för hand, men företagaren behöver fortfarande följa upp att utbetalningen från betaltjänsten stämmer mot kontoutdraget.

## Kontrollera avgifter och inställningar

Kortbetalning kräver ett eget Stripe-konto och omfattas av betaltjänstens villkor och avgifter. Dessa kostnader kan variera. Företaget bör kontrollera att bokföringsförslaget och utbetalningen stämmer innan perioden avslutas.

Den här partnerartikeln bygger på produktinformation från Bokix. Funktioner och betalmetoder återges enligt Bokix och kan bero på kontoinställningar och tillgänglighet hos Stripe.`,
    category: 'foretagande', articleType: 'native', author: bokixStudio,
    publishedAt: '2026-12-08T21:45:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-charts.jpg',
    coverCaption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash. Bilden visar inte Bokix eller Stripe.',
    tags: ['Annons', 'Bokix', 'Fakturering', 'Stripe'],
    seoDescription: 'Annons i samarbete med Bokix om Stripe-betalning på kundfakturor och hur betalningen kan föras vidare till bokföringen.',
    isSponsored: true, showBokixTip: false,
    sources: [
      { label: 'Bokix: ta betalt med kort och Stripe', url: 'https://www.bokix.se/nyheter/ta-betalt-med-kort-och-stripe' },
      { label: 'Bokix: funktioner för fakturering', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'partner-bokix-zettle-daily-sales',
    slug: 'bokix-zettle-dagsforsaljning-i-bokforingen',
    title: 'Bokix + Zettle: dagsförsäljningen går vidare till bokföringen',
    ingress: 'Bokix beskriver en koppling som hämtar butikens dagsförsäljning från Zettle och skapar ett dagsavslut med moms och avgifter.',
    body: `För en butik, ett café eller en salong består dagens försäljning ofta av många separata köp. I Bokix beskrivs Zettle-kopplingen som ett sätt att samla dagsförsäljningen i ett bokföringsunderlag i stället för att föra in varje köp separat.

## Ett samlat dagsavslut

Enligt Bokix hämtar kopplingen dagens försäljning och skapar ett dagsavslut där försäljning, momssatser och avgifter kan följas. Tanken är att underlaget ska gå att stämma av mot Zettles utbetalning och företagets kontoutdrag.

Det är fortfarande viktigt att kontrollera att dagsavslutet motsvarar kassans rapport och att returer eller andra justeringar har kommit med. En automatisk överföring gör inte avstämningen överflödig.

## Kontrollera kopplingen före rutin

Företaget behöver ansluta sina konton och kontrollera hur betalavgifter och utbetalningar visas i bokföringen. Bokix anger att den automatiska hanteringen gäller den anslutna Zettle-försäljningen.

Partnerartikeln återger Bokix egen beskrivning av integrationen. Den visar inte ett oberoende test av produkten.`,
    category: 'foretagande', articleType: 'native', author: bokixStudio,
    publishedAt: '2026-12-12T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/small-shop.jpg',
    coverCaption: 'Illustrationsbild: Zhen Yao / Unsplash. Bilden visar inte en Bokix-kund eller Zettle-kassa.',
    tags: ['Annons', 'Bokix', 'Zettle', 'Butik'],
    seoDescription: 'Annons i samarbete med Bokix om Zettle-kopplingen för dagsförsäljning, moms, avgifter och bokföringsavstämning.',
    isSponsored: true, showBokixTip: false,
    sources: [
      { label: 'Bokix: kassaförsäljning och dagsavslut med Zettle', url: 'https://www.bokix.se/nyheter/kassaforsaljning-och-dagsavslut-med-zettle' },
      { label: 'Bokix: funktioner och integrationer', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'partner-bokix-gmail-invoices',
    slug: 'bokix-fakturor-fran-gmail-och-svar-i-inkorgen',
    title: 'Bokix: skicka fakturor från Gmail och samla svaren i inkorgen',
    ingress: 'Bokix beskriver en Gmail-koppling där fakturor, offerter och påminnelser kan skickas från företagets egen adress.',
    body: `Fakturor skickas ofta från ett ekonomisystem, medan kundens svar hamnar i en separat inkorg. Bokix erbjuder en koppling till Gmail som enligt företaget låter användaren skicka fakturor, offerter och påminnelser från sin egen adress.

## Samma avsändare i kunddialogen

Bokix uppger att kundernas svar då kommer tillbaka till den anslutna inkorgen. Det kan göra det lättare att hålla ihop utskick och uppföljning. Innan en faktura skickas bör företaget ändå kontrollera mottagare, belopp, betalningsvillkor och bilagor.

## Gå igenom behörigheten

En e-postkoppling kräver att användaren godkänner åtkomst mellan tjänsterna. Bokix skriver att kopplingen inte ger företaget möjlighet att läsa användarens e-post. Den som ansluter tjänsten bör själv läsa igenom behörigheterna och Bokix aktuella integritetsinformation.

Det här är kommersiellt innehåll framtaget tillsammans med Bokix. Beskrivningen av kopplingen bygger på Bokix egen produktinformation och är inte ett oberoende säkerhetstest.`,
    category: 'foretagande', articleType: 'native', author: bokixStudio,
    publishedAt: '2026-12-16T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/desk-business.jpg',
    coverCaption: 'Illustrationsbild: Andrew Neel / Unsplash. Bilden visar inte Bokix fakturering.',
    tags: ['Annons', 'Bokix', 'Gmail', 'Fakturering'],
    seoDescription: 'Annons i samarbete med Bokix om att skicka fakturor, offerter och påminnelser från Gmail och hantera kundsvar.',
    isSponsored: true, showBokixTip: false,
    sources: [
      { label: 'Bokix: skicka fakturor från din egen Gmail', url: 'https://www.bokix.se/nyheter/skicka-fakturor-fran-din-egen-gmail' },
      { label: 'Bokix: integrationer', url: 'https://www.bokix.se/integrationer' },
    ],
  },
  {
    id: 'partner-bokix-face-id-login',
    slug: 'bokix-logga-in-med-face-id-eller-fingeravtryck',
    title: 'Bokix: logga in med Face ID eller fingeravtryck',
    ingress: 'Bokix har beskrivit lösenordsfri inloggning med Face ID eller fingeravtryck på enheter som stöder funktionen.',
    body: `Bokix har lagt till inloggning med Face ID eller fingeravtryck som ett alternativ till att skriva lösenord. Enligt företagets produktinformation används funktionen på enheter där biometrisk inloggning finns tillgänglig.

## Biometri på den egna enheten

Face ID och fingeravtryck används för att bekräfta användarens identitet på enheten. Om funktionen saknas eller inte kan användas behöver användaren välja ett annat inloggningssätt. Tillgängligheten kan därför bero på både enhetens stöd och hur kontot är inställt.

## Säkerhet är mer än en knapp

En snabbare inloggning ersätter inte grundläggande kontoskydd. Använd en säker enhet, håll operativsystemet uppdaterat och skydda återställningsmetoderna för kontot.

Den här partnerartikeln bygger på Bokix egen information om tjänsten. Bolagsrummet har inte gjort en teknisk granskning av inloggningslösningen.`,
    category: 'foretagande', articleType: 'native', author: bokixStudio,
    publishedAt: '2026-12-20T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg',
    coverCaption: 'Illustrationsbild: Cherrydeck / Unsplash. Bilden visar inte Bokix inloggning.',
    tags: ['Annons', 'Bokix', 'Säkerhet', 'Inloggning'],
    seoDescription: 'Annons i samarbete med Bokix om lösenordsfri inloggning med Face ID eller fingeravtryck.',
    isSponsored: true, showBokixTip: false,
    sources: [{ label: 'Bokix: logga in med Face ID', url: 'https://www.bokix.se/nyheter/logga-in-med-face-id' }],
  },
];
