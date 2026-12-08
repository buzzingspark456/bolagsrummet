import type { Article } from './types';
import { ADDITIONAL_ARTICLES } from './additionalArticles';
import { RECENT_BUSINESS_NEWS } from './recentBusinessNews';
import { BOKIX_PARTNER_ARTICLES } from './partnerArticles';

const editor = {
  name: 'Bolagsrummets redaktion',
  role: 'Redaktionen',
  initials: 'BR',
  bio: 'Bolagsrummet bevakar företagande och ekonomi. Våra guider bygger på myndighetskällor och uppdateras när regler ändras.',
};

const photo = {
  desk: '/images/desk-business.jpg',
  finance: '/images/finance-charts.jpg',
  paperwork: '/images/desk-business.jpg',
  meeting: '/images/business-meeting.jpg',
  office: '/images/office-team.jpg',
  shop: '/images/small-shop.jpg',
};

const captions = {
  paperwork: 'Illustrationsbild: Camilo Rueda López / Unsplash.',
  calculator: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte svenska skatteblanketter.',
  money: 'Illustrationsbild: Jakub Żerdzicki / Unsplash.',
  shop: 'Illustrationsbild: Vitaly Gariev / Unsplash.',
  factory: 'Illustrationsbild: Remy Gieling / Unsplash.',
  wind: 'Illustrationsbild: Jesse Barker / Unsplash.',
  machinery: 'Illustrationsbild: xing bowen / Unsplash.',
  collaboration: 'Illustrationsbild: Vitaly Gariev / Unsplash.',
  teamLaptop: 'Illustrationsbild: Cherrydeck / Unsplash.',
  engineer: 'Illustrationsbild: ThisisEngineering / Unsplash.',
  lab: 'Illustrationsbild: Nathan Rimoux / Unsplash.',
  loading: 'Illustrationsbild: Jerry Wei / Unsplash.',
  warehouse: 'Illustrationsbild: Russ Murray / Unsplash.',
  delivery: 'Illustrationsbild: Georgi Kalaydzhiev / Unsplash.',
  stockholm: 'Illustrationsbild: Keisha Østergaard / Unsplash.',
};

