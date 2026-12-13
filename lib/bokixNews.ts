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
    publishedAt: '2026-12-14T09:00:00+01:00', readingTimeMinutes: 3,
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
    publishedAt: '2026-12-18T09:00:00+01:00', readingTimeMinutes: 3,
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
  {
    id: 'news-bokix-payment-reminders',
    slug: 'bokix-paminnelser-och-drojsmalsranta-pa-fakturor',
    title: 'Bokix skickar påminnelser och räknar dröjsmålsränta på fakturor',
    ingress: 'Obetalda kundfakturor kan följas upp med påminnelser och ränta utifrån förfallodatum. Företaget behöver kontrollera att villkoren stämmer med avtalet.',
    body: `Bokix beskriver i sin information om fakturering hur obetalda kundfakturor kan följas upp med påminnelser. Enligt bolaget kan företaget skicka en påminnelse och låta systemet räkna fram dröjsmålsränta utifrån fakturans förfallodatum.

## Påminnelsen ska stämma med avtalet

Vilken ränta och vilka avgifter som får tas ut beror på avtalet och reglerna i räntelagen. Företaget behöver kontrollera villkoren innan en påminnelse skickas och se till att belopp och datum stämmer med den ursprungliga fakturan.

## Rutinen minskar sena betalningar

En tydlig rutin för att följa upp förfallna fakturor gör det lättare att upptäcka uteblivna betalningar i tid. Påminnelser ersätter inte avstämningen mot banken, men kan korta tiden innan en kund hör av sig.

Uppgifterna om funktionen kommer från Bokix produktinformation. Bolagsrummet har inte testat påminnelseflödet. Ränta och avgifter bör kontrolleras mot avtal och aktuella regler.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-19T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/money-documents.jpg',
    coverCaption: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte Bokix fakturor.',
    tags: ['Bokix', 'Fakturering', 'Påminnelser', 'Dröjsmålsränta'],
    seoDescription: 'Bokix beskriver påminnelser och dröjsmålsränta för obetalda fakturor. Företaget behöver kontrollera villkoren mot avtal och regler.',
    isWire: true,
    sources: [
      { label: 'Bokix: påminnelser och dröjsmålsränta', url: 'https://www.bokix.se/nyheter/paminnelser-och-drojsmalsranta' },
      { label: 'Bokix: funktioner för fakturering', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'news-bokix-vat-report',
    slug: 'bokix-samlar-momsunderlaget-fore-momsdeklarationen',
    title: 'Bokix samlar momsunderlaget inför momsdeklarationen',
    ingress: 'Momsunderlag från försäljning och inköp kan samlas inför deklarationen. Underlaget behöver fortfarande kontrolleras mot bokföringen.',
    body: `Bokix beskriver hur momsunderlag från försäljning och inköp kan samlas inför momsdeklarationen. Rapporten bygger på de affärshändelser som bokförts under perioden och behöver kontrolleras innan uppgifterna redovisas till Skatteverket.

## Underlaget ska gå att följa

Företaget behöver kontrollera att försäljning, inköp och momssatser stämmer och att korrigeringar och kreditfakturor har kommit med. Ett samlat underlag gör det lättare att se vad deklarationen bygger på.

## Deklarationen lämnas av företaget

Bokix kan ta fram underlag, men det är företaget som ansvarar för att deklarationen blir riktig och lämnas i tid. Kontrollera aktuella datum och regler hos Skatteverket, särskilt om verksamheten har förändrats under perioden.

Uppgifterna om arbetsflödet kommer från Bokix produktinformation. Bolagsrummet har inte testat momsrapporten.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-20T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-calculator.jpg',
    coverCaption: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte Bokix momsrapport.',
    tags: ['Bokix', 'Moms', 'Momsdeklaration', 'Bokföring'],
    seoDescription: 'Bokix samlar momsunderlag inför momsdeklarationen. Företaget behöver kontrollera försäljning, inköp och momssatser mot bokföringen.',
    isWire: true,
    sources: [
      { label: 'Bokix: moms och momsrapport', url: 'https://www.bokix.se/nyheter/momsrapport-fore-momsdeklaration' },
      { label: 'Skatteverket: moms och momsdeklaration', url: 'https://www.skatteverket.se/foretag/moms' },
    ],
  },
  {
    id: 'news-bokix-budget-forecast',
    slug: 'bokix-budget-och-prognos-for-nasta-ar',
    title: 'Bokix lägger till budget och prognos för nästa år',
    ingress: 'Ett budgetverktyg ska göra det möjligt att planera intäkter och kostnader inför nästa räkenskapsår. Siffrorna behöver följas upp mot det faktiska utfallet.',
    body: `Bokix beskriver hur företaget kan arbeta med budget och prognos inför ett nytt räkenskapsår. Planen kan byggas upp av förväntade intäkter och kostnader och jämföras med det faktiska utfallet under året.

## Budgeten är en uppskattning

En budget bygger på antaganden om försäljning, priser och kostnader. Ju tydligare antagandena är, desto lättare blir det att förstå varför utfallet skiljer sig när året har börjat.

## Följ upp löpande

Planen får värde först när den jämförs med bokföringen. Företaget bör gå igenom avvikelser med jämna mellanrum och uppdatera prognosen när förutsättningarna ändras.

Uppgifterna om funktionen kommer från Bokix produktinformation. Bolagsrummet har inte testat budgetverktyget.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-21T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-charts.jpg',
    coverCaption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash. Bilden visar inte Bokix budgetverktyg.',
    tags: ['Bokix', 'Budget', 'Prognos', 'Ekonomi'],
    seoDescription: 'Bokix beskriver budget och prognos inför nästa räkenskapsår. Planen behöver följas upp mot bokföringen och uppdateras när förutsättningarna ändras.',
    isWire: true,
    sources: [
      { label: 'Bokix: budget och prognos', url: 'https://www.bokix.se/nyheter/budget-och-prognos' },
      { label: 'Bokix: funktioner', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'news-bokix-year-end-export',
    slug: 'bokix-exporterar-bokforingen-infor-revision-och-bokslut',
    title: 'Bokix exporterar bokföringen inför revision och bokslut',
    ingress: 'Underlag och bokföringsposter kan samlas i en export inför bokslut och granskning. Revisorn behöver fortfarande kunna följa varje verifikation.',
    body: `Bokix beskriver hur bokföringen kan exporteras inför bokslut och revision. Exporten samlar bokföringsposter och underlag som revisorn eller redovisningskonsulten behöver för att granska året.

## Varje post ska gå att följa

En export blir användbar först när verifikationer, fakturor och kvitton går att koppla till rätt bokföringspost. Företaget bör kontrollera att underlagen är läsbara och att inga affärshändelser saknas.

## Stäm av före överlämning

Innan materialet lämnas vidare behöver företaget stämma av bank, moms och eventuella korrigeringar. Den som ansvarar för bokföringen har fortfarande ansvar för att uppgifterna är riktiga.

Uppgifterna om exporten kommer från Bokix produktinformation. Bolagsrummet har inte testat exportfunktionen.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-22T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/paperwork-stack.jpg',
    coverCaption: 'Illustrationsbild: Camilo Rueda López / Unsplash. Bilden visar inte Bokix bokslut.',
    tags: ['Bokix', 'Bokslut', 'Revision', 'Bokföring'],
    seoDescription: 'Bokix beskriver en export av bokföringen inför bokslut och revision. Underlagen behöver gå att koppla till rätt post och stämmas av före överlämning.',
    isWire: true,
    sources: [
      { label: 'Bokix: exportera bokföringen', url: 'https://www.bokix.se/nyheter/exportera-bokforing' },
      { label: 'Bokix: bokföring och fakturering', url: 'https://www.bokix.se/bokforing' },
    ],
  },
  {
    id: 'news-bokix-projects-time-reports',
    slug: 'bokix-kopplar-projekt-och-tidrapporter-till-faktureringen',
    title: 'Bokix kopplar projekt och tidrapporter till faktureringen',
    ingress: 'Tid som rapporteras i ett projekt kan användas som underlag för kundfakturan. Företaget behöver kontrollera timmar, pris och vad som faktiskt ingått.',
    body: `Bokix beskriver hur projekt och tidrapporter kan kopplas samman med faktureringen. När timmarna är rapporterade kan de ligga till grund för en faktura till kunden.

## Kontrollera underlaget

Tidrapporteringen behöver visa vilken tid som lagts på projektet och vem som utfört arbetet. Företaget bör kontrollera timmar, avtalat pris och vilka kostnader som får faktureras vidare.

## Tydliga projekt minskar frågor

En tydlig projektstruktur gör det lättare att följa vad som är fakturerat och vad som återstår. Det minskar risken att timmar glöms bort eller faktureras två gånger.

Uppgifterna om arbetsflödet kommer från Bokix produktinformation. Bolagsrummet har inte testat projekt- och tidrapporteringen.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-23T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-collaboration.jpg',
    coverCaption: 'Illustrationsbild: Vitaly Gariev / Unsplash. Bilden visar inte Bokix projektverktyg.',
    tags: ['Bokix', 'Projekt', 'Tidrapport', 'Fakturering'],
    seoDescription: 'Bokix beskriver hur projekt och tidrapporter kan kopplas till faktureringen. Timmar, pris och underlag behöver kontrolleras före utskick.',
    isWire: true,
    sources: [
      { label: 'Bokix: projekt och tidrapporter', url: 'https://www.bokix.se/nyheter/projekt-och-tidrapporter' },
      { label: 'Bokix: funktioner', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'news-bokix-recurring-invoices',
    slug: 'bokix-schemalagger-aterkommande-fakturor',
    title: 'Bokix gör det möjligt att schemalägga återkommande fakturor',
    ingress: 'Kunder som betalar samma belopp varje månad kan få fakturan schemalagd. Företaget behöver ändå kontrollera belopp, datum och avtal.',
    body: `Bokix beskriver hur återkommande fakturor kan schemaläggas för kunder som betalar samma belopp med jämna mellanrum. Fakturan skapas då utifrån ett upplägg i stället för att skrivas manuellt varje gång.

## Avtalet styr

Ett fast belopp är bara riktigt så länge avtalet och kundens förutsättningar är oförändrade. Företaget bör kontrollera belopp, momssats och faktureringsperiod innan en faktura skickas iväg.

## Se över upplägget med jämna mellanrum

Prisändringar, uppsägningar och ändrade leveranser påverkar faktureringen. En återkommande genomgång av de schemalagda fakturorna minskar risken att gamla belopp ligger kvar.

Uppgifterna om funktionen kommer från Bokix produktinformation. Bolagsrummet har inte testat schemaläggningen.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-24T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/desk-business.jpg',
    coverCaption: 'Illustrationsbild: Andrew Neel / Unsplash. Bilden visar inte Bokix fakturering.',
    tags: ['Bokix', 'Fakturering', 'Återkommande fakturor', 'Avtal'],
    seoDescription: 'Bokix beskriver schemalagda återkommande fakturor. Företaget behöver kontrollera belopp, momssats och avtal innan fakturan skickas.',
    isWire: true,
    sources: [
      { label: 'Bokix: återkommande fakturor', url: 'https://www.bokix.se/nyheter/aterkommande-fakturor' },
      { label: 'Bokix: funktioner för fakturering', url: 'https://www.bokix.se/funktioner' },
    ],
  },
  {
    id: 'news-bokix-year-end-check',
    slug: 'bokix-samlar-en-bokslutskontroll-infor-arsskiftet',
    title: 'Bokix samlar en bokslutskontroll inför årsskiftet',
    ingress: 'Inför årsskiftet behöver företaget ha ordning på underlag, avstämningar och obetalda fakturor. En samlad kontroll gör det lättare att se vad som återstår.',
    body: `Bokix beskriver en kontroll inför bokslut och årsskifte där underlag, avstämningar och öppna poster samlas. Kontrollen är ett stöd för att se vad som behöver åtgärdas innan räkenskapsåret stängs.

## Vanliga punkter att gå igenom

Företaget behöver bland annat stämma av bank och kassa, kontrollera obetalda kundfakturor och se till att kvitton och leverantörsfakturor finns på plats. Moms och skatt ska stämmas av mot deklarationerna.

## Ansvar och deadlines

Bokslut och årsredovisning följer regler och datum som beror på företagets räkenskapsår. Kontrollera aktuella krav och tidsfrister hos Skatteverket och Bolagsverket, eller med en kvalificerad rådgivare.

Uppgifterna om kontrollen kommer från Bokix produktinformation. Bolagsrummet har inte testat bokslutsfunktionen.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-25T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/money-documents.jpg',
    coverCaption: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte Bokix bokslut.',
    tags: ['Bokix', 'Bokslut', 'Årsskifte', 'Bokföring'],
    seoDescription: 'Bokix samlar en kontroll inför bokslut och årsskifte. Underlag, avstämningar och öppna poster behöver gås igenom innan räkenskapsåret stängs.',
    isWire: true,
    sources: [
      { label: 'Bokix: bokslutskontroll', url: 'https://www.bokix.se/nyheter/bokslutskontroll' },
      { label: 'Bolagsverket: årsredovisning för aktiebolag', url: 'https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.html' },
    ],
  },
];
