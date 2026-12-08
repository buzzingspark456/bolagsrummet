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
    publishedAt: '2026-12-15T09:00:00+01:00', readingTimeMinutes: 3,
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
    publishedAt: '2026-12-18T09:00:00+01:00', readingTimeMinutes: 3,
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
    publishedAt: '2026-12-13T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg',
    coverCaption: 'Illustrationsbild: Cherrydeck / Unsplash. Bilden visar inte Bokix inloggning.',
    tags: ['Bokix', 'Säkerhet', 'Inloggning', 'Face ID'],
    seoDescription: 'Bokix meddelade i november att användare kan logga in med Face ID eller fingeravtryck på enheter som stöder funktionen.',
    isWire: true,
    sources: [{ label: 'Bokix: logga in med Face ID', url: 'https://www.bokix.se/nyheter/logga-in-med-face-id' }],
  },
  {
    id: 'news-bokix-support-screenshot',
    slug: 'bokix-gor-det-enklare-att-skicka-skarmbild-till-supporten',
    title: 'Bokix gör det enklare att skicka skärmbild till supporten',
    ingress: 'En ny supportfunktion låter användaren bifoga en skärmbild när ett ärende skickas in. Funktionen kan ge supporten mer sammanhang kring frågan.',
    body: `Bokix presenterade den 8 november 2026 en funktion för att bifoga en skärmbild när användaren kontaktar supporten. Tanken är att bilden ska ge supporten tydligare sammanhang kring det som användaren vill ha hjälp med.

## Bilden kompletterar beskrivningen

En skärmbild kan visa vilken vy eller vilket meddelande ett ärende gäller. Den ersätter inte en tydlig beskrivning, men kan minska behovet av följdfrågor när problemet är svårt att förklara i text.

## Kontrollera bilden före inskick

Skärmbilder kan innehålla personuppgifter, kunduppgifter eller annan känslig information. Användaren bör därför kontrollera vad som syns och bara skicka det som behövs för att beskriva frågan.

Uppgifterna om funktionen kommer från Bokix nyhetsinformation. Bolagsrummet har inte testat supportflödet.` ,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-09T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/desk-business.jpg',
    coverCaption: 'Illustrationsbild: Andrew Neel / Unsplash. Bilden visar inte Bokix support.',
    tags: ['Bokix', 'Support', 'Kundservice'],
    seoDescription: 'Bokix har lagt till möjlighet att bifoga skärmbild när användaren kontaktar supporten. Så fungerar stödet och vad man bör kontrollera före inskick.',
    isWire: true,
    sources: [{ label: 'Bokix: skicka en skärmbild till supporten', url: 'https://www.bokix.se/nyheter/skicka-en-skarmbild-till-supporten' }],
  },
  {
    id: 'news-bokix-receipt-capture',
    slug: 'bokix-forbattrar-avlasning-av-kvitton',
    title: 'Bokix uppdaterar kvittoavläsningen för flera momssatser',
    ingress: 'Bokix beskriver förbättringar för kvitton med flera momssatser och returer. Underlaget behöver fortfarande granskas innan bokföringen godkänns.',
    body: `Bokix publicerade den 25 september 2026 en uppdatering av kvittoavläsningen. Enligt bolaget ska hanteringen av flera momssatser och returer på samma kvitto fungera bättre.

## Förslag som behöver kontrolleras

Automatisk avläsning kan föreslå uppgifter från kvittot, men företagaren behöver kontrollera att datum, belopp, moms och eventuell retur stämmer med originalunderlaget. Det gäller särskilt när ett kvitto omfattar varor med olika momssatser.

## Spara original och följ upp avvikelser

Om avläsningen missar en rad eller tolkar en uppgift fel bör den rättas innan bokföringen färdigställs. En tydlig rutin för att spara kvittot och granska förslaget gör det enklare att följa vad som faktiskt bokförts.

Uppgifterna om produktuppdateringen kommer från Bokix. Bolagsrummet har inte testat kvittoavläsningen.` ,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-10T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-charts.jpg',
    coverCaption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash. Bilden visar inte Bokix app.',
    tags: ['Bokix', 'Kvitton', 'Moms', 'Bokföring'],
    seoDescription: 'Bokix uppger att kvittoavläsningen har förbättrats för underlag med flera momssatser och returer. Granskning behövs fortfarande.',
    isWire: true,
    sources: [{ label: 'Bokix: bättre kvittoavläsning', url: 'https://www.bokix.se/nyheter/kvittoavlasning-flera-momssatser-och-returer' }],
  },
  {
    id: 'news-bokix-accounting-retention',
    slug: 'bokix-bokforingsunderlag-sparas-i-sju-ar',
    title: 'Bokix lyfter frågan om hur länge bokföringsunderlag ska sparas',
    ingress: 'Bokföringsmaterial ska bevaras i sju år enligt Bokix information. Företag behöver också se till att handlingarna går att läsa och ta fram under hela perioden.',
    body: `Bokix publicerade den 25 september 2026 information om att bokföringen ska sparas i sju år. Reglerna innebär att räkenskapsinformation behöver bevaras och vara tillgänglig under hela arkiveringstiden.

## Bevara informationen, inte bara filen

Företaget behöver ha ordning på verifikationer, fakturor och andra handlingar som hör till bokföringen. Det ska gå att förstå vad materialet avser och koppla det till bokförda affärshändelser.

## Säkerställ åtkomst över tid

En fungerande rutin bör omfatta säkerhetskopiering och kontroll av att digitala underlag går att öppna. Företaget ansvarar för att arkiveringen uppfyller reglerna även om bokföringen hanteras i ett externt system.

Uppgiften om sju års bevarande återges från Bokix information. Företag bör kontrollera aktuella krav hos Bokföringsnämnden och Skatteverket.` ,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-11T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/desk-business.jpg',
    coverCaption: 'Illustrationsbild: Camilo Rueda López / Unsplash. Bilden visar inte Bokix arkiv.',
    tags: ['Bokix', 'Bokföring', 'Arkivering', 'Företagande'],
    seoDescription: 'Bokix uppmärksammar att räkenskapsinformation ska bevaras i sju år. Företaget behöver säkra åtkomst och läsbarhet under hela tiden.',
    isWire: true,
    sources: [
      { label: 'Bokix: bokföringen sparas i sju år', url: 'https://www.bokix.se/nyheter/bokforingen-sparas-i-sju-ar' },
      { label: 'Bokföringsnämnden: arkivering', url: 'https://www.bfn.se/redovisningsregler/arkivering/' },
    ],
  },
  {
    id: 'news-bokix-agi-file',
    slug: 'bokix-skapar-agi-fil-fran-lonekorningen',
    title: 'Bokix lägger till AGI-fil direkt från lönekörningen',
    ingress: 'Löneprogrammet skapar en fil för arbetsgivardeklarationen som företagaren själv laddar upp och signerar hos Skatteverket.',
    body: `Bokix meddelade den 25 september 2026 att lönekörningen kan skapa en AGI-fil för uppladdning hos Skatteverket. Bolaget uppger att filen har kontrollerats i myndighetens testtjänst innan funktionen aktiverades.

## Arbetsgivaren lämnar in uppgifterna

AGI-filen är ett underlag för arbetsgivardeklarationen. Företaget behöver självt ladda upp och signera den i Skatteverkets e-tjänst samt kontrollera att uppgifter om lön, skatteavdrag och avgifter är riktiga.

## Avgiften kan bero på den anställdes ålder

Bokix uppger också att systemet väljer arbetsgivaravgift efter den anställdes ålder. Regler och avgiftsnivåer kan ändras, så arbetsgivaren behöver hålla sig uppdaterad och kontrollera löneunderlaget innan deklarationen lämnas.

Uppgifterna om funktionen kommer från Bokix. Bolagsrummet har inte testat AGI-exporten.` ,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-12T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg',
    coverCaption: 'Illustrationsbild: Cherrydeck / Unsplash. Bilden visar inte Bokix lönesystem.',
    tags: ['Bokix', 'Lön', 'AGI', 'Arbetsgivare'],
    seoDescription: 'Bokix uppger att programmet skapar en AGI-fil efter lönekörningen. Arbetsgivaren laddar själv upp och signerar uppgifterna hos Skatteverket.',
    isWire: true,
    sources: [
      { label: 'Bokix: AGI-fil och arbetsgivaravgift efter ålder', url: 'https://www.bokix.se/nyheter/agi-fil-och-arbetsgivaravgift-efter-alder' },
      { label: 'Skatteverket: lämna arbetsgivardeklaration', url: 'https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration' },
    ],
  },
  {
    id: 'news-bokix-payroll-costs',
    slug: 'bokix-lon-samlar-skatt-avgifter-och-lonebesked',
    title: 'Bokix samlar lönebesked och arbetsgivaravgifter i lönekörningen',
    ingress: 'Bokix beskriver hur skatteavdrag, arbetsgivaravgifter och lönebesked hanteras i samma arbetsflöde för mindre arbetsgivare.',
    body: `Bokix beskriver i sin information om lönetjänsten hur lönekörningen kan räkna fram skatteavdrag och arbetsgivaravgifter samt skapa lönebesked. Funktionerna riktar sig till företag som sköter löner utan ett separat lönesystem.

## Uppgifter som måste stämma

Löneberäkningen bygger på uppgifter om den anställde, lön, frånvaro och skatteinställningar. Arbetsgivaren behöver kontrollera underlaget och se till att ändringar har kommit med innan lönen betalas ut.

## Arbetsgivarens ansvar kvarstår

Ett digitalt arbetsflöde kan samla beräkningar och dokumentation, men arbetsgivaren ansvarar fortfarande för att lönen och rapporteringen blir korrekta. Kontrollera aktuella regler och stäm av deklarationen mot löneunderlaget.

Uppgifterna om Bokix funktioner kommer från bolagets produktinformation. Bolagsrummet har inte gjort ett eget test av lönetjänsten.` ,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-16T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/business-meeting.jpg',
    coverCaption: 'Illustrationsbild: Vitaly Gariev / Unsplash. Bilden visar inte Bokix eller en faktisk lönekörning.',
    tags: ['Bokix', 'Lön', 'Lönebesked', 'Arbetsgivaravgift'],
    seoDescription: 'Bokix lönetjänst samlar skatteavdrag, arbetsgivaravgifter och lönebesked. Arbetsgivaren behöver fortfarande kontrollera uppgifterna.',
    isWire: true,
    sources: [{ label: 'Bokix: lön och arbetsgivare', url: 'https://www.bokix.se/lon' }],
  },
  {
    id: 'news-bokix-mobile-bookkeeping',
    slug: 'bokix-kvitton-i-mobilen-och-bokforingsforslag',
    title: 'Bokix vill korta vägen från kvitto till bokföring',
    ingress: 'Mobil kvittohantering och bokföringsförslag ska samla underlaget nära registreringen, men företagaren behöver granska tolkningen.',
    body: `Bokix lyfter fram mobil kvittohantering som ett sätt att spara underlag nära inköpet. En bild av kvittot kan användas som underlag för ett bokföringsförslag som användaren granskar innan det sparas.

## Fånga underlaget när köpet sker

När kvittot fotograferas direkt blir det lättare att koppla inköpet till datum, belopp och verksamhet. Underlaget behöver ändå visa vad som köpts och varför kostnaden hör till företaget.

## Granska förslaget före bokföring

Automatiska förslag kan spara inmatning, men företagaren behöver kontrollera konto, moms och belopp. Om något saknas bör uppgifterna kompletteras innan verifikationen godkänns.

Uppgifterna om Bokix arbetsflöde kommer från företagets produktinformation. Bolagsrummet har inte testat appens kvittohantering.` ,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-17T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/small-shop.jpg',
    coverCaption: 'Illustrationsbild: Zhen Yao / Unsplash. Bilden visar inte Bokix app.',
    tags: ['Bokix', 'Kvitton', 'Mobil', 'Bokföring'],
    seoDescription: 'Bokix beskriver ett mobilflöde för kvitton och bokföringsförslag. Företagaren behöver kontrollera konto, moms och belopp.',
    isWire: true,
    sources: [{ label: 'Bokix: bokföring och fakturering', url: 'https://www.bokix.se/bokforing' }],
  },
  {
    id: 'news-bokix-bank-connection',
    slug: 'bokix-bankkoppling-hamtar-transaktioner-till-bokforingen',
    title: 'Bokix beskriver hur bankkopplingen hämtar företagets transaktioner',
    ingress: 'En bankkoppling kan minska manuell registrering, men transaktionerna behöver fortfarande stämmas av och kopplas till rätt affärshändelse.',
    body: `Bokix beskriver bankkoppling som ett sätt att föra över företagets banktransaktioner till bokföringen. När kontohändelserna hämtas in kan de matchas mot fakturor eller registreras med ett bokföringsförslag.

## Avstämningen är fortfarande central

En importerad transaktion visar att en betalning har skett, men inte alltid vad den avser. Företaget behöver kontrollera datum, belopp, motpart och underlag innan händelsen bokförs.

## Granska behörighet och konton

Före anslutning bör företaget kontrollera vilken bank och vilka konton som omfattas samt vilka behörigheter kopplingen kräver. Vid avvikelser behöver bokföringen jämföras med kontoutdraget.

Uppgifterna om arbetsflödet kommer från Bokix produktinformation. Bolagsrummet har inte testat bankkopplingen.` ,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-14T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-charts.jpg',
    coverCaption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash. Bilden visar inte Bokix bankkoppling.',
    tags: ['Bokix', 'Bankkoppling', 'Bokföring', 'Betalningar'],
    seoDescription: 'Bokix bankkoppling kan hämta kontotransaktioner till bokföringen. Företaget behöver granska underlag och stämma av mot kontoutdraget.',
    isWire: true,
    sources: [
      { label: 'Bokix: koppla banken', url: 'https://www.bokix.se/koppla-banken' },
      { label: 'Bokix: bokföring och fakturering', url: 'https://www.bokix.se/bokforing' },
    ],
  },
];