export const SEED_ARTICLES: Article[] = [
  {
    id: 'news-clas-ohlson-q2-2026',
    slug: 'clas-ohlsons-e-handel-vaxte-38-procent-q2-2026',
    title: 'Clas Ohlsons e-handel växte 38 procent – förvärv stod för en del av ökningen',
    ingress: 'I bolagets andra kvartal ökade onlineförsäljningen till 788 miljoner kronor. Den totala omsättningen steg också, medan rörelseresultatet blev 516 miljoner kronor.',
    body: `Clas Ohlson redovisade på torsdagen sin delårsrapport för det andra kvartalet i räkenskapsåret 2026/27. Perioden omfattar augusti till oktober. Nettoomsättningen uppgick till 3 527 miljoner kronor, jämfört med 3 009 miljoner under motsvarande kvartal året före.

Onlineförsäljningen var 788 miljoner kronor, upp från 572 miljoner. Det motsvarar en ökning på 38 procent. Bolaget uppger samtidigt att 13 procentenheter av ökningen kom från förvärvade e-handelsbolag. Det är därför missvisande att beskriva hela ökningen som organisk tillväxt.

## Högre omsättning och rörelseresultat

Rörelseresultatet blev 516 miljoner kronor, mot 410 miljoner samma kvartal föregående år. Försäljningstillväxten förklaras i rapporten av både den organiska utvecklingen, förvärv och valutaeffekter. Bolaget redovisar inte i den här jämförelsen hur varje kanal bidrog till resultatförändringen.

För företag som följer detaljhandeln är skillnaden mellan tillväxt i omsättning och lönsamhet central. Ökad försäljning säger inte i sig hur marginalerna, lagerbindningen eller kostnaderna för att nå kunder har utvecklats. Den som jämför bolag bör därför läsa hela rapporten och följa flera perioder.

## Vad rapporten säger om handeln

Clas Ohlson är en stor kedja med verksamhet i flera länder. Resultatet kan därför inte direkt översättas till läget för mindre svenska e-handlare. Rapporten ger däremot ett konkret exempel på hur snabbt onlinekanalen kan växa när bolaget kombinerar sin egen försäljning med förvärv.

Nästa steg för den som analyserar utvecklingen är att jämföra den organiska tillväxten med förvärvad tillväxt och följa bruttomarginal, lager och kassaflöde. Det ger en bättre bild av om expansionen också skapar uthållig lönsamhet.

### Källkritik

Uppgifterna i artikeln kommer från Clas Ohlsons delårsrapport. Procentsiffror och belopp avser bolagets rapporterade period och har inte justerats av Bolagsrummet.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T08:00:00+01:00', readingTimeMinutes: 3,
    coverImage: photo.shop, coverCaption: 'Illustrationsbild: Zhen Yao / Unsplash. Bilden visar inte en Clas Ohlson-butik.',
    tags: ['Clas Ohlson', 'E-handel', 'Delårsrapport'], seoDescription: 'Clas Ohlsons onlineförsäljning ökade 38 procent i Q2 2026/27. Här är rapportens siffror och vad de säger – och inte säger – om tillväxten.',
    isWire: true,
    sources: [
      { label: 'Clas Ohlsons delårsrapport Q2 2026/27', url: 'https://mfn.se/a/clas-ohlson/clas-ohlsons-delarsrapport-q2-2026-2027.iframe' },
    ],
  },
  {
    id: 'news-scb-services-q3-2026',
    slug: 'svensk-tjansteexport-nadde-358-miljarder-q3-2026',
    title: 'Svensk tjänsteexport nådde 358 miljarder under tredje kvartalet',
    ingress: 'Exporten av tjänster ökade 7,7 procent jämfört med samma kvartal i fjol. Importen var samtidigt större, vilket lämnade ett underskott i tjänstehandeln.',
    body: `Sveriges tjänsteexport uppgick till 357,5 miljarder kronor under tredje kvartalet 2026, enligt statistik från Statistiska centralbyrån. Tjänsteimporten var 382,3 miljarder kronor. Skillnaden innebar ett underskott på omkring 24,7 miljarder.

Exportvärdet ökade med 7,7 procent jämfört med tredje kvartalet 2025. Importen steg med 6,2 procent. SCB redovisar värdena i löpande priser, vilket betyder att siffrorna inte har rensats för inflation eller valutaeffekter.

## Vilka tjänster väger tungt?

Andra affärstjänster var den största redovisade exportgruppen, med ett värde på drygt 104 miljarder kronor. Telekommunikations-, data- och informationstjänster stod för omkring 66,5 miljarder. Transporttjänster uppgick till cirka 42,5 miljarder.

Statistiken omfattar gränsöverskridande handel med tjänster, inte enbart svenska konsultföretag. Den går därför inte att läsa som ett mått på lönsamhet eller tillväxt för varje enskilt företag. Ett högre exportvärde kan exempelvis påverkas av priser och valutor.

## Vad kan tjänsteföretag ta med sig?

För ett företag som säljer konsultarbete, programvara eller andra tjänster utomlands finns två separata frågor: hur marknaden utvecklas och vilka regler som gäller för den egna försäljningen. SCB:s totalsiffror svarar på den första i ett brett perspektiv, men inte på företagets momsbehandling, betalningsrisk eller lokala avtalsvillkor.

Vid försäljning till ett företag i ett annat EU-land behöver säljaren bland annat kontrollera köparens momsregistreringsnummer och bedöma om omvänd betalningsskyldighet gäller. Försäljning till privatpersoner följer andra regler. Skatteverkets vägledning bör kontrolleras för den konkreta affären.

### Så ska siffran läsas

SCB:s jämförelse gäller nominella belopp mellan två kvartal. Den visar utvecklingen i tjänstehandeln som helhet, men är inte ett volymmått och säger inget direkt om marginalerna i en viss bransch.`,
    category: 'ekonomi-politik', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T08:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/warehouse-stock.jpg', coverCaption: captions.warehouse,
    tags: ['SCB', 'Tjänsteexport', 'Utrikeshandel'], seoDescription: 'SCB:s statistik visar att tjänsteexporten uppgick till 357,5 miljarder kronor under Q3 2026. Vi går igenom siffrorna och deras begränsningar.',
    isWire: true,
    sources: [
      { label: 'SCB: Utrikeshandel med tjänster, kvartal 3 2026', url: 'https://www.scb.se/hitta-statistik/statistik-efter-amne/naringsverksamhet-och-utrikeshandel/utrikeshandel/utrikeshandel-med-tjanster/pong/statistiknyhet/utrikeshandel-med-tjanster-kvartal-3-2026/' },
      { label: 'Skatteverket: försäljning till andra EU-länder', url: 'https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/forsaljningtillandraeulander' },
    ],
  },
  {
    id: 'news-skanska-us-order-2026',
    slug: 'skanska-far-laboratorieorder-i-usa-vard-680-miljoner',
    title: 'Skanska får laboratorieorder i USA värd omkring 680 miljoner kronor',
    ingress: 'Uppdraget gäller ombyggnad av en befintlig byggnad åt vårdaktören Sutter Health i Kalifornien. Arbetet väntas starta under första kvartalet 2027.',
    body: `Skanska har tecknat avtal med Sutter Health om att bygga om en befintlig byggnad till ett kliniskt laboratorium i Pleasanton i Kalifornien. Kontraktet är värt 72 miljoner dollar, motsvarande cirka 680 miljoner kronor enligt bolagets pressmeddelande.

Uppdraget omfattar en ombyggnad av omkring 7 100 kvadratmeter. Skanska beskriver arbetet som en omfattande invändig renovering med nya installationer och anpassningar för laboratorieverksamhet. Byggstart är planerad till första kvartalet 2027 och färdigställande till andra kvartalet 2028.

## Ordern bokas i USA

Enligt Skanska kommer kontraktet att ingå i orderingången för den amerikanska verksamheten under fjärde kvartalet 2026. Ordervärdet är en uppgift från bolaget och ska inte förväxlas med intäkt eller vinst. Intäkter från byggprojekt redovisas normalt över tid i takt med att arbetet utförs, enligt redovisningsprinciperna som bolaget tillämpar.

Uppdraget visar hur ett svenskt börsbolag kan vinna projekt på en marknad utanför Norden. För underleverantörer och konsulter kan internationella byggprojekt skapa affärsmöjligheter, men de innebär också krav på lokala standarder, försäkringar, avtal och leveranskapacitet.

## Vad som ännu inte är känt

Skanskas pressmeddelande anger inte projektets beräknade marginal eller hur ordern påverkar resultatet. Bolaget har inte heller beskrivit någon påverkan på den svenska verksamheten. Artikeln bygger därför på de uppgifter som offentliggjorts om själva kontraktet.

### Källor och metod

Ordervärde, omfattning och tidsplan återges från Skanskas pressmeddelande den 4 december 2026. Kronbeloppet är bolagets angivna ungefärliga omräkning av 72 miljoner dollar.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T07:30:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/lab-research.jpg', coverCaption: `${captions.lab} Bilden visar inte projektet i Kalifornien.`,
    tags: ['Skanska', 'Bygg', 'USA'], seoDescription: 'Skanska har fått ett bygguppdrag i Kalifornien värt cirka 680 miljoner kronor. Här är omfattningen, tidsplanen och vad som ännu inte framgår.',
    isLead: true, isWire: true,
    sources: [
      { label: 'Skanska: pressmeddelande om laboratorieprojektet', url: 'https://www.prnewswire.com/news-releases/skanska-to-build-a-clinical-lab-in-pleasanton-california-usa-for-usd-72m-about-sek-680m-302957781.html' },
    ],
  },
  {
    id: 'guide-start-limited-company', slug: 'starta-aktiebolag-checklista-fore-forsta-fakturan',
    title: 'Starta aktiebolag: det här behöver du ordna före första fakturan',
    ingress: 'Från aktiekapital och registrering till F-skatt, moms och bokföring. Här är en praktisk ordning för att få bolaget på plats utan att missa grundstegen.',
    body: `Ett aktiebolag blir en egen juridisk person när det har registrerats. Innan dess behöver grundarna fatta beslut om bland annat ägande, styrelse, verksamhet och räkenskapsår. Det är enklare att reda ut de frågorna före registreringen än när avtal och fakturor redan är på gång.

## 1. Bestäm vad bolaget ska göra

Skriv en kort beskrivning av verksamheten och kontrollera om den kräver särskilt tillstånd. Välj företagsnamn och fundera igenom vem som ska äga aktierna, sitta i styrelsen och kunna teckna bolagets firma. Om ni är flera grundare är ett aktieägaravtal ett sätt att dokumentera hur ni tänker hantera ansvar, arbetsinsatser och en eventuell separation.

## 2. Ordna aktiekapital och bildningshandlingar

För ett privat aktiebolag krävs minst 25 000 kronor i aktiekapital. Grundarna upprättar stiftelseurkund och bolagsordning. Kapitalet kan i vissa fall bestå av egendom som är till nytta för verksamheten, men då gäller särskilda krav.

När handlingarna är klara skickas registreringen till Bolagsverket. De flesta nystartade bolag ska också anmäla verklig huvudman. Kontrollera aktuella avgifter och anvisningar hos myndigheten innan du skickar in ansökan.

## 3. Registrera skatt och moms

Efter bolagsregistreringen ansöker företaget vid behov om F-skatt och momsregistrering hos Skatteverket. Ska bolaget betala ut lön behöver det registreras som arbetsgivare. Vilka registreringar som behövs beror på verksamheten och när den börjar.

F-skatt betyder inte att alla skatter är färdigbetalda. Företaget behöver fortfarande lämna deklarationer och betala preliminärskatt enligt sitt beslut. Sätt en kalenderpåminnelse för varje rapporteringsdatum.

## 4. Gör vardagsrutinerna innan de behövs

Öppna ett konto för företagets betalningar, välj hur bokföringen ska skötas och bestäm vem som följer upp obetalda kundfakturor. Separera privata och företagets utgifter. Spara avtal, kvitton och fakturor i ett system där de går att hitta och säkerhetskopiera.

Ett aktiebolag ska upprätta årsredovisning varje år och lämna in den till Bolagsverket. Styrelsen bär ansvaret även om en redovisningskonsult hjälper till. Lägg därför in årsbokslut, bolagsstämma och inlämning i företagets kalender från början.

### Checklista

- Bestäm ägare, styrelse, verksamhet och räkenskapsår.
- Upprätta stiftelseurkund och bolagsordning.
- Ordna minst 25 000 kronor i aktiekapital och registrera bolaget.
- Anmäl verklig huvudman när det krävs.
- Ansök om relevanta skatteregistreringar.
- Sätt upp fakturering, bokföring och dokumentförvaring.

Behöver upplägget anpassas efter flera ägare, apportegendom eller särskilda tillstånd bör du kontrollera kraven med Bolagsverket, verksamt.se eller en kvalificerad rådgivare innan du registrerar bolaget.`,
    category: 'foretagande', articleType: 'guide', author: editor,
    publishedAt: '2026-12-04T06:00:00+01:00', readingTimeMinutes: 5,
    coverImage: photo.desk, coverCaption: 'Illustrationsbild: Andrew Neel / Unsplash.',
    tags: ['Aktiebolag', 'Starta företag', 'Bolagsverket'], seoDescription: 'Steg för steg: aktiekapital, stiftelseurkund, registrering, F-skatt, moms och rutinerna du behöver före första fakturan.',
    isSecondaryHero: true,
    keyTakeaways: ['Ett privat aktiebolag behöver minst 25 000 kronor i aktiekapital.', 'Bolaget behöver registreras innan det kan uppträda som juridisk person.', 'F-skatt, moms och arbetsgivarregistrering är separata frågor att bedöma utifrån verksamheten.', 'Styrelsen ansvarar för att årsredovisningen lämnas in i tid.'],
    sources: [
      { label: 'Verksamt: starta och registrera aktiebolag', url: 'https://verksamt.se/starta-foretag/valj-foretagsform/aktiebolag' },
      { label: 'Bolagsverket: jämför företagsformer', url: 'https://bolagsverket.se/foretag/jamforforetagsformer.1151.html' },
      { label: 'Bolagsverket: årsredovisning för aktiebolag', url: 'https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.html' },
    ],
  },
  {
    id: 'guide-company-form', slug: 'enskild-firma-eller-aktiebolag-sa-valjer-du',
    title: 'Enskild firma eller aktiebolag? Så jämför du innan du väljer',
    ingress: 'Företagsformen påverkar ansvar, administration och hur resultatet beskattas. Börja med risk och arbetssätt – jämför sedan skatteregler utifrån din egen situation.',
    body: `Enskild näringsverksamhet och aktiebolag är två vanliga sätt att driva företag i Sverige. De skiljer sig i juridiskt ansvar, formella krav och hur företagets resultat hanteras. Det finns ingen omsättningsgräns som automatiskt gör den ena formen rätt för alla.

## Ansvar och separation

I enskild näringsverksamhet är du och verksamheten inte separata juridiska personer. Du ansvarar personligen för avtal och skulder som hör till näringsverksamheten. Ett aktiebolag är däremot en egen juridisk person, och aktieägarnas ansvar är normalt begränsat till satsat kapital.

Begränsningen är inte ett frikort från ansvar. Styrelseledamöter kan få personligt ansvar i vissa situationer, till exempel om reglerna om kontrollbalansräkning inte följs. Personliga borgensåtaganden innebär också att du själv kan bli betalningsskyldig enligt borgensavtalet.

## Administration och kapital

Enskild näringsverksamhet har enklare formalia, men du behöver ändå sköta bokföring och deklaration. Ett aktiebolag kräver minst 25 000 kronor i aktiekapital, registrering hos Bolagsverket och en årsredovisning varje år. Bolaget ska också hålla företagets ekonomi åtskild från ägarens privata ekonomi.

Den löpande administrationen beror även på antal anställda, kunder, lager, momsregler och om du anlitar redovisningshjälp. Jämför därför en konkret uppskattning av kostnader och tid – inte bara registreringsavgiften.

## Skatten beror på helheten

I enskild näringsverksamhet beskattas överskottet hos näringsidkaren och egenavgifter kan tillkomma. I aktiebolag beskattas bolagets vinst i bolaget, medan lön och eventuell utdelning beskattas hos ägaren enligt regler som beror på omständigheterna.

Det går därför inte att säga att aktiebolag alltid lönar sig över en enda viss vinstnivå. Lön från annan anställning, socialförsäkring, pensionssparande, behov av att återinvestera och reglerna för fåmansföretag kan påverka utfallet. Gör en jämförelse med aktuella uppgifter från Skatteverket eller ta hjälp av en redovisningskonsult.

## En enkel beslutsordning

1. Bedöm den ekonomiska risken i avtal, investeringar och kundåtaganden.
2. Fundera på om du ska driva verksamheten ensam eller med delägare.
3. Räkna på kostnaden för administration, kapitalbehov och rådgivning.
4. Jämför skatt, pension och socialförsäkring för just dina förutsättningar.
5. Se över företagsformen på nytt när verksamheten ändras.

Det är möjligt att byta företagsform, men ombildning kan få skattemässiga och juridiska följder. Ta reda på hur tillgångar, avtal och moms ska hanteras innan du flyttar verksamheten.`,
    category: 'foretagande', articleType: 'guide', author: editor,
    publishedAt: '2026-12-03T06:00:00+01:00', readingTimeMinutes: 5,
    coverImage: '/images/office-collaboration.jpg', coverCaption: captions.collaboration,
    tags: ['Enskild firma', 'Aktiebolag', 'Företagsform'], seoDescription: 'Jämför enskild näringsverksamhet och aktiebolag utifrån ansvar, kapital, administration och beskattning.',
    showBokixTip: true,
    keyTakeaways: ['En enskild näringsidkare ansvarar personligen för verksamhetens skulder.', 'Ett aktiebolag är en separat juridisk person men styrelseansvar och personlig borgen kan fortfarande spela roll.', 'Skatten går inte att jämföra med en enda generell brytpunkt.'],
    sources: [
      { label: 'Verksamt: välj företagsform', url: 'https://verksamt.se/starta-foretag/valj-foretagsform' },
      { label: 'Bolagsverket: jämför företagsformer', url: 'https://bolagsverket.se/foretag/jamforforetagsformer.1151.html' },
      { label: 'Verksamt: starta aktiebolag', url: 'https://verksamt.se/starta-foretag/valj-foretagsform/aktiebolag' },
    ],
  },
  {
    id: 'guide-digital-bookkeeping', slug: 'digital-bokforing-kvitton-och-arkivering-regler',
    title: 'Digital bokföring: så sparar du kvitton och underlag enligt reglerna',
    ingress: 'Papperskvitton kan i många fall förstöras efter säker digitalisering. Men bokföringsmaterialet ska fortfarande vara läsbart, ordnat och bevaras under rätt tid.',
    body: `Ett kvitto är mer än ett bevis på att pengar har dragits från kontot. Tillsammans med fakturor, avtal och andra verifikationer visar det vad företagets affärshändelse gäller. Underlagen behöver därför gå att koppla till bokföringen även långt efter inköpet.

## Vad ska sparas?

Spara räkenskapsinformation som behövs för att förstå och följa företagets bokföring. Det omfattar bland annat verifikationer, fakturor, bokföringsposter och underlag till bokslut. Skatteverket anger att bokföringen ska bevaras i sju år efter det kalenderår då räkenskapsåret avslutades.

Från den 1 juli 2024 får papperskvitton och pappersfakturor förstöras efter att de har överförts till ett elektroniskt format, under förutsättning att överföringen är säker och informationen inte riskerar att förändras eller försvinna. En snabb mobilbild utan kontroll av läsbarhet är inte en tillräcklig rutin.

## En hållbar rutin för digitala underlag

1. Fotografera eller skanna hela dokumentet så att datum, belopp, säljare och moms framgår.
2. Koppla underlaget till rätt affärshändelse och bokföringspost.
3. Kontrollera att filen går att öppna och läsa innan pappersoriginalet förstörs.
4. Begränsa åtkomst och säkerhetskopiera materialet.
5. Spara informationen så att den går att hitta under hela arkiveringstiden.

Det är klokt att behålla en tydlig struktur även när ett bokföringsprogram hanterar lagringen. Använd konsekventa namn, separera företagets material från privata dokument och kontrollera vad som händer med export och säkerhetskopior om du byter leverantör.

## Vanliga missar

Ett kontoutdrag visar normalt att en betalning har skett, men inte tillräckligt tydligt vad som köpts eller hur beloppet ska bedömas. Ett kvitto kan också sakna viktig information eller vara så blekt att det inte går att läsa. Be säljaren om en kopia när underlaget inte håller.

Ansvar för bokföringen ligger kvar hos företaget även om en redovisningskonsult eller ett digitalt system hjälper till. Gör därför en månadsvis kontroll av att transaktioner har underlag och att materialet går att återfinna.

### Praktiskt tips

Välj en fast veckodag för att gå igenom nya inköp och saknade underlag. En kort återkommande avstämning minskar risken att du måste rekonstruera en affärshändelse långt senare.`,
    category: 'foretagande', articleType: 'guide', author: editor,
    publishedAt: '2026-12-02T06:00:00+01:00', readingTimeMinutes: 4,
    coverImage: '/images/paperwork-stack.jpg', coverCaption: captions.paperwork,
    tags: ['Bokföring', 'Kvitton', 'Arkivering'], seoDescription: 'Regler för digitala kvitton, bokföringsunderlag och arkiveringstid – med en praktisk checklista för småföretag.',
    showBokixTip: true,
    keyTakeaways: ['Räkenskapsinformation ska bevaras i sju år efter det kalenderår räkenskapsåret avslutades.', 'Pappersoriginal kan förstöras efter säker digital överföring enligt reglerna som gäller sedan juli 2024.', 'Det är företaget som fortfarande ansvarar för att bokföringen är korrekt och underlagen går att läsa.'],
    sources: [
      { label: 'Skatteverket: bokföring – vad kräver lagen?', url: 'https://www.skatteverket.se/foretagochorganisationer/foretagare/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html' },
      { label: 'Skatteverket: bokföring för dig som startar företag', url: 'https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html' },
    ],
  },
  {
    id: 'guide-invoice-checklist', slug: 'faktura-checklista-uppgifter-som-maste-finnas',
    title: 'Fakturans innehåll: checklista för dig som säljer till företag',
    ingress: 'Datum och löpnummer räcker inte alltid. En fullständig faktura behöver bland annat identifiera säljare, köpare, vad som sålts och hur momsen har beräknats.',
    body: `En tydlig faktura gör det lättare för kunden att betala och för båda företagen att bokföra affären. När momsreglerna kräver en fullständig faktura måste den innehålla vissa uppgifter. Det finns undantag och särskilda hänvisningar, så kontrollera reglerna när affären avviker från vanlig inrikes försäljning.

## Checklista för fullständig faktura

Skatteverkets vägledning anger bland annat att fakturan ska innehålla:

- datum då fakturan utfärdades och ett unikt löpnummer
- säljarens namn, adress och momsregistreringsnummer
- köparens namn och adress
- vad som har sålts, mängd eller omfattning samt pris
- beskattningsunderlag för varje momssats, tillämpad skattesats och momsbelopp
- datum för leverans eller betalning i förskott när det skiljer sig från fakturadatumet

Vid omvänd betalningsskyldighet kan ytterligare uppgifter behövas, bland annat köparens momsregistreringsnummer och en hänvisning till omvänd betalningsskyldighet. Det kan också finnas särskilda krav för exempelvis export, EU-handel och vissa branscher.

## Skilj på betalningsvillkor och lagkrav

Betalningsfrist, förfallodatum och kontaktuppgifter är viktiga för en fungerande affär, men de ska inte blandas ihop med momsreglernas obligatoriska innehåll. Ange villkoren tydligt så att kunden vet när betalning ska ske och hur en fråga om fakturan hanteras.

Innan du skickar fakturan: stäm av att kundens juridiska namn och adress är rätt, att fakturanumret är unikt och att momssatsen passar försäljningen. Om fakturan krediteras eller korrigeras ska det finnas en spårbar koppling mellan originalet och rättelsen.

## När kunden är i ett annat land

Försäljning till företag i andra EU-länder omfattas ofta av omvänd betalningsskyldighet, men inte i alla situationer. Kontrollera köparens VAT-nummer i EU:s VIES-tjänst och spara dokumentation av kontrollen. Försäljning till privatpersoner har andra regler.

### En bra arbetsrutin

Använd en fakturamall som har fält för samtliga relevanta uppgifter och lås löpnummer så att du inte råkar skapa dubbletter. Låt någon annan kontrollera en första faktura när du börjar sälja i ett nytt land eller med en ny momshantering.`,
    category: 'foretagande', articleType: 'guide', author: editor,
    publishedAt: '2026-12-01T06:00:00+01:00', readingTimeMinutes: 4,
    coverImage: '/images/finance-calculator.jpg', coverCaption: captions.calculator,
    tags: ['Fakturering', 'Moms', 'Småföretag'], seoDescription: 'Fakturamallens viktigaste uppgifter enligt Skatteverkets regler. Checklista för fakturor till företagskunder och EU-kunder.',
    showBokixTip: true,
    keyTakeaways: ['En fullständig faktura ska ha ett unikt löpnummer, parternas uppgifter och säljarens momsnummer.', 'Beskrivning, pris och moms behöver framgå per momssats.', 'EU-försäljning kan kräva särskilda uppgifter och kontroll av kundens VAT-nummer.'],
    sources: [
      { label: 'Skatteverket: momslagens regler om fakturering', url: 'https://www.skatteverket.se/foretagochorganisationer/moms/saljavarorochtjanster/fakturering.4.58d555751259e4d66168000403.html' },
      { label: 'Skatteverket: försäljning till andra EU-länder', url: 'https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/forsaljningtillandraeulander' },
    ],
  },
  {
    id: 'guide-eu-vat', slug: 'salja-till-eu-foretag-och-privatpersoner-moms',
    title: 'Sälja till kunder i EU: så skiljer sig momsreglerna mellan företag och privatpersoner',
    ingress: 'En EU-kund är inte automatiskt en momsfri affär. Kundtyp, tjänst eller vara, transport och registreringsnummer avgör vilken redovisning som kan bli aktuell.',
    body: `När ett svenskt företag säljer till en kund i ett annat EU-land behöver det först veta om kunden är ett företag eller en privatperson. Reglerna skiljer sig också mellan varor och tjänster. Därför är det riskabelt att använda samma momsupplägg för alla utlandsorder.

## Försäljning till ett företag

Vid försäljning av varor eller vissa tjänster till ett momsregistrerat företag i ett annat EU-land tar säljaren ofta inte ut svensk moms. Köparen redovisar då momsen i sitt land. Säljaren behöver kontrollera kundens VAT-nummer i VIES vid försäljningstillfället och lämna uppgifter i periodisk sammanställning när det krävs.

Ordet ”ofta” är viktigt: undantag finns. Exempelvis kan fastighetsanknutna tjänster, vissa persontransporter och försäljning där varan inte transporteras mellan länder få annan behandling. Kontrollera alltid den aktuella typen av affär.

## Försäljning till en privatperson

Vid distansförsäljning av varor till privatpersoner i andra EU-länder kan försäljningen behöva beskattas i kundens land. EU:s gemensamma tröskelvärde och reglerna om One Stop Shop påverkar hur momsen kan redovisas. Skatteverkets information beskriver när företaget kan använda OSS för att redovisa moms i ett land i stället för att hantera flera separata registreringar.

Digitala tjänster till privatpersoner och varor som skickas från lager i ett annat land kan omfattas av ytterligare regler. Lagerland och leveransväg spelar roll, inte bara var företaget är registrerat.

## Dokumentera beslutet

Spara underlag som visar vem kunden är, vilket VAT-nummer som kontrollerades, vad som såldes, varifrån varan skickades och vilken momshantering som användes. Om affärsmodellen ändras – till exempel om du börjar lagra varor utomlands – gör en ny bedömning innan försäljningen fortsätter.

### Innan du öppnar en ny marknad

1. Dela upp kunderna mellan företag och privatpersoner.
2. Kontrollera om du säljer varor, tjänster eller digitala tjänster.
3. Kartlägg lager och transport mellan länder.
4. Kontrollera VAT-nummer och vilka rapporter som ska lämnas.
5. Läs Skatteverkets aktuella vägledning eller ta rådgivning för upplägget.

Den här översikten ersätter inte en bedömning av den enskilda transaktionen. Momsreglerna beror på detaljer som avtal, kundstatus och hur leveransen går till.`,
    category: 'ekonomi-politik', articleType: 'guide', author: editor,
    publishedAt: '2026-11-30T06:00:00+01:00', readingTimeMinutes: 5,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: captions.delivery,
    tags: ['EU-moms', 'E-handel', 'Export'], seoDescription: 'Guide till moms vid försäljning inom EU: företag, privatpersoner, VAT-nummer, periodisk sammanställning och OSS.',
    keyTakeaways: ['B2B-försäljning och försäljning till privatpersoner följer olika regler.', 'Kontrollera kundens VAT-nummer i VIES när det krävs.', 'Varornas lager- och transportland kan ändra hur momsen ska hanteras.'],
    sources: [
      { label: 'Skatteverket: försäljning till andra EU-länder', url: 'https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/forsaljningtillandraeulander' },
      { label: 'Skatteverket: redovisa distansförsäljning i OSS', url: 'https://www.skatteverket.se/foretag/moms/deklareramoms/ossredovisningavmomsenligtdesarskildaordningarna.4.5b35a6251761e691420b58e.html' },
    ],
  },
  {
    id: 'guide-cash-flow', slug: 'kassaflode-prognos-sa-foljer-du-foretagets-likviditet',
    title: 'Kassaflöde i småföretag: bygg en enkel prognos och upptäck glapp i tid',
    ingress: 'Ett företag kan visa vinst och ändå få ont om pengar när fakturor betalas sent eller stora utgifter kommer samtidigt. En rullande likviditetsprognos gör tidsglappet synligt.',
    body: `Kassaflödet visar när pengar faktiskt kommer in och går ut. Det skiljer sig från resultatet, som också påverkas av intäkter och kostnader som bokförs vid en annan tidpunkt än betalningen. En enkel prognos hjälper företaget att se om det finns tillräckligt med likvida medel för kommande veckor.

## Börja med en rullande period

Gör en veckovis prognos för de närmaste 8–13 veckorna. Skriv in ingående banksaldo, förväntade kundinbetalningar, leverantörsbetalningar, löner, skatter, moms, hyra, lån och större inköp. Dela upp säkra betalningar och uppskattningar så att du ser hur osäker prognosen är.

Utgå från fakturornas verkliga förfallodatum och företagets betalningshistorik. Om kunder regelbundet betalar senare än villkoren bör prognosen visa det. Räkna inte in en order som likvida medel förrän betalningen rimligen väntas komma.

## Lägg in skatt och moms som egna rader

Skatt och moms kan skapa stora utbetalningar som inte bör blandas ihop med den dagliga driften. Lägg in datum från företagets beslut och deklarationskalender. Om beloppet är osäkert, gör ett försiktigt intervall och följ upp när underlaget blir tydligare.

## Testa vad som händer om planen spricker

Gör minst två versioner: en basprognos och ett scenario där en större kund betalar sent eller försäljningen blir lägre. Jämför när saldot närmar sig den nivå som företaget behöver för löner och kritiska leverantörer. Prognosen kan inte förutse allt, men den kan ge tid att prata med bank, kunder eller leverantörer innan situationen blir akut.

## Åtgärder när det uppstår ett glapp

- Skicka fakturor snabbt och kontrollera att de når rätt mottagare.
- Följ upp förfallna fakturor sakligt och enligt avtal.
- Diskutera betalningsplan tidigt om du själv riskerar att betala sent.
- Skjut upp inköp som inte är nödvändiga och räkna på alternativ finansiering.
- Dokumentera beslut så att prognosen visar vad som ändrats.

En prognos bör uppdateras varje vecka och jämföras med utfallet. När skillnaden återkommer på samma ställe finns ofta en rutin att förbättra: lagerköp, fakturering, betalningsvillkor eller bemanning.

### Kom ihåg

Likviditetsplanering är ett styrverktyg, inte en garanti för att finansiering finns. Om företaget inte kan betala sina skulder när de förfaller bör du agera direkt och söka kvalificerad ekonomisk eller juridisk rådgivning.`,
    category: 'ekonomi-politik', articleType: 'guide', author: editor,
    publishedAt: '2026-11-28T06:00:00+01:00', readingTimeMinutes: 4,
    coverImage: '/images/money-documents.jpg', coverCaption: captions.money,
    tags: ['Kassaflöde', 'Likviditet', 'Ekonomi'], seoDescription: 'Så gör du en rullande likviditetsprognos för småföretaget och planerar fakturor, skatt, moms och utgifter.',
    keyTakeaways: ['Resultat och kassaflöde är inte samma sak.', 'En veckovis prognos över 8–13 veckor synliggör betalningsglapp.', 'Jämför prognosen med utfallet och uppdatera antagandena varje vecka.'],
    sources: [
      { label: 'Verksamt: starta och driva företag', url: 'https://verksamt.se/' },
      { label: 'Skatteverket: datum för företagets deklarationer', url: 'https://www.skatteverket.se/foretag/skattekontobetalaochfatillbaka/skattedeklaration/skattekalender.4.18e1b10334ebe8bc80005197.html' },
    ],
  },
  {
    id: 'partner-bokix-bookkeeping', slug: 'bokix-partnerartikel-bokforingsrutin-for-smaforetag',
    title: 'En enklare bokföringsrutin börjar med ordning på underlagen',
    ingress: 'Kvitton, fakturor och betalningar blir lättare att stämma av när de hanteras nära affärshändelsen. I samarbete med Bokix går vi igenom ett enkelt arbetsflöde för mindre företag.',
    body: `Bokföringen blir sällan enklare av att vänta. När kvitton hamnar i olika inkorgar och kundfakturor saknar tydlig uppföljning tar avstämningen längre tid. En fast rutin gör det lättare att se vad som är gjort och vad som fortfarande saknas.

## Börja där affären sker

Spara kvitto eller faktura när inköpet görs. Kontrollera att underlaget är läsbart och att det framgår vad köpet avser. Om du betalar med ett företagskort, se till att varje transaktion går att koppla till rätt dokument.

## Håll faktureringen samlad

Använd en bestämd rutin för att skapa och skicka kundfakturor. Kontrollera kunduppgifter, fakturadatum, löpnummer och betalningsvillkor innan utskick. Följ upp obetalda fakturor regelbundet så att en missad betalning inte upptäcks först när nästa månads bokföring görs.

## Stäm av i korta pass

Avsätt en återkommande tid varje vecka för att gå igenom nya underlag och matcha dem mot bankhändelser. Avsluta månaden med att kontrollera att fakturor, kvitton och momsunderlag är på plats. Om något saknas, be om en kopia medan affären fortfarande är färsk i minnet.

Bokix är en kommersiell aktör inom bokföring och fakturering för företag. Den här partnerartikeln är betald marknadsföring och har tagits fram i samarbete med Bokix. Bolagsrummets redaktionella material hålls åtskilt från partnerinnehåll.

### Testa rutinen i liten skala

Välj en veckodag, gå igenom ett konto och skriv ner vilka dokument som saknas. När rutinen fungerar kan du anpassa den efter antalet fakturor, betalningsmetoder och personer som gör inköp.`,
    category: 'foretagande', articleType: 'native', author: { name: 'Bokix Partnerstudio', role: 'Annonsör', initials: 'BX', bio: 'Kommersiellt innehåll framtaget tillsammans med Bokix och granskat för tydlig annonsmärkning.' },
    publishedAt: '2026-11-27T06:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/money-documents.jpg', coverCaption: captions.money,
    tags: ['Annons', 'Bokix', 'Bokföring'], seoDescription: 'Annons i samarbete med Bokix: en praktisk rutin för kvitton, fakturor och löpande avstämning i småföretag.',
    isSponsored: true, showBokixTip: false,
    sources: [
      { label: 'Bokix', url: 'https://bokix.se/' },
      { label: 'Skatteverket: bokföring – vad kräver lagen?', url: 'https://www.skatteverket.se/foretagochorganisationer/foretagare/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html' },
    ],
  },
  ...BOKIX_PARTNER_ARTICLES,
  ...ADDITIONAL_ARTICLES,
  ...RECENT_BUSINESS_NEWS,
];
