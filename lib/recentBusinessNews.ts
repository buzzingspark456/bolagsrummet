import type { Article } from './types';

const editor = {
  name: 'Bolagsrummets redaktion',
  role: 'Redaktionen',
  initials: 'BR',
  bio: 'Bolagsrummets redaktion bevakar företagande och näringsliv.',
};

const illustration = (photographer: string, context?: string) =>
  `Illustrationsbild: ${photographer} / Unsplash.${context ? ` ${context}` : ''}`;

export const RECENT_BUSINESS_NEWS: Article[] = [
  {
    id: 'news-saab-noctis-counter-drone-cooperation-2026',
    slug: 'saab-och-noctis-undersoker-samarbete-mot-dronare',
    title: 'Saab och ukrainska NOCTIS undersöker samarbete mot drönare',
    ingress: 'Bolagen har tecknat ett samarbetsavtal för att utvärdera teknik mot obemannade luftfarkoster. Någon order eller leveransplan har inte presenterats.',
    body: `Saab och det ukrainska försvarsteknikbolaget NOCTIS ska undersöka möjligheter till samarbete inom teknik mot obemannade luftfarkoster. Avtalet omfattar bland annat NOCTIS drönarinterceptor ZIRKA, enligt Saab.

## Ett utvärderingsarbete

Bolagen ska bedöma områden där de kan samarbeta och undersöka olika sätt att möta drönarhot. Saab pekar på sin erfarenhet av försvarssystem och integration, medan NOCTIS bidrar med kunskap från utveckling av interceptordrönare.

Beskedet gäller ett samarbete för att undersöka möjligheter. Saab har inte offentliggjort något ordervärde, något beslut om gemensam produktutveckling eller någon tidsplan för en eventuell leverans.

## Försvarsteknik i snabb utveckling

Intresset för system som kan upptäcka och hantera drönare har ökat i takt med att tekniken används i fler konflikter. Avtalet visar att Saab söker samarbete med specialiserade bolag, men utfallet av den gemensamma utvärderingen är ännu inte känt.

Uppgifterna om avtalet och parternas roller kommer från Saabs pressmeddelande den 8 december 2026.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-08T21:50:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/laboratory-engineer.jpg',
    coverCaption: 'Illustrationsbild: ThisisEngineering / Unsplash. Bilden visar inte Saab, NOCTIS eller deras teknik.',
    tags: ['Saab', 'NOCTIS', 'Försvarsteknik', 'Drönare'],
    seoDescription: 'Saab och ukrainska NOCTIS ska undersöka möjliga samarbeten kring teknik mot drönare. Inget ordervärde eller leveransdatum har angetts.',
    isWire: true,
    sources: [{ label: 'Saab: samarbete med NOCTIS inom teknik mot drönare', url: 'https://www.saab.com/newsroom/press-releases/2026/saab-and-noctis-collaborate-to-explore-counter-uas-opportunities' }],
  },
  {
    id: 'news-isp-aralyth-review-cleared-2026',
    slug: 'isp-stoppar-inte-stockholm-treasurys-aralyth-kop',
    title: 'ISP stoppar inte Stockholm Treasurys planerade Aralyth-köp',
    ingress: 'Myndighetsprövningen är avklarad, men affären kräver fortfarande ett slutligt avtal, due diligence och bolagsbeslut.',
    body: `Inspektionen för strategiska produkter, ISP, lämnar Stockholm Treasurys anmälan om ett planerat köp av resterande aktier i Aralyth utan åtgärd. Därmed är villkoret om myndighetsprövning uppfyllt, enligt ett besked från Stockholm Treasury den 7 december.

## Affären är inte slutförd

Stockholm Treasury äger sedan tidigare fem procent av Aralyth och avser att köpa resterande 95 procent. Enligt bolaget ska köpeskillingen erläggas genom nyemitterade aktier. Efter affären skulle dessa motsvara omkring 45 procent av aktierna och rösterna i Stockholm Treasury.

ISP:s beslut innebär att myndigheten inte vidtar någon åtgärd med anledning av investeringsanmälan. Det betyder inte att köpet är klart. Parterna behöver fortfarande ingå ett slutligt aktieöverlåtelseavtal, genomföra en due diligence och få erforderliga bolagsbeslut.

## Nästa steg återstår

Stockholm Treasury uppger att arbetet med ett slutligt avtal fortsätter. Bolaget har inte i beskedet presenterat något nytt tillträdesdatum.

Uppgifterna bygger på Stockholm Treasurys pressmeddelande. Det är bolagets beskrivning av den planerade affären; ett slutligt avtal har ännu inte offentliggjorts.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-08T21:50:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/laboratory-engineer.jpg',
    coverCaption: 'Illustrationsbild: ThisisEngineering / Unsplash. Bilden visar inte Aralyth eller bolagets teknik.',
    tags: ['Stockholm Treasury', 'Aralyth', 'ISP', 'Företagsaffärer'],
    seoDescription: 'ISP lämnar Stockholm Treasurys anmälan om ett planerat förvärv av resterande 95 procent av Aralyth utan åtgärd. Affären är ännu inte slutförd.',
    isWire: true,
    sources: [{ label: 'Stockholm Treasury: ISP lämnar anmälan om Aralyth-förvärvet utan åtgärd', url: 'https://news.cision.com/se/stockholm-treasury/r/isp-lamnar-anmalan-om-stockholm-treasurys-forvarv-av-aralyth-utan-atgard,c4433874' }],
  },
  {
    id: 'news-b3-skilled-new-ceo-2026',
    slug: 'b3-skilled-far-ny-vd-i-skane',
    title: 'B3 Skilled får ny vd i Skåne – tillträder i januari',
    ingress: 'Edin Turcinhodzic tar över konsultbolagets regionala dotterbolag den 1 januari 2027 efter en introduktion som inleddes i december.',
    body: `B3 Consulting Group har utsett Edin Turcinhodzic till vd för dotterbolaget B3 Skilled i Skåne. Han tillträder den 1 januari 2027 och har redan börjat på B3 för en introduktion, enligt bolagets besked den 7 december.

## Kommer från Knowit i Malmö

Turcinhodzic kommer närmast från en roll som konsultchef på Knowit i Malmö, där han enligt B3 har lett konsultverksamhet sedan 2020. Han har tidigare arbetat med bland annat försäljning, kundrelationer och konsultaffär.

Utnämningen gäller B3 Skilled i Skåne, inte koncernens vd-roll. B3:s vd och koncernchef Daniel Juhlin beskriver rekryteringen som ett steg i dotterbolagets fortsatta utveckling.

## Tillträde efter introduktion

Turcinhodzic började på B3 den 1 december och tar formellt över vd-uppdraget vid årsskiftet. Bolaget har inte i pressmeddelandet lämnat uppgifter om några förändringar i verksamhetens organisation eller mål.

Uppgifterna om rekryteringen och tidsplanen kommer från B3 Consulting Groups pressmeddelande.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-08T21:50:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/business-meeting.jpg',
    coverCaption: 'Illustrationsbild: Vitaly Gariev / Unsplash. Bilden visar inte B3 Skilled eller den nya vd:n.',
    tags: ['B3 Consulting Group', 'B3 Skilled', 'Skåne', 'Rekrytering'],
    seoDescription: 'B3 Consulting Group utser Edin Turcinhodzic till vd för dotterbolaget B3 Skilled i Skåne från den 1 januari 2027.',
    isWire: true,
    sources: [{ label: 'B3 Consulting Group: Edin Turcinhodzic blir ny vd för B3 Skilled', url: 'https://news.cision.com/se/b3-consulting-group-ab--publ-/r/edin-turcinhodzic-blir-ny-vd-for-b3-skilled,c4433867' }],
  },
  {
    id: 'news-record-starch-potato-harvest-2026',
    slug: 'rekordskord-av-starkelsepotatis-2026',
    title: 'Rekordskörd av stärkelsepotatis – 28 procent över fjolåret',
    ingress: 'Den preliminära skörden blev 580 500 ton. Den större odlade arealen förklarar uppgången, medan avkastningen per hektar var ungefär oförändrad.',
    body: `Sveriges skörd av stärkelsepotatis uppgick preliminärt till 580 500 ton under 2026. Det är den högsta nivån som har registrerats och 125 900 ton mer än den slutliga skörden 2025, enligt Jordbruksverkets statistik som tagits fram i samarbete med SCB.

## Större areal bakom ökningen

Den odlade arealen ökade till 13 980 hektar, 33 procent mer än året före. Hektarskörden var 41 530 kilo och låg enligt myndighetens jämförelse nära både 2025 års nivå och femårsgenomsnittet. Rekordet hänger alltså framför allt ihop med att mer mark odlades, inte med ett kraftigt högre utbyte per hektar.

Totalskörden låg 50 procent över genomsnittet för de fem föregående åren. Stärkelsepotatis odlas främst i Skåne, Blekinge och Kalmar län, enligt Jordbruksverket.

## Matpotatisen gick åt andra hållet

Statistiken visar samtidigt en preliminär matpotatisskörd på 493 300 ton, en minskning med 10 procent från 2025. Nivån ligger nära genomsnittet för de senaste fem åren. Utvecklingen skiljer sig därmed mellan potatis för stärkelse och matpotatis.

## Preliminära siffror

Skördeuppgifterna är preliminära och kan komma att justeras. Statistiken beskriver den samlade produktionen, men säger inte hur enskilda odlare påverkas ekonomiskt eller vilka priser och leveransvillkor som gäller i deras avtal. Sådana slutsatser kräver uppgifter utöver totalskörden.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-06T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/factory-line.jpg',
    coverCaption: 'Illustrationsbild: Remy Gieling / Unsplash. Bilden visar inte potatisodling eller stärkelseproduktion.',
    tags: ['Jordbruk', 'Potatis', 'Livsmedel', 'Jordbruksverket'],
    seoDescription: 'Sveriges preliminära skörd av stärkelsepotatis nådde rekordhöga 580 500 ton 2026. Den odlade arealen ökade med 33 procent.',
    isWire: true,
    sources: [
      { label: 'Jordbruksverket: Skörd av potatis 2026, preliminär statistik', url: 'https://jordbruksverket.se/om-jordbruksverket/jordbruksverkets-officiella-statistik/jordbruksverkets-statistikrapporter/statistik/2026-12-04-skord-av-potatis-2026.-preliminar-statistik' },
      { label: 'SCB: Skörden av stärkelsepotatis ökade till rekordnivå 2026', url: 'https://www.scb.se/hitta-statistik/statistik-efter-amne/jord-och-skogsbruk-fiske/jordbrukets-produktion/skord-av-potatis/pong/statistiknyhet/skord-av-potatis-2026.-preliminara-uppgifter' },
    ],
  },
  {
    id: 'news-volvo-cars-sales-november-2026',
    slug: 'volvo-cars-forsaljning-minskade-17-procent-under-hosten',
    title: 'Volvo Cars försäljning minskade 17 procent under hösten',
    ingress: 'Under september–november sålde bolaget 150 919 bilar globalt. Elbilar ökade samtidigt medan laddhybrider och mildhybrider föll.',
    body: `Volvo Cars redovisade en global försäljning på 150 919 bilar under september–november 2026. Det är 17 procent färre än under samma period året före, enligt bolagets månadsstatistik.

## Elbilar går mot strömmen

Försäljningen av helelektriska bilar ökade med 28 procent till 55 435 fordon. De stod för 37 procent av totalen. Laddhybrider minskade däremot med 36 procent och mildhybrider och bilar med förbränningsmotor med 28 procent.

Sammantaget minskade försäljningen av elektrifierade modeller med fem procent, till 84 587 bilar. Bolaget pekar på fortsatt press i Kina och svag efterfrågan i USA som faktorer bakom utvecklingen.

## En periodbild, inte helårsresultat

Siffrorna gäller tre månader och ska inte läsas som ett bokslut för helåret. De visar också olika utveckling inom drivlinorna: elbilar växte, samtidigt som den totala volymen och laddhybriderna backade.

Volvo Cars uppger att den globala försäljningen i perioden var lägre än året före. Uppgifterna kommer från bolagets försäljningsrapport.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Illustrationsbild från logistik; bilden visar inte Volvo Cars fordon.'),
    tags: ['Volvo Cars', 'Bilindustri', 'Elbilar', 'Försäljning'],
    seoDescription: 'Volvo Cars sålde 150 919 bilar globalt under september–november 2026, 17 procent färre än året före.',
    isWire: true,
    sources: [{ label: 'Volvo Cars: försäljningsrapport september–november 2026', url: 'https://news.cision.com/se/volvo-car-ab--publ-/r/volvo-cars-rapporterar-forsaljning-for-den-senaste-tremanadersperioden-fram-till-och-med-november-20%2Cc4431944' }],
  },
  {
    id: 'news-arets-nybyggare-entrepreneurs-2026',
    slug: 'tre-foretagare-uppmarksammas-i-arets-nybyggare-2026',
    title: 'Tre företagare uppmärksammas i Årets Nybyggare 2026',
    ingress: 'Pristagarna driver företag inom restaurang, sensorteknik och AI. Deras olika verksamheter visar flera vägar från entreprenörsidé till växande bolag.',
    body: `Michael Zhan, Liza Tchapanova Albrektson och Patrik Liu Tran har fått årets utmärkelser från Stiftelsen Internationella Företagare i Sverige, IFS. Priserna delades ut på Kungliga slottet den 1 december.

## Tre inriktningar

Michael Zhan, grundare av restaurangkedjan Pong, utsågs till Årets pionjär. Liza Tchapanova Albrektson, grundare av TrackPaw Scientific, fick priset Årets nystart för företagets sensorteknik för försöksdjur.

Patrik Liu Tran, grundare av AI-bolaget Validio, blev Årets unga pionjär. Validio utvecklar lösningar för företags datahantering och processer.

## Företagande bakom utmärkelserna

SEB uppger att 213 entreprenörer gick vidare till en fördjupad bedömning i årets urval. Deras företag omsätter tillsammans 19,4 miljarder kronor och sysselsätter omkring 4 500 personer, enligt banken som är prisets huvudsponsor.

Priset delas ut av IFS och uppmärksammar företagare med utländsk bakgrund. Uppgifterna om vinnarna och bolagen har kontrollerats mot Kungahusets redovisning av ceremonin och SEB:s presentation av pristagarna.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Illustrationsbild från arbetsmiljö; bilden visar inte pristagarna.'),
    tags: ['Årets Nybyggare', 'Entreprenörer', 'TrackPaw Scientific', 'Validio', 'Pong'],
    seoDescription: 'Michael Zhan, Liza Tchapanova Albrektson och Patrik Liu Tran prisades i Årets Nybyggare 2026.',
    isWire: true,
    sources: [
      { label: 'Kungahuset: pristagarna i Årets Nybyggare 2026', url: 'https://www.kungahuset.se/arkiv/nyheter/2026-12-02-kungen-delade-ut-utmarkelsen--arets-nybyggare' },
      { label: 'SEB: företagarna bakom utmärkelserna', url: 'https://sebgroup.com/sv/press/nyheter/2026/arets-nybyggare-2026-hyllar-entreprenorskap-och-drivkraft' },
    ],
  },
  {
    id: 'news-vattenfall-swedish-district-heating-sale-2026',
    slug: 'vattenfall-saljer-svensk-fjarrvarme-till-cvc-dif',
    title: 'Vattenfall säljer svensk fjärrvärmeverksamhet till CVC DIF',
    ingress: 'Verksamheten har omkring 435 medarbetare och levererar värme till motsvarande 200 000 hushåll. Affären väntar på myndighetsgodkännanden.',
    body: `Vattenfall har tecknat avtal om att sälja dotterbolaget Vattenfall Värme till CVC DIF. Verksamheten levererar fjärrvärme och fjärrkyla på nio orter i Sverige och har omkring 435 medarbetare.

## Tillträde planeras 2027

Vattenfall uppger att fjärrvärmeverksamheten levererar en värmevolym motsvarande förbrukningen hos omkring 200 000 hushåll. Slutförandet är villkorat av sedvanliga myndighetsgodkännanden och planeras till våren 2027.

Bolagen har inte offentliggjort köpeskillingen i beskedet. Före tillträdet fortsätter verksamheten att ingå i Vattenfall.

## Vattenfall pekar ut investeringsprioriteringar

Vattenfall säger att avyttringen gör det möjligt att koncentrera investeringar till områden där koncernen ser störst potential, bland annat fossilfri elproduktion, elnät och lagring. CVC DIF beskriver fjärrvärmen som en långsiktig investering.

För kunder och medarbetare blir villkoren vid övergången och den nya ägarens investeringar centrala. Affären är ännu inte slutförd och påverkan på verksamheten återstår att följa.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-30T15:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/wind-turbine-blue.jpg', coverCaption: illustration('Jesse Barker', 'Illustrationsbild från energisektorn; den visar inte fjärrvärmeverksamheten.'),
    tags: ['Vattenfall', 'Fjärrvärme', 'CVC DIF', 'Energi'],
    seoDescription: 'Vattenfall har avtalat om att sälja sin svenska fjärrvärmeverksamhet till CVC DIF, med planerat tillträde våren 2027.',
    isWire: true,
    sources: [{ label: 'Vattenfall: avtal om försäljning av svensk fjärrvärme', url: 'https://news.cision.com/se/vattenfall/r/vattenfall-saljer-sin-svenska-fjarrvarmeverksamhet-till-cvc-dif%2Cc4430974' }],
  },
  {
    id: 'news-monterro-b1-ai-startup-fund-2026',
    slug: 'monterro-ska-bygga-ai-bolag-med-ny-fond-pa-17-miljarder',
    title: 'Monterro lanserar fond på 1,7 miljarder för nya AI-bolag',
    ingress: 'Fonden ska para ihop branscherfarna entreprenörer med kapital och tekniskt stöd. Monterro vill bygga mjukvaruföretag från grunden.',
    body: `Mjukvaruinvesteraren Monterro har lanserat fonden B1 på 1,7 miljarder kronor. Planen är att tillsammans med entreprenörer och branschexperter skapa nya mjukvarubolag där AI ingår från start.

## Kapital kombineras med praktiskt stöd

Monterro uppger att entreprenörerna ska få tillgång till AI-kompetens, infrastruktur, kontor och stöd inom bland annat produktutveckling, försäljning och internationell expansion. De som bygger bolagen ska också få en betydande ägarandel.

Enligt bolaget blev fonden övertecknad och stängdes på knappt tre månader. Uppgifterna om kapitalet och intresset kommer från Monterro; bolaget har ännu inte presenterat resultat från portföljbolag byggda inom B1.

## En modell för att starta företag

Upplägget liknar en företagsbyggare: i stället för att enbart investera i redan etablerade startupbolag ska fonden skapa bolag kring konkreta problem i avgränsade branscher.

Det återstår att se vilka företag som startas, vilka kunder de hittar och hur mycket av fondkapitalet som går till varje satsning. Monterro säger att AI-infrastrukturen ska hålla data inom Europa.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-26T10:18:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Illustrationsbild från kontorsmiljö; bilden visar inte Monterro eller fondens bolag.'),
    tags: ['Monterro', 'AI', 'Startups', 'Riskkapital'],
    seoDescription: 'Monterro har lanserat fonden B1 på 1,7 miljarder kronor för att bygga nya AI-baserade mjukvarubolag.',
    isWire: true,
    sources: [{ label: 'Monterro: fond för att bygga AI-bolag', url: 'https://news.cision.com/se/monterro/r/monterro-tar-in-1-7-miljarder-for-att-bygga-nya-ai-bolag%2Cc4429672' }],
  },
  {
    id: 'news-trelleborg-cascade-gasket-close-2026',
    slug: 'trelleborg-slutfor-kop-av-amerikansk-flygkomponenttillverkare',
    title: 'Trelleborg slutför köp av amerikansk tillverkare av flygkomponenter',
    ingress: 'Cascade Gasket omsatte omkring 300 miljoner kronor 2025. Bolaget konsolideras från december och stärker Trelleborgs position inom flygindustrin.',
    body: `Trelleborg har slutfört förvärvet av amerikanska Cascade Gasket and Manufacturing, som tillverkar tätningar och komponenter för flygindustrin. Köpet offentliggjordes i september och bolaget konsolideras i koncernen från den 1 december.

## Försäljning främst i Nordamerika

Cascade Gasket omsatte omkring 300 miljoner kronor under 2025. Huvuddelen av försäljningen sker i Nordamerika, där Trelleborg sedan tidigare har två tillverkningsanläggningar i Seattleområdet.

Förvärvet stärker Trelleborgs närvaro i ett segment som koncernen pekar ut som prioriterat. Köpeskillingen framgår inte av de källor som ligger till grund för artikeln.

## Slutförd affär efter tidigare besked

Trelleborg tillkännagav köpet den 2 september och har nu gått vidare till konsolidering. Det gör att Cascade Gaskets verksamhet kan börja ingå i koncernens rapportering från december.

Affären är ett exempel på hur industrikoncerner kan växa genom köp av specialiserade leverantörer snarare än genom att bygga en ny produktionsverksamhet från grunden.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T10:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/industrial-machinery.jpg', coverCaption: illustration('xing bowen', 'Illustrationsbild från industrimiljö; den visar inte Cascade Gaskets produkter.'),
    tags: ['Trelleborg', 'Flygindustri', 'Industribolag', 'Förvärv'],
    seoDescription: 'Trelleborg har slutfört köpet av Cascade Gasket, en amerikansk tillverkare som omsatte cirka 300 miljoner kronor 2025.',
    isWire: true,
    sources: [{ label: 'Trelleborg: slutfört förvärv av Cascade Gasket', url: 'https://www.metal-supply.se/article/view/1259847/trelleborg_slutfor_storforvarv_inom_flygindustrin' }],
  },
  {
    id: 'news-sens-vattenfall-motala-battery-project-2026',
    slug: 'sens-tar-nasta-steg-for-batterilager-pa-30-mw-i-motala',
    title: 'SENS tar nästa steg för batterilager på 30 MW i Motala',
    ingress: 'Ett projekteringsavtal med Vattenfall gäller den första etappen på 15 MW. Det är ännu inte ett bindande nätanslutningsavtal.',
    body: `Projektutvecklaren SENS har tecknat ett förstudie- och projekteringsavtal med Vattenfall Eldistribution för den första etappen i ett planerat batterilager vid Motala Verkstad. Projektet är tänkt att omfatta totalt 30 megawatt.

## Första etappen planeras till 2028

Avtalet gäller en första del på 15 MW som enligt nuvarande plan ska anslutas till Vattenfalls lokalnät. SENS förväntar sig att kunna teckna ett bindande nätanslutningsavtal under andra kvartalet 2027 och anger tredje kvartalet 2028 som beräknad tid för nätanslutning.

Den andra etappen på ytterligare 15 MW planeras enligt bolaget för 2033. SENS uppger att projektet har bygglov, miljötillstånd och säkrat arrende.

## Ett projekt under utveckling

Förstudie och projektering innebär inte att anläggningen är färdig eller att nätanslutningen är slutligt avtalad. Projektet behöver fortfarande gå vidare genom planerade steg innan batterilagret kan tas i drift.

Batterilager kan bidra med flexibilitet i elnätet, men projektets ekonomi beror på bland annat investering, anslutning och framtida intäktsmöjligheter.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T08:55:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/wind-turbine-blue.jpg', coverCaption: illustration('Jesse Barker', 'Illustrationsbild från energisektorn; den visar inte batteriprojektet i Motala.'),
    tags: ['SENS', 'Vattenfall', 'Batterilager', 'Motala'],
    seoDescription: 'SENS och Vattenfall har tecknat avtal om projektering för den första etappen i ett planerat batterilager i Motala.',
    isWire: true,
    sources: [{ label: 'SENS: avtal med Vattenfall om batteriprojekt i Motala', url: 'https://www.sens.se/17/28/press/?newsid=2F1927E61EB8FA1F' }],
  },
  {
    id: 'news-new-companies-creditrapporten-dec-2026',
    slug: 'tre-nya-aktiebolag-i-december-med-olika-verksamhetsinriktningar',
    title: 'Tre nya aktiebolag visar bredden bland decemberstarter',
    ingress: 'Bland bolag registrerade den 1 december finns verksamhetsbeskrivningar inom entreprenad, IT och digitala plattformar. Registrering säger inget om faktisk omsättning eller drift.',
    body: `Kreditrapportens lista över nystartade aktiebolag innehåller bland annat Hållsta Entreprenad AB, Ardev AB och Bokaplatsen Group AB, samtliga registrerade den 1 december 2026. De tre bolagen har olika registrerade inriktningar – bygg- och markarbeten, IT-konsulttjänster samt digitala plattformar och företagstjänster.

## Olika verksamhetsbeskrivningar

Hållsta Entreprenad har säte i Vallentuna och beskriver verksamhet inom bygg-, mark- och schaktarbeten. Ardev, med säte i Österåker, anger IT, systemutveckling och digital transformation.

Bokaplatsen Group, också med säte i Österåker, uppger att bolaget ska arbeta med digitala plattformar och bokningssystem samt konsult- och outsourcingtjänster inom bland annat ekonomi och IT.

## Registrering är en startpunkt

Kreditrapporten redovisar att dessa aktiebolag registrerades den 1 december och anger AB Syna som datakälla. Registeruppgifterna visar bolagens angivna verksamhetsinriktning, men inte att de redan har kunder, anställda eller intäkter.

Kreditrapportens decemberstatistik var preliminär när artikeln skrevs och uppdateras löpande. Vi följer upp nya bolag när det finns verifierbara besked om produkter, kunder eller faktisk verksamhet.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-05T11:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Illustrationsbild från arbetsmiljö; bilden visar inte de nämnda bolagen.'),
    tags: ['Nystartade företag', 'Hållsta Entreprenad', 'Ardev', 'Bokaplatsen Group'],
    seoDescription: 'Hållsta Entreprenad, Ardev och Bokaplatsen Group registrerades den 1 december med verksamhetsbeskrivningar inom bygg, IT och digitala tjänster.',
    isWire: true,
    sources: [
      { label: 'Kreditrapporten: lista över nystartade företag i Sverige', url: 'https://kreditrapporten.se/nystartade-foretag' },
      { label: 'Hållsta Entreprenad AB: registrerade uppgifter', url: 'https://kreditrapporten.se/kreditupplysning/5596169192/hallsta-entreprenad-ab' },
      { label: 'Ardev AB: registrerade uppgifter', url: 'https://kreditrapporten.se/kreditupplysning/5596170083/ardev-ab' },
      { label: 'Bokaplatsen Group AB: registrerade uppgifter', url: 'https://kreditrapporten.se/kreditupplysning/5596168517/bokaplatsen-group-ab' },
    ],
  },
  {
    id: 'news-borgo-capital-raise-2026',
    slug: 'borgo-tar-in-500-miljoner-till-bolanetillvaxt',
    title: 'Borgo tar in 500 miljoner kronor för att växa bolåneportföljen',
    ingress: 'Cirka 300 miljoner har betalats in. Resterande del väntar på myndighetsgodkännanden och planeras till första kvartalet 2027.',
    body: `Kreditmarknadsbolaget Borgo genomför en kapitalanskaffning på cirka 500 miljoner kronor från befintliga aktieägare. Av beloppet har omkring 300 miljoner kronor tilldelats och betalats; resterande cirka 200 miljoner väntar på nödvändiga myndighetsgodkännanden.

## Kapital till bolåneverksamheten

Borgo uppger att pengarna ska stödja fortsatt tillväxt i bolåneportföljen och utveckling av bolagets plattform. Företaget erbjuder bolån och sparkonton och distribuerar bolån genom flera bank- och rådgivningspartner.

Den första delen betalades den 30 november. Den återstående delen väntas enligt bolaget genomföras under första kvartalet 2027 när godkännandena är klara.

## Två olika tidpunkter

Rubrikens 500 miljoner beskriver hela beslutade kapitalanskaffningen. Det är alltså inte hela beloppet som hade betalats in när beskedet publicerades.

Kapitaltillskottet ska stärka Borgos förutsättningar att växa, men säger inte i sig hur snabbt bolåneportföljen eller lönsamheten utvecklas.`,
    category: 'ekonomi-politik', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T08:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/finance-calculator.jpg', coverCaption: illustration('Kelly Sikkema', 'Illustrationsbild; bilden visar inte Borgos finansiering.'),
    tags: ['Borgo', 'Bolån', 'Kapitalanskaffning', 'Finans'],
    seoDescription: 'Borgo genomför en kapitalanskaffning på cirka 500 miljoner kronor, varav omkring 300 miljoner redan har betalats.',
    isWire: true,
    sources: [{ label: 'Borgo: kapitalanskaffning om cirka 500 miljoner kronor', url: 'https://news.cision.com/se/borgo-ab/r/borgo-genomfor-kapitalanskaffning-om-cirka-500-miljoner-kronor%2Cc4432394' }],
  },
  {
    id: 'news-utec-eyetea-merger-2026',
    slug: 'utec-och-eyetea-samlar-it-och-tekniktjanster-i-vastsverige',
    title: 'Utec och EyeTea samlar IT- och tekniktjänster i Västsverige',
    ingress: 'Från den 1 december ingår bolagen i samma koncern. Tillsammans erbjuder de bland annat IT-support, molntjänster, AI, kassasystem och mötesteknik.',
    body: `Teknikföretagen Utec och EyeTea Sweden ingår från den 1 december i samma koncern. Utec arbetar bland annat med utskrift, kassasystem, digital skyltning och mötesteknik, medan EyeTea erbjuder IT-support, molntjänster, Microsoft 365 och säkerhetstjänster.

## Breddning med lokal närvaro

Utec har verksamhet i Uddevalla, Skövde och Göteborg. EyeTea har sin bas i Trestadsområdet. Bolagen uppger att kombinationen ska göra det möjligt att erbjuda fler av tjänsterna till varandras kunder.

Beskedet beskriver att bolagen ingår i samma koncern; pressmeddelandet ger inte uppgifter om en sammanslagning av varumärken, personal eller juridiska bolag. Någon köpeskilling har inte offentliggjorts.

## Konkurrens om företagens IT-budget

För små och medelstora företag kan en samlad leverantör förenkla support och inköp, men ett bredare erbjudande behöver också fungera i praktiken. Kundnyttan beror på hur tjänsterna integreras och hur lokalt stöd fortsätter att fungera.

Utec beskriver affären som del av en långsiktig tillväxtstrategi. Det är bolagets bedömning av möjligheterna framåt.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T08:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Illustrationsbild från kontorsmiljö; bilden visar inte Utec eller EyeTea.'),
    tags: ['Utec', 'EyeTea', 'IT-tjänster', 'Västsverige'],
    seoDescription: 'Utec och EyeTea Sweden ingår i samma koncern och breddar tillsammans sina IT- och teknikerbjudanden i Västsverige.',
    isWire: true,
    sources: [{ label: 'Utec: Utec och EyeTea i samma koncern', url: 'https://news.cision.com/se/utec-ab/r/utec-och-eyetea-gar-samman-i-samma-koncern---starker-erbjudandet-i-vastsverige%2Cc4431052' }],
  },
  {
    id: 'news-vattenfall-purkijaur-restoration-2026',
    slug: 'vattenfall-satsar-12-miljoner-pa-vattenmiljo-i-purkijaur',
    title: 'Vattenfall satsar 12 miljoner på vattenmiljön i Purkijaur',
    ingress: 'En grunddamm i Lule älv byggs om som del av en större restaurering. Projektet ska gynna fiskmiljöer och samtidigt bevara vattenkraftproduktionen.',
    body: `Vattenfall investerar 12 miljoner kronor i att bygga om grunddammen vid Purkijaur i Lule älv. Arbetet ingår i restaureringen av Pärlälven och ska förbättra förutsättningarna för fisk och andra arter i vattendraget.

## Förändrat utlopp och återställda stränder

I stället för ett jämnt flöde över dammens längd ska vattnet ledas genom ett mer samlat utlopp. Vattenfall planerar även att återställa delar av stränderna och äldre flottledsrensningar nedströms.

Bolaget uppger att arbetena ska ingå i åtgärder längs en cirka 50 kilometer lång sträcka som ska vara färdig till fiskesäsongen 2027. Satsningen ingår i Vattenfalls program för biologisk mångfald kopplat till vattenkraften.

## Tillstånd och verksamhetskrav

Projektet visar hur vattenkraftbolag hanterar miljöåtgärder runt befintlig infrastruktur. Planeringen behöver väga in naturmiljö, vattennivåer och driften av kraftproduktionen.

Vattenfall uppger att bolaget satsar 65 miljoner kronor under fem år inom sitt program för biologisk mångfald.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-26T11:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/wind-turbine-blue.jpg', coverCaption: illustration('Jesse Barker', 'Illustrationsbild från energisektorn; den visar inte Purkijaur.'),
    tags: ['Vattenfall', 'Vattenkraft', 'Biologisk mångfald', 'Norrbotten'],
    seoDescription: 'Vattenfall investerar 12 miljoner kronor i ombyggnad av grunddammen vid Purkijaur för att förbättra vattenmiljön.',
    isWire: true,
    sources: [{ label: 'Vattenfall: åtgärder för vattenmiljön i Purkijaur', url: 'https://news.cision.com/se/vattenfall/r/vattenfall-forbattrar-vattenmiljon-i-purkijaur-for-12-miljoner-kronor%2Cc4429661' }],
  },
  {
    id: 'news-tourn-agency-2027-orders-2026',
    slug: 'tourn-agency-uppger-signerade-ordrar-pa-7-miljoner-for-2027',
    title: 'Tourn Agency uppger signerade ordrar på 7 miljoner för 2027',
    ingress: 'Influencerbyrån säger sig redan ha godkända uppdrag för nästa år. Ordervärdet är bolagets egen uppgift och garanterar inte slutlig omsättning eller lönsamhet.',
    body: `Tourn International uppger att affärsområdet Tourn Agency har godkända ordrar värda cirka 7 miljoner kronor för verksamhetsåret 2027. Agency arbetar med influencer marketing, digital PR, sociala medier och innehållsproduktion.

## Tidig orderbok

Enligt bolaget kommunicerades en liknande nivå för 2026 först i mars det året. Tourn uppger också att antalet signerade profiler har mer än fördubblats jämfört med tidigare.

Ordervärde är inte samma sak som fakturerad omsättning. Utfallet beror bland annat på att kampanjer genomförs enligt plan, att kunderna fullföljer uppdragen och hur ersättning och kostnader fördelas.

## AI nämns som del av en skalbar modell

Tourn säger att AI-agenter används för att effektivisera delar av byråverksamheten. Bolaget menar att modellen kan hantera fler profiler utan att kostnaderna ökar i samma takt, men beskedet innehåller ingen fristående lönsamhetsprognos för 2027.

Uppgifterna om orderbok, profiler och effektivisering kommer från Tourns pressmeddelande.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T13:19:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/shop-tablet.jpg', coverCaption: illustration('Vitaly Gariev', 'Illustrationsbild från digital handel; den visar inte Tourns verksamhet.'),
    tags: ['Tourn', 'Influencer marketing', 'AI', 'Orderbok'],
    seoDescription: 'Tourn Agency uppger att affärsområdet har godkända ordrar värda cirka 7 miljoner kronor för 2027.',
    isWire: true,
    sources: [{ label: 'Tourn: ordervärde för Tourn Agency 2027', url: 'https://ir.tourn.com/pressreleases/tourn-agency-har-ordrar-for-7-msek-for-2027' }],
  },
  {
    id: 'news-lyko-outsourcing-production-2026',
    slug: 'lyko-stanger-egen-produktion-och-varslar-31-anstallda',
    title: 'Lyko avvecklar egen tillverkning – 31 anställda varslas',
    ingress: 'E-handlaren vill lägga produktionen av egna varumärken hos externa tillverkare. Beskedet berör anläggningen i Göteborg och laboratoriet i Stockholm.',
    body: `Lyko planerar att stänga sin produktionsanläggning i Göteborg och sitt laboratorium i Stockholm. I samband med förändringen har 31 personer varslats om uppsägning, rapporterar Svenska Dagbladet.

## Produktion läggs ut

Merparten av produkterna under Lykos egna varumärken tillverkas redan av externa samarbetspartner. Företaget säger att även de återstående delarna ska läggas ut för att öka flexibiliteten och kunna hantera större volymer.

Enligt vd Rickard Lyko kräver en långsiktigt robust utbyggnad större investeringar än bolaget bedömer lämpligt. Var produkterna ska tillverkas framöver var ännu inte klart när beskedet kom.

## Val mellan egen kapacitet och externa partner

För företag med egna varumärken kan extern tillverkning minska behovet av investeringar i lokaler och utrustning, men också öka beroendet av leverantörer. Den faktiska effekten på kostnader, leveranstider och produktkvalitet visar sig först när den nya modellen är på plats.

Lyko uppgav att omställningen innebär att verksamheten i Göteborg och laboratoriet i Stockholm stängs.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T10:34:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/factory-line.jpg', coverCaption: illustration('Remy Gieling', 'Illustrationsbild från produktion; den visar inte Lykos anläggning.'),
    tags: ['Lyko', 'E-handel', 'Tillverkning', 'Arbetsmarknad'],
    seoDescription: 'Lyko planerar att stänga produktion i Göteborg och ett laboratorium i Stockholm. 31 personer har varslats.',
    isWire: true,
    sources: [{ label: 'Svenska Dagbladet: Lyko varslar och stänger tillverkning', url: 'https://www.svd.se/a/Vxq4Al/lyko-varslar-stanger-tillverkning-i-goteborg' }],
  },
  {
    id: 'news-scaniatrucks-500-electric-2026',
    slug: 'scania-passerar-500-registrerade-ellastbilar-i-sverige',
    title: 'Scania passerar 500 registrerade ellastbilar i Sverige',
    ingress: 'Milstolpen kommer fem år efter de första leveranserna. Laddning, ruttplanering och ekonomi avgör fortfarande hur snabbt åkerier kan ställa om.',
    body: `Scania uppger att 500 batterielektriska lastbilar av märket nu har registrerats i Sverige. De första fordonen introducerades på den svenska marknaden 2021.

## Från distribution till tyngre transporter

När elektriska lastbilar först lanserades låg fokus främst på distribution och kortare körsträckor. Scania har sedan dess breddat programmet och lyfter bland annat fram försök och fordon för tyngre uppdrag.

Enligt företaget behöver elektrifieringen fungera tillsammans med transportföretagets rutter, lastvikter och laddmöjligheter. Scania erbjuder därför analyser, fordon, laddinfrastruktur, service och finansiering som delar av en lösning.

## Milstolpe säger inte allt om lönsamheten

Registreringstalet visar att fler fordon används, men säger inte hur många mil de kör eller hur kostnaden står sig mot dieselalternativet i olika uppdrag. Åkeriernas kalkyl påverkas av inköpspris, energikostnad, nyttjandegrad och tillgång till laddning.

Scania har inte redovisat hur stor andel av den svenska fordonsflottan som de 500 lastbilarna motsvarar.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T11:09:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Illustrationsbild från logistik; bilden visar inte en Scania-lastbil.'),
    tags: ['Scania', 'Ellastbilar', 'Transport', 'Elektrifiering'],
    seoDescription: 'Scania uppger att 500 batterielektriska lastbilar har registrerats i Sverige sedan de första leveranserna 2021.',
    isWire: true,
    sources: [{ label: 'Scania Sverige: 500 registrerade ellastbilar', url: 'https://news.cision.com/se/scania-sverige-ab/r/scania-passerar-500-registrerade-ellastbilar-i-sverige%2Cc4433031' }],
  },
  {
    id: 'news-eltel-dna-service-agreement-2026',
    slug: 'eltel-tecknar-femarsavtal-med-dna-i-finland',
    title: 'Eltel tecknar femårsavtal om telekomnät i Finland',
    ingress: 'Avtalet med operatören DNA uppskattas vara värt 65 miljoner euro och börjar gälla i februari 2027. Det är icke-exklusivt.',
    body: `Eltel och den finska teleoperatören DNA har tecknat ett nytt serviceavtal för byggnation, installation och underhåll av utvalda delar av telekomnäten i Finland. Avtalet gäller i fem år från den 1 februari 2027 och har ett uppskattat värde på cirka 65 miljoner euro.

## Uppdraget omfattar hela landet

Eltels arbete ska bland annat gälla fiber- och transmissionsnät samt kundanslutningar. Det nya avtalet utökar företagets geografiska ansvarsområde till att omfatta hela Finland.

Avtalet är icke-exklusivt och ingår i DNA:s rikstäckande partnernätverk. Det har också två möjliga optionsperioder på ett år vardera.

## Värdet är en uppskattning

Det angivna värdet är inte detsamma som en garanterad intäkt. Utfallet beror på vilka tjänster som beställs under avtalstiden och om optionerna utnyttjas.

Eltel har sitt huvudkontor i Sverige och levererar tjänster inom el- och kommunikationsnät i Norden, Tyskland och Litauen.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T08:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/stockholm-old-town.jpg', coverCaption: illustration('Keisha Østergaard', 'Illustrationsbild från stadsmiljö; bilden visar inte Eltels nätarbete.'),
    tags: ['Eltel', 'DNA', 'Telekom', 'Finland'],
    seoDescription: 'Eltel har tecknat ett femårigt icke-exklusivt serviceavtal med DNA värt uppskattningsvis 65 miljoner euro.',
    isWire: true,
    sources: [{ label: 'Eltel: rikstäckande serviceavtal med DNA', url: 'https://mfn.se/a/eltel/eltel-utokar-sitt-partnerskap-med-dna-genom-ett-nytt-rikstackande-serviceavtal' }],
  },
  {
    id: 'news-cynca-isodran-acquisition-2026',
    slug: 'cynca-koper-isodran-och-breddar-sortiment-inom-fuktskydd',
    title: 'Cynca köper Isodrän och breddar sortimentet inom fuktskydd',
    ingress: 'Jordbrobolaget omsatte 76 miljoner kronor 2025 och har tolv anställda. Affären är villkorad av sedvanliga tillträdesvillkor.',
    body: `Industrikoncernen Cynca har avtalat om att köpa samtliga aktier i Isodrän, som tillverkar skivor för dränering, isolering och fuktskydd. Produkten säljs via återförsäljare och används bland annat vid husgrunder och tak.

## Ett etablerat nischbolag

Isodrän grundades 1992, har huvudkontor i Jordbro och 12 anställda. Bolaget omsatte 76 miljoner kronor under räkenskapsåret 2025, enligt Cyncas pressmeddelande.

Cynca uppger att Isodrän ska ingå i segmentet Niche Products. Köpet finansieras med egna medel och befintlig kreditfacilitet, och tillträdet väntas efter att sedvanliga villkor uppfyllts.

## Försäljningskanalerna blir centrala

Cynca säger sig vilja utveckla produktutbudet och använda koncernens försäljningskanaler för att nå kunder inom både nybyggnation och renovering. Det är bolagets plan; någon separat prognos för Isodräns framtida försäljning har inte offentliggjorts.

För återförsäljare och byggföretag kan ägarbytet bli relevant om det påverkar sortiment, leveranskapacitet eller produktutveckling.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T17:39:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/warehouse-stock.jpg', coverCaption: illustration('Russ Murray', 'Illustrationsbild från lager; bilden visar inte Isodräns produkter eller lager.'),
    tags: ['Cynca', 'Isodrän', 'Byggmaterial', 'Förvärv'],
    seoDescription: 'Cynca har avtalat om att köpa Isodrän, som omsatte 76 miljoner kronor 2025 och tillverkar fuktskyddsskivor.',
    isWire: true,
    sources: [{ label: 'Cynca: avtal om förvärv av Isodrän', url: 'https://www.mfn.se/a/cynca-nordic/cynca-starker-sitt-erbjudande-inom-fuktskydd-genom-forvarv-av-isodran.iframe' }],
  },
  {
    id: 'news-lifco-ekl-acquisition-2026',
    slug: 'lifco-forvarvar-tyska-kylningsspecialisten-ekl',
    title: 'Lifco köper tysk specialist på kylning av elektronik',
    ingress: 'EKL omsatte cirka 13,5 miljoner euro 2025 och har 40 anställda. Enligt Lifco väntas förvärvet inte påverka koncernens resultat väsentligt i år.',
    body: `Lifco har tecknat avtal om att köpa samtliga aktier i tyska EKL AG, som utvecklar kundanpassade kyllösningar för elektronikkomponenter. Bolaget är baserat i Leutkirch och har 40 anställda.

## Tillför nischad tillverkning

EKL omsatte cirka 13,5 miljoner euro 2025. Lifco planerar att lägga verksamheten i affärsområdet Systems Solutions, inom divisionen Contract Manufacturing.

Enligt Lifco ska förvärvet inte få någon väsentlig effekt på koncernens resultat och finansiella ställning under 2026. Konsolidering beräknas ske under fjärde kvartalet.

## Decentraliserad förvärvsmodell

Lifco köper och utvecklar nischade verksamheter och låter dem verka inom koncernens affärsområden. EKL-förvärvet följer den modellen genom att tillföra en specialiserad produktleverantör till befintlig industriverksamhet.

Köpeskillingen har inte offentliggjorts. Uppgifterna om omsättning och förväntad resultateffekt kommer från Lifcos besked.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T15:05:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/industrial-machinery.jpg', coverCaption: illustration('xing bowen', 'Illustrationsbild från industrimiljö; den visar inte EKL:s produkter.'),
    tags: ['Lifco', 'EKL', 'Industribolag', 'Förvärv'],
    seoDescription: 'Lifco har avtalat om att köpa tyska EKL AG, som levererar kundanpassade kyllösningar för elektronik.',
    isWire: true,
    sources: [{ label: 'Lifco: förvärv av EKL i Tyskland', url: 'https://storage.mfn.se/4ddf5ed4-13cd-47fa-a4ee-86d89439d81e/lifco-forvarvar-ekl-i-tyskland.pdf' }],
  },
  {
    id: 'news-infobric-ditio-acquisition-2026',
    slug: 'infobric-forvarvar-norska-byggmjukvarubolaget-ditio',
    title: 'Infobric köper norska Ditio och breddar byggtjänsterna',
    ingress: 'Förvärvet samlar verktyg för personal, maskiner och produktionsstyrning. Köpeskillingen är inte offentlig.',
    body: `Svenska Infobric har förvärvat norska Ditio, som utvecklar programvara för bygg- och anläggningsprojekt. Ditios system används bland annat för resursplanering, tidrapportering, maskinuppföljning och hantering av massor.

## Tjänsterna ska komplettera varandra

Infobric uppger att köpet breddar erbjudandet i Norge och kan ge Ditio möjlighet att nå fler kunder i Norden. Ditio grundades 2015 och ska fortsätta verka från Bergen under nuvarande vd Kristian Brakvatne.

Bolagen beskriver möjligheten att knyta ihop personal-, maskin- och produktionsdata som en fördel för entreprenörer. Det är deras förväntan på samarbetet; någon beräknad intäktseffekt eller köpeskilling har inte offentliggjorts.

## En del av en konsolidering

Förvärvet följer en bredare utveckling där byggbranschens digitala verktyg samlas i plattformar som täcker fler delar av projektet. För kunderna blir integration och fortsatt produktutveckling avgörande för om en bredare portfölj också ger enklare vardagsarbete.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T11:08:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/industrial-machinery.jpg', coverCaption: illustration('xing bowen', 'Illustrationsbild från industrimiljö; den visar inte Ditios eller Infobrics utrustning.'),
    tags: ['Infobric', 'Ditio', 'Byggtech', 'Förvärv'],
    seoDescription: 'Infobric har förvärvat norska Ditio, vars programvara används för produktionsstyrning i bygg- och anläggningsprojekt.',
    isWire: true,
    sources: [{ label: 'Infobric: acquisition of Ditio', url: 'https://news.cision.com/infobric-group/r/infobric-acquires-ditio-to-expand-its-nordic-offering%2Cc4431760' }],
  },
  {
    id: 'news-tele2-vasakronan-neutral-5g-2026',
    slug: 'tele2-lanserar-operatorneutralt-5g-nat-inomhus',
    title: 'Tele2 lanserar inomhusnät för 5G som flera operatörer kan använda',
    ingress: 'Vasakronans Klara Zenit i Stockholm är först ut. Affärsmodellen ska låta fastighetsägare erbjuda bättre täckning oavsett hyresgästens operatör.',
    body: `Tele2 lanserar en tjänst för gemensamma 5G-nät inomhus som andra mobiloperatörer kan ansluta sig till. Den första lösningen har tagits fram tillsammans med Vasakronan i fastigheten Klara Zenit i centrala Stockholm.

## Fastigheten står för infrastrukturen

I moderna byggnader kan energieffektiva fönster och fasader dämpa mobilsignaler. Med ett nät inne i fastigheten vill Tele2 och Vasakronan förbättra täckningen för personer som arbetar eller besöker byggnaden, även när de har abonnemang hos olika operatörer.

Tele2 uppger att lösningen nu erbjuds till fler fastighetsägare. Pressmeddelandet innehåller däremot inga uppgifter om pris, investeringskostnad eller hur många operatörer som redan har anslutit sig.

## Kommersiell betydelse återstår att se

För fastighetsägare kan uppkoppling bli en del av lokalernas tekniska erbjudande, på samma sätt som annan gemensam infrastruktur. Hur snabbt modellen sprids beror bland annat på kostnaden, hyresgästernas behov och operatörernas vilja att ansluta sig.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T07:33:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Illustrationsbild från kontorsmiljö; bilden visar inte Klara Zenit.'),
    tags: ['Tele2', 'Vasakronan', '5G', 'Fastigheter'],
    seoDescription: 'Tele2 och Vasakronan har tagit fram ett operatörsneutralt 5G-nät inomhus i Klara Zenit i Stockholm.',
    isWire: true,
    sources: [
      { label: 'Tele2: ny operatörsneutral 5G-tjänst', url: 'https://news.cision.com/se/tele2-sverige-ab/r/ny-tjanst-fran-tele2-ger-forstarkt-5g-tackning-i-hela-fastigheten--oavsett-operator%2Cc4431787' },
      { label: 'Vasakronan: 5G-nät i Klara Zenit', url: 'https://vasakronan.se/pressmeddelande/vasakronan-och-tele2-bygger-operatorsneutralt-5g-nat-inomhus-i-klara-zenit/' },
    ],
  },
  {
    id: 'news-kristianstad-green-bond-2026',
    slug: 'folksam-och-kpa-investerar-i-kristianstads-grona-obligation',
    title: 'Folksam och KPA investerar 140 miljoner i Kristianstads gröna obligation',
    ingress: 'Kommunens första gröna obligation uppgår till 750 miljoner kronor. Pengarna ska bland annat finansiera klimatanpassning och vattenprojekt.',
    body: `Folksam och KPA Pension har investerat sammanlagt 140 miljoner kronor i Kristianstads kommuns första gröna obligation. Hela emissionen uppgår till 750 miljoner kronor, enligt investerarna.

## Pengar till kommunala projekt

Kommunen ska använda finansieringen till en portfölj av gröna investeringar. Den omfattar bland annat klimatanpassning, vattenförsörjning och vattenuppsamling, avloppsrening, våtmarker och gröna byggnader.

En grön obligation är ett lån där medlen ska gå till projekt som uppfyller ett definierat hållbarhetsramverk. Investeringen innebär inte att projekten redan är genomförda; de ska finansieras eller refinansieras ur kommunens projektportfölj.

## En finansieringskanal för kommuner

Obligationer låter kommuner låna på kapitalmarknaden och kan bredda kretsen av finansiärer. För investeraren blir uppföljning av hur pengarna används central, medan kommunen behöver redovisa projekt och resultat enligt ramverket.

Folksamgruppen har tidigare investerat i Kristianstad via Kommuninvest. Den här emissionen är kommunens första egna gröna obligationsprogram, enligt parternas besked.`,
    category: 'ekonomi-politik', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T08:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/wind-turbine-blue.jpg', coverCaption: illustration('Jesse Barker', 'Illustrationsbild; bilden visar inte Kristianstads kommunala projekt.'),
    tags: ['Kristianstad', 'Gröna obligationer', 'Folksam', 'Kommunfinansiering'],
    seoDescription: 'Folksam och KPA Pension investerar 140 miljoner kronor i Kristianstads första gröna obligation på 750 miljoner.',
    isWire: true,
    sources: [{ label: 'KPA Pension och Folksam: investering i Kristianstads gröna obligation', url: 'https://news.cision.com/se/kpa-pension/r/kpa-pension-och-folksam-investerar-140-miljoner-i-kristianstads-forsta-grona-obligation%2Cc4431916' }],
  },
  {
    id: 'news-gleerups-gothia-acquisition-2026',
    slug: 'egmont-koper-gleerups-och-gothia-kompetens',
    title: 'Egmont köper Gleerups och Gothia Kompetens',
    ingress: 'De två utbildningsbolagen omsatte tillsammans 360 miljoner kronor 2025. Affären väntas slutföras i februari 2027, om myndigheterna godkänner den.',
    body: `Danska Lindhardt og Ringhof Uddannelse, som ingår i Egmont, har avtalat om att köpa Gleerups Utbildning och Gothia Kompetens från Berling Media. Gleerups ger ut tryckta och digitala läromedel, medan Gothia Kompetens säljer kompetensutveckling med fokus på skola och förskola.

## Affären är ännu inte slutförd

Bolagen har tillsammans omkring 100 medarbetare och omsatte 360 miljoner kronor under 2025, enligt Berling Media. Tillträdet väntas ske i februari 2027 och är villkorat av myndighetsgodkännande.

Gleerups har sitt säte i Malmö och Gothia Kompetens i Stockholm. Båda ingår i dag i Berling Media, som ägs av Svenska kyrkan, Equmeniakyrkan och Svenska kyrkans arbetsgivarorganisation.

## En större nordisk utbildningsportfölj

Förvärvet skulle ge Egmonts utbildningsverksamhet fler läromedel och tjänster för kompetensutveckling. Det är bolagens uttalade strategiska motiv; den framtida effekten på omsättning och organisation beror på hur integrationen genomförs.

Affären följer på Lindhardt og Ringhofs köp av Studentlitteratur under sommaren 2026, enligt pressmeddelandet.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T11:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Illustrationsbild; bilden visar inte Gleerups eller Gothia Kompetens.'),
    tags: ['Gleerups', 'Gothia Kompetens', 'Egmont', 'Förvärv'],
    seoDescription: 'Egmonts Lindhardt og Ringhof Uddannelse har avtalat om att köpa Gleerups Utbildning och Gothia Kompetens.',
    isWire: true,
    sources: [{ label: 'Gothia Kompetens och Berling Media: affären med Lindhardt og Ringhof', url: 'https://news.cision.com/se/gothia-kompetens/r/lindhardt-og-ringhof-uddannelse-forvarvar-sveriges-aldsta-laromedelsforlag-gleerups-utbildning-och-s%2Cc4432042' }],
  },
  {
    id: 'news-hansa-insilico-ai-enzymes-2026',
    slug: 'hansa-biopharma-och-insilico-inleder-ai-samarbete-om-enzymer',
    title: 'Hansa Biopharma och Insilico ska undersöka AI-designade enzymer',
    ingress: 'Forskningssamarbetet ska ta fram och prioritera enzymkandidater. Det är ett tidigt utvecklingsarbete, inte en färdig behandling.',
    body: `Lundabolaget Hansa Biopharma har inlett ett forskningssamarbete med Insilico Medicine om att identifiera och utforma nya terapeutiska enzymer med hjälp av AI-baserad läkemedelsdesign. Enligt bolagen ska Insilicos verktyg användas för att utforska proteinsekvenser och strukturer och prioritera kandidater för fortsatt forskning.\n\n## Tidig forskningsfas\n\nHansa bidrar med kompetens inom enzymteknik och immunologi. Samarbetet ska stödja bolagets interna forskningsprogram, men bolagen har inte beskrivit någon färdig läkemedelskandidat eller klinisk studie kopplad till det nya arbetet.\n\nAI kan hjälpa forskare att föreslå och rangordna molekyler, men kandidater måste fortfarande prövas experimentellt och genomgå en lång utvecklingsprocess. Beskedet ska därför ses som ett forskningssamarbete snarare än ett medicinskt genombrott.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T21:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/lab-research.jpg', coverCaption: illustration('Nathan Rimoux', 'Illustrationsbild från laboratoriemiljö; den visar inte Hansa eller samarbetets forskning.'),
    tags: ['Hansa Biopharma', 'Insilico Medicine', 'AI', 'Forskning'],
    seoDescription: 'Hansa Biopharma och Insilico Medicine samarbetar om AI-stödd design av terapeutiska enzymer i tidig forskning.',
    isWire: true,
    sources: [{ label: 'Hansa Biopharma: forskningssamarbete med Insilico Medicine', url: 'https://news.cision.com/se/hansa-biopharma-ab/r/hansa-biopharma-inleder-ai-samarbete-med-insilico-medicine-for-att-skapa-nya-terapeutiska-enzymer%2Cc4432824' }],
  },
  {
    id: 'news-sodra-once-more-circular-award-2026',
    slug: 'sodra-far-pris-for-textilatervinning-i-oncemore',
    title: 'Södra får pris för återvinning av textil i OnceMore-processen',
    ingress: 'Kooperativets process blandar återvunna textilier med träråvara till dissolvingmassa. Nästa steg beror bland annat på regelverk och efterfrågan.',
    body: `Södra har utsetts till Årets Cirkulära Företag 2026 vid Återvinningsgalan. Utmärkelsen gäller OnceMore, en process där textilavfall återvinns tillsammans med träråvara och blir dissolvingmassa som kan användas av textilindustrin.\n\n## Från pilot till industriell produktion\n\nSödra uppger att OnceMore lanserades 2019 och nu produceras industriellt vid massabruket i Mörrum. Bolaget anger en tillgänglig årlig kapacitet på 6 000 ton och en ambition att på sikt nå 60 000 ton. Det senare är ett mål, inte dagens produktion.\n\nBolaget lyfter samtidigt att EU:s kommande regler för när återvunnet material upphör att klassas som avfall kan påverka processens förutsättningar. Den slutliga regleringen är ännu inte beslutad.\n\nFör att återvunna textilflöden ska växa krävs både tekniska lösningar, tillgång till sorterat material och avtal med köpare. Priset uppmärksammar utvecklingen hittills men avgör inte om eller hur snabbt kapaciteten kan byggas ut.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T10:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/factory-line.jpg', coverCaption: illustration('Remy Gieling', 'Bilden visar inte Södras bruk eller OnceMore-processen.'),
    tags: ['Södra', 'Textilåtervinning', 'OnceMore', 'Cirkulär ekonomi'],
    seoDescription: 'Södra får pris för OnceMore-processen, som återvinner textil tillsammans med träråvara till dissolvingmassa.',
    isWire: true,
    sources: [{ label: 'Södra: Årets Cirkulära Företag 2026', url: 'https://news.cision.com/se/sodra/r/sodra-vinner-arets-cirkulara-foretag-2026%2Cc4432960' }],
  },
  {
    id: 'news-einride-vattenfall-autonomous-carrier-2026',
    slug: 'einride-testar-autonom-teknik-pa-vattenfalls-eldrivna-bandvagn',
    title: 'Einride testar autonom teknik på Vattenfalls eldrivna bandvagn',
    ingress: 'Tekniken har provats under vinterförhållanden i Västerbotten. Testet gäller en ny fordonstyp och visar inte i sig att kommersiell drift är nära.',
    body: `Einride har integrerat och testat sin autonoma körteknik på Vattenfall Eldistributions elektrifierade bandvagn, enligt ett gemensamt besked den 4 december. Fordonet bygger på terrängmodellen Hägglunds Bandvagn 206 och har utvecklats av Vattenfall för arbete i svår terräng.\n\n## Tekniken testas i ny miljö\n\nEinride kontaktade Vattenfall under 2025 för att pröva tekniken på ett annat fordon än de lastbilar där den vanligtvis används. Testerna genomfördes under vinterförhållanden i Västerbotten.\n\nBolagen beskriver försöket som en testplattform. De har inte offentliggjort beslut om serieproduktion, kundorder eller när autonom körning skulle tas i bruk i elnätsarbetet. Nästa steg beror på resultat och säkerhetskrav.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T07:30:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Illustrationsbild från logistik; den visar inte testfordonet.'),
    tags: ['Einride', 'Vattenfall', 'Autonom teknik', 'Elektrifiering'],
    seoDescription: 'Einride och Vattenfall har testat autonom körteknik på en elektrifierad bandvagn i Västerbotten.',
    isWire: true,
    sources: [{ label: 'Vattenfall Eldistribution: bandvagn testas med autonom teknik', url: 'https://news.cision.com/se/vattenfall-eldistribution-ab/r/vattenfall-eldistributions-elektrifierade-bandvagn-blir-testplattform-for-autonom-teknik%2Cc4432303' }],
  },
  {
    id: 'news-schneider-heavy-vehicle-charger-2026',
    slug: 'schneider-lanserar-vaggmonterad-laddare-for-tunga-elfordon',
    title: 'Schneider Electric lanserar kompakt laddare för tunga elfordon',
    ingress: 'Den nya enheten är tänkt för depåer och garage där golvyta är begränsad. Bolaget har inte lämnat svenska försäljningsvolymer.',
    body: `Schneider Electric har presenterat en väggmonterad satellitenhet till laddsystemet StarCharge Fast 720. Produkten riktar sig till depåer och garage för elbussar och ellastbilar där en vägg- eller takmonterad lösning kan frigöra golvyta.\n\n## Del av ett uppdelat laddsystem\n\nEnligt bolaget kombineras satellitenheten med en separat central kraftenhet. Den nya komponenten är en del av en produktserie för likströmsladdning och ska komplettera Schneider Electrics tidigare lanserade system.\n\nPressmeddelandet innehåller ingen uppgift om pris, svenska leveranser eller hur många kunder som redan beställt lösningen. Produktlanseringen visar därför ett utökat erbjudande, inte en bekräftad marknadsgenombrott.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T07:54:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/industrial-machinery.jpg', coverCaption: illustration('xing bowen', 'Illustrationsbild från industrimiljö; den visar inte laddutrustningen.'),
    tags: ['Schneider Electric', 'Laddning', 'Ellastbilar', 'Elbussar'],
    seoDescription: 'Schneider Electric utökar StarCharge Fast 720 med en kompakt, väggmonterad laddningsenhet för tunga elfordon.',
    isWire: true,
    sources: [{ label: 'Schneider Electric: ny laddlösning för tunga fordon', url: 'https://news.cision.com/se/schneider-electric-sverige-ab/r/schneider-electric-utokar-starcharge-fast-720-med-ny-laddlosning-for-tunga-fordon%2Cc4432542' }],
  },
  {
    id: 'news-astareal-greece-distributor-2026',
    slug: 'astareal-tecknar-distributionsavtal-for-grekland',
    title: 'Uppsalabolaget AstaReal tecknar distributionsavtal i Grekland',
    ingress: 'Samarbetet med Harke Pharma ska öppna en ny kanal till grekiska tillverkare av kosttillskott. Försäljningsmål har inte offentliggjorts.',
    body: `AstaReal har tecknat ett distributionsavtal med Harke Pharma för att göra bolagets naturliga astaxantin tillgängligt för fler tillverkare av kosttillskott i Grekland. Astaxantin är ett pigment och en antioxidant som används som ingrediens i bland annat kosttillskott.\n\n## Ny marknadskanal\n\nAstaReal har rötter i forskning vid Uppsala universitet och producerar astaxantin för ingrediensmarknaden. Harke Pharma ska enligt beskedet distribuera produkten till grekiska kunder.\n\nBolagen har inte redovisat förväntad försäljning, minimiorder eller avtalets ekonomiska värde. Det går därför inte att bedöma vilken effekt samarbetet får på AstaReals intäkter.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T10:23:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/lab-research.jpg', coverCaption: illustration('Nathan Rimoux', 'Bilden visar inte AstaReals produktion eller produkter.'),
    tags: ['AstaReal', 'Uppsala', 'Export', 'Kosttillskott'],
    seoDescription: 'AstaReal har tecknat distributionsavtal med Harke Pharma för den grekiska marknaden.',
    isWire: true,
    sources: [{ label: 'AstaReal: distributionsavtal i Grekland', url: 'https://news.cision.com/astareal/r/greece-s-premium-supplement-market-on-the-rise---astareal-ab-launches-expansion%2Cc4432992' }],
  },
  {
    id: 'news-skanska-pleasanton-lab-2026',
    slug: 'skanska-bygger-kliniskt-laboratorium-i-kalifornien-for-680-miljoner',
    title: 'Skanska bygger kliniskt laboratorium i Kalifornien för 680 miljoner',
    ingress: 'Kontraktet med Sutter Health ska tas upp i USA:s orderingång för fjärde kvartalet. Arbetet planeras starta i början av 2027.',
    body: `Skanska har tecknat avtal med den amerikanska vårdaktören Sutter Health om att bygga om en byggnad till kliniskt laboratorium i Pleasanton, Kalifornien. Kontraktet är värt 72 miljoner dollar, motsvarande cirka 680 miljoner kronor enligt bolaget.\n\nProjektet omfattar en ombyggnation av en cirka 7 100 kvadratmeter stor byggnad med nya innerväggar, laboratorieinredning och anpassningar av bland annat el, ventilation, vatten och brandskydd. Arbetet planeras börja under första kvartalet 2027 och vara klart under andra kvartalet 2028.\n\n## USA fortsatt viktig marknad\n\nVärdet ska enligt Skanska ingå i orderingången för USA under fjärde kvartalet 2026. Orderingång är värdet av nya kontrakt och ska inte förväxlas med redovisad omsättning eller vinst.\n\nProjektet gäller en enskild kund och plats. Bolaget har inte redovisat separat marginal eller resultatbidrag för uppdraget.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T07:30:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/laboratory-engineer.jpg', coverCaption: illustration('ThisisEngineering', 'Illustrationsbild från laboratorium; den visar inte projektet i Pleasanton.'),
    tags: ['Skanska', 'USA', 'Bygg', 'Laboratorium'],
    seoDescription: 'Skanska har fått ett kontrakt på 72 miljoner dollar för att bygga om en byggnad till laboratorium i Kalifornien.',
    isWire: true,
    sources: [{ label: 'Skanska: laboratorieprojekt i Pleasanton', url: 'https://news.cision.com/se/skanska/r/skanska-bygger-kliniskt-laboratorium-i-pleasanton--kalifornien--usa--for-usd-72m--cirka-680-miljoner%2Cc4432721' }],
  },
  {
    id: 'news-new-startups-november-2026',
    slug: 'nystartade-foretag-i-november-konsult-och-it-dominerar',
    title: 'Konsultbolag och IT i topp bland nystartade företag i november',
    ingress: 'Kreditrapportens sammanställning visar 5 892 nya aktiebolag under månaden. Uppgiften skiljer sig från Tillväxtanalys officiella statistik, som följer genuint nystartad verksamhet.',
    body: `Kreditrapportens lista över nystartade aktiebolag visar 5 892 registreringar i november 2026. Det är 20 procent fler än samma månad i fjol enligt sammanställningen, som anger att materialet bygger på uppgifter från AB Syna.\n\n## Konsultverksamhet och programmering\n\nI listan är konsultverksamhet inom företagsorganisation den största av de tre branscher som lyfts fram, med 130 bolag. Därefter följer arkitekt- och teknisk konsultverksamhet med 78 samt dataprogrammering med 68.\n\nSiffrorna beskriver registrerade aktiebolag i Kreditrapportens urval. De är inte samma mått som Tillväxtanalys officiella statistik över genuint nystartade företag, som även omfattar andra företagsformer och räknar verksamheter som faktiskt startat. Den senaste publicerade kvartalsstatistiken från myndigheten avser andra kvartalet 2026.\n\n## Ett urval av nya bolag\n\nBland bolagen i listan finns Sparrsystem AB i Upplands Väsby, med registrerad verksamhet inom programvara och digitala tjänster, och YEKA Revision AB i Huddinge, med verksamhet inom revision och redovisning. Registrerad verksamhetsbeskrivning visar vad bolaget uppger att det ska bedriva; den bekräftar inte att verksamheten redan har kommit i gång eller hur stor den är.\n\nEn sådan lista ger en ögonblicksbild av vilka typer av bolag som registreras. För att bedöma faktisk aktivitet behöver uppgifterna följas upp över tid och kontrolleras mot bolagens egna kanaler och offentliga register.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-05T09:00:00+01:00', readingTimeMinutes: 3,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Bilden är en illustrationsbild och visar inte de nämnda bolagen.'),
    tags: ['Nystartade företag', 'Aktiebolag', 'IT', 'Konsultbolag'],
    seoDescription: 'Kreditrapporten redovisar 5 892 registrerade aktiebolag i november. Konsultverksamhet och dataprogrammering hör till de största grupperna.',
    isWire: true,
    sources: [
      { label: 'Kreditrapporten: nystartade företag i Sverige, november 2026', url: 'https://kreditrapporten.se/nystartade-foretag-november-2026' },
      { label: 'Tillväxtanalys: ökning av nystartade företag, andra kvartalet 2026', url: 'https://api.via.tt.se/pressmeddelande/4554989/okning-av-nystartade-foretag?publisherId=3235789' },
      { label: 'Kreditrapporten: Sparrsystem AB', url: 'https://kreditrapporten.se/kreditupplysning/5596101898/sparrsystem-ab' },
      { label: 'Kreditrapporten: YEKA Revision AB', url: 'https://kreditrapporten.se/kreditupplysning/5596101104/yeka-revision-ab' },
    ],
  },
  {
    id: 'news-evoloop-cloud-software-startup-2026',
    slug: 'evoloop-i-segeltorp-registrerar-verksamhet-inom-molntjanster',
    title: 'Evoloop i Segeltorp registrerar verksamhet inom molntjänster',
    ingress: 'Bolaget beskriver sin verksamhet som utveckling och försäljning av molnbaserade mjukvarutjänster. Det finns ännu inga offentliga bokslut som visar omfattningen.',
    body: `Evoloop AB i Segeltorp registrerades i juni 2026 och uppdaterade sitt bolagsnamn i november, enligt offentliga företagsuppgifter som återges av Kreditrapporten och andra registertjänster. Bolagets registrerade verksamhetsbeskrivning gäller utveckling, förvaltning och försäljning av molnbaserade mjukvarutjänster.\n\n## Vad registreringen säger – och inte säger\n\nUppgifterna pekar ut ett verksamhetsområde, men visar inte att en kommersiell tjänst har lanserats. Det finns ännu inget publicerat bokslut som ger underlag för att bedöma omsättning eller lönsamhet.\n\nFöretagsregister anger juridiska och administrativa uppgifter. För nystartade bolag är det därför viktigt att skilja mellan planerad verksamhet och en produkt eller tjänst som faktiskt säljs till kunder.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-05T08:30:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/laboratory-engineer.jpg', coverCaption: illustration('ThisisEngineering', 'Bilden är en teknikillustration och visar inte Evoloop.'),
    tags: ['Evoloop', 'Molntjänster', 'Nystartat bolag', 'Segeltorp'],
    seoDescription: 'Evoloop AB i Segeltorp har registrerad verksamhetsbeskrivning inom molnbaserade mjukvarutjänster.',
    isWire: true,
    sources: [
      { label: 'Kreditrapporten: nystartade företag i Sverige, november 2026', url: 'https://kreditrapporten.se/nystartade-foretag-november-2026' },
      { label: 'Merinfo: Evoloop AB och registrerad verksamhetsbeskrivning', url: 'https://www.merinfo.se/foretag/Evoloop-AB-5595914051/2kjnuwz-2vzks' },
    ],
  },
  {
    id: 'news-lindborn-creative-startup-2026',
    slug: 'lindborn-creative-samlar-pr-och-inredning-i-nytt-brommabolag',
    title: 'Nytt Brommabolag samlar PR-rådgivning och inredningsdesign',
    ingress: 'Lindborn Creative AB registrerades i november. Den registrerade verksamhetsbeskrivningen omfattar kommunikation, innehållsproduktion och inredning.',
    body: `Lindborn Creative AB registrerades den 2 november 2026 med säte i Stockholmsområdet. Enligt uppgifter från Bolagsverket som återges av Firmainfo ska bolaget erbjuda konsulttjänster inom PR och kommunikation samt inredningsdesign.\n\n## Två verksamhetsområden\n\nBeskrivningen omfattar bland annat medierelationer, pressarbete, textproduktion och projektledning. Inom inredning nämns rådgivning, färg- och materialval, möblering och styling för privata och kommersiella miljöer.\n\nRegistreringsuppgifterna visar bolagets planerade inriktning, inte hur många uppdrag det har eller om tjänsterna redan säljs. Firmainfo uppger att något årsredovisningsunderlag ännu inte finns tillgängligt.\n\nBolagets kombination av kommunikation och design speglar en vanlig modell bland mindre konsultföretag: att samla flera närliggande tjänster i ett bolag och ta uppdrag efter projektbehov.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-05T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Illustrationsbild; bilden visar inte Lindborn Creative eller dess kunder.'),
    tags: ['Lindborn Creative', 'PR', 'Inredning', 'Nystartat bolag'],
    seoDescription: 'Lindborn Creative AB i Bromma har registrerad verksamhet inom PR och kommunikation samt inredningsdesign.',
    isWire: true,
    sources: [{ label: 'Firmainfo: Lindborn Creative AB och registrerad verksamhetsbeskrivning', url: 'https://www.firmainfo.se/foretag/lindborn-creative-ab/5596102979/' }],
  },
  {
    id: 'news-oneflow-arr-november-2026',
    slug: 'oneflows-arsintakter-i-aterkommande-avtal-nar-210-miljoner',
    title: 'Oneflow rapporterar preliminär ARR på 210 miljoner kronor',
    ingress: 'Avtalsplattformens återkommande årsintäkter låg på den nivån vid utgången av november, enligt bolagets månadsuppdatering.',
    body: `Det svenska mjukvarubolaget Oneflow uppger att dess årligen återkommande intäkter, ARR, preliminärt uppgick till 210 miljoner kronor vid utgången av november 2026. Siffran är bolagets egen månadsuppdatering och är inte en fullständig delårsrapport.\n\n## Valuta påverkar jämförelsen\n\nOneflow skriver att valutakursförändringar bidrog positivt med 1 miljon kronor sedan oktober och 7,2 miljoner kronor sedan årets början. ARR är ett mått på återkommande intäkter om den aktuella kundbasen och avtalen består; det ska inte likställas med redovisad omsättning eller vinst.\n\nBolaget utvecklar programvara för digital avtalshantering. Den publicerade uppdateringen innehåller ingen fullständig resultaträkning eller prognos för helåret.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/business-contract.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte Oneflows medarbetare eller produkt.'),
    tags: ['Oneflow', 'SaaS', 'ARR', 'Mjukvara'],
    seoDescription: 'Oneflow uppger preliminära återkommande årsintäkter på 210 miljoner kronor vid utgången av november 2026.',
    isWire: true,
    sources: [{ label: 'Oneflow: månatlig ARR-uppdatering för november 2026', url: 'https://news.cision.com/se/oneflow/r/oneflows-manatliga-arr-uppdatering--november-2026%2Cc4432674' }],
  },
  {
    id: 'news-elite-ca-lomma-hotel-2026',
    slug: 'elite-hotels-och-ca-fastigheter-planerar-hotell-i-lomma',
    title: 'Elite Hotels och CA Fastigheter planerar hotell i Lomma',
    ingress: 'Planerna omfattar 176 rum, spa och konferensytor. Byggstart är planerad till 2027 och öppning till slutet av 2029.',
    body: `Elite Hotels of Sweden och CA Fastigheter har tecknat ett långsiktigt hyresavtal om ett planerat hotell vid stranden i Lomma. Projektet ska enligt bolagen omfatta 176 rum, spa, restaurang, konferenslokaler och en skybar.\n\n## Öppning ligger flera år fram\n\nHotellet planeras till cirka 15 000 kvadratmeter. Byggstart är planerad till 2027 och bolagen siktar på att öppna i slutet av 2029. Det är en tidplan för ett kommande projekt, inte en färdig investering eller verksamhet.\n\nEtableringen blir Elite Hotels första i Lomma och en del av CA Fastigheters utveckling av området Lomma Norra. Någon uppgift om projektets totala investeringskostnad framgår inte av bolagens besked.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T10:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/coastal-hotel.jpg', coverCaption: illustration('Willian Justen de Vasconcellos', 'Illustrationsbild från hotellmiljö; bilden visar inte Lomma eller det planerade hotellet.'),
    tags: ['Elite Hotels', 'CA Fastigheter', 'Lomma', 'Besöksnäring'],
    seoDescription: 'Elite Hotels och CA Fastigheter planerar ett hotell med 176 rum i Lomma, med byggstart 2027 och planerad öppning 2029.',
    isWire: true,
    sources: [{ label: 'CA Fastigheter och Elite Hotels: hotellplaner i Lomma', url: 'https://news.cision.com/se/ca-fastigheter-aktiebolag--publ-/r/ca-fastigheter-och-elite-hotels-skapar-ny-hotelldestination-vid-stranden-i-lomma%2Cc4433010' }],
  },
  {
    id: 'news-autoklinik-fosie-acquisition-2026',
    slug: 'autoklinik-koper-fosie-billackering-i-malmo',
    title: 'Autoklinik köper Fosie Billackering i Malmö',
    ingress: 'Förvärvet ska stärka skadeverkstadens kapacitet inom lackering. Tillträdet är planerat till den 1 januari 2027.',
    body: `Autoklinik Bilskador har avtalat om att förvärva Fosie Billackering i Malmö. Verksamheten ska enligt köparen komplettera Autokliniks befintliga anläggning i Fosie med ytterligare lackeringskapacitet.\n\n## Medarbetarna följer med\n\nFosie Billackering grundades 1989 och samtliga medarbetare ska enligt pressmeddelandet följa med i verksamheten. Tillträdet är planerat till den 1 januari 2027. Köpeskillingen har inte offentliggjorts.\n\nEfter tillträdet ska verksamheten integreras i Autoklinik Fosie och använda Autokliniks varumärke. Uppgifterna om affärens väntade effekt kommer från bolaget; någon separat uppskattning av omsättning eller lönsamhet lämnades inte.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/factory-line.jpg', coverCaption: illustration('Remy Gieling', 'Bilden visar inte verkstaden eller företagen i affären.'),
    tags: ['Autoklinik', 'Fosie Billackering', 'Malmö', 'Förvärv'],
    seoDescription: 'Autoklinik Bilskador köper Fosie Billackering i Malmö. Tillträdet är planerat till den 1 januari 2027.',
    isWire: true,
    sources: [{ label: 'Autoklinik Bilskador: förvärv av Fosie Billackering', url: 'https://news.cision.com/se/autoklinik-bilskador/r/autoklinik-bilskador-starker-verksamheten-i-malmo-genom-forvarv-av-fosie-billackering-ab%2Cc4432908' }],
  },
  {
    id: 'news-jula-acquires-silvan-2026',
    slug: 'jula-holding-koper-danska-byggkedjan-silvan',
    title: 'Jula Holding köper danska byggkedjan Silvan',
    ingress: 'Förvärvet är Jula Holdings största hittills. Koncernen räknar med att omsätta drygt 16 miljarder kronor när Silvan ingår.',
    body: `Jula Holding har förvärvat samtliga aktier i den danska byggvarukedjan Silvan från investeringsbolaget Aurelius. Affären offentliggjordes den 1 december och beskrivs av Jula som koncernens största förvärv hittills.\n\n## En större nordisk handelsgrupp\n\nJula Holding uppger att Silvan omsätter omkring 2,5 miljarder kronor och har cirka 1 100 medarbetare. Med Silvan inräknat väntas koncernens omsättning överstiga 16 miljarder kronor. Beloppen är bolagets egna uppgifter i samband med affären.\n\nSilvan driver byggvaruhandel i Danmark. Jula säger att delar av koncernens sortiment och egna varumärken på sikt kan erbjudas i Silvans butiker. Pressmeddelandet anger inte någon tidsplan för den planerade samordningen.\n\n## Vad affären innebär\n\nFörvärvet ger den Skaraborgsbaserade ägargruppen en större position på den danska marknaden. Affären är samtidigt ett exempel på hur svenska privatägda koncerner växer genom köp av etablerade kedjor i stället för enbart genom egna nyetableringar.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T12:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/shop-tablet.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte Silvan eller Jula.'),
    tags: ['Jula Holding', 'Silvan', 'Förvärv', 'Handel'],
    seoDescription: 'Jula Holding har förvärvat den danska byggvarukedjan Silvan. Här är vad som är känt om affären och koncernens plan.',
    isWire: true,
    sources: [{ label: 'Jula Holding: Jula Holding förvärvar Silvan', url: 'https://news.cision.com/se/jula-holding/r/jula-holding-forvarvar-silvan%2Cc4431579' }],
  },
  {
    id: 'news-jabadabado-estate-acquired-2026',
    slug: 'wtg-forvarvar-jabadabados-konkursbo',
    title: 'WTG köper Jabadabados konkursbo för 9,9 miljoner kronor',
    ingress: 'Wonderful Times Group tar över varulager, varumärke och immateriella tillgångar. Övertagandet är planerat till den 7 december.',
    body: `Wonderful Times Group har tecknat avtal om att köpa Jabadabado AB:s konkursbo. Köpeskillingen är 9,9 miljoner kronor och omfattar bland annat varulager, varumärket och andra immateriella tillgångar.\n\n## Övertagande i december\n\nWTG uppger att lagret hade ett bokfört värde på 9 miljoner kronor och att övertagandet beräknas ske den 7 december 2026. Varorna ska enligt bolaget flyttas till koncernens tredjepartslager under månaden.\n\nKoncernen uppskattar att förvärvet tillför en årsomsättning på omkring 20 miljoner kronor. WTG räknar med ett positivt resultattillskott under 2027, men det är bolagets prognos och utfallet är ännu inte känt.\n\nAffären för över varumärket och tillgångarna till en ny ägare efter konkursen. Pressmeddelandet beskriver inte om verksamheten eller tidigare anställda följer med i förvärvet.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/warehouse-stock.jpg', coverCaption: illustration('Russ Murray', 'Bilden visar inte Jabadabados lager.'),
    tags: ['Wonderful Times Group', 'Jabadabado', 'Förvärv', 'Detaljhandel'],
    seoDescription: 'Wonderful Times Group köper Jabadabados konkursbo för 9,9 miljoner kronor. Övertagandet väntas ske den 7 december.',
    isWire: true,
    sources: [{ label: 'Wonderful Times Group: förvärv av Jabadabados konkursbo', url: 'https://news.cision.com/se/wonderful-times-group/r/wonderful-times-group--wtg--starker-sin-position-pa-den-nordiska-babymarknaden-genom-forvarv-av-jaba,c4432830' }],
  },
  {
    id: 'news-gk-blanks-gothenburg-properties-2026',
    slug: 'gk-blanks-bostader-koper-fem-hyreshus-i-goteborg',
    title: 'G&K Blanks Bostäder köper fem hyreshus i Göteborg',
    ingress: 'Förvärvet omfattar 110 lägenheter i Lunden och Kålltorp. Fastighetsägaren fortsätter därmed sin expansion i Göteborg.',
    body: `G&K Blanks Bostäder har förvärvat fem hyresfastigheter i Göteborg med sammanlagt 110 lägenheter. Av dem ligger 78 i Lunden och 32 i Kålltorp, enligt bolagets pressmeddelande den 4 december.\n\nFastigheterna omfattar omkring 8 700 kvadratmeter. G&K Blanks Bostäder ingår i Jula Holding-koncernen och uppger att köpet är en fortsättning på bolagets förvärv i de två stadsdelarna.\n\n## Lokal expansion\n\nAffären ökar bolagets bostadsbestånd i Göteborg. Uppgifter om köpeskilling, säljare och tillträdesdatum framgår inte av det publicerade meddelandet.\n\nFörvärvet är ett exempel på hur långsiktiga fastighetsägare kan växa genom att samla flera hus i områden där de redan äger bostäder. Det kan ge en större lokal förvaltning, men några beräknade kostnads- eller avkastningseffekter har inte redovisats.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T07:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/stockholm-old-town.jpg', coverCaption: illustration('Keisha Østergaard', 'Bilden visar inte de aktuella fastigheterna i Göteborg.'),
    tags: ['Fastigheter', 'Göteborg', 'Bostäder', 'Förvärv'],
    seoDescription: 'G&K Blanks Bostäder har köpt fem hyresfastigheter med 110 lägenheter i Göteborg, enligt bolaget.',
    isWire: true,
    sources: [{ label: 'G&K Blanks Fastigheter: förvärv i Göteborg', url: 'https://news.cision.com/se/g-k-blanks-fastigheter/r/g-k-blanks-bostader-forvarvar-fem-hyresfastigheter-i-goteborg---fortsatter-forvarva-i-lunden-och-kal,c4432820' }],
  },
  {
    id: 'news-assemblin-aderbys-2026',
    slug: 'assemblin-forvarvar-aderbys-ror-i-kungsbacka',
    title: 'Assemblin förvärvar Aderbys Rör i Kungsbacka',
    ingress: 'VVS-bolaget har omkring 49 medarbetare och en årsomsättning på cirka 150 miljoner kronor, enligt Assemblin.',
    body: `Assemblin VS har förvärvat Aderbys Rör AB, ett VVS-företag med huvudkontor i Kungsbacka och verksamhet i Göteborg och norra Halland. Assemblin uppger att bolaget omsätter omkring 150 miljoner kronor per år och har 49 anställda.\n\nAderbys arbetar med installationer, service och uppdrag för bland annat byggbolag, industri och offentlig verksamhet. Assemblin anger att förvärvet ska stärka företagets position i västra Sverige.\n\n## Affären i installationsbranschen\n\nFörvärv är ett sätt för större installationsgrupper att växa lokalt och bredda sin servicekapacitet. Pressmeddelandet offentliggör inte köpeskillingen eller när affären formellt tillträds.\n\nUppgifterna om omsättning och antal medarbetare kommer från Assemblin. De beskriver Aderbys storlek, men säger inte i sig hur lönsam verksamheten är eller vilken ekonomisk effekt affären får för köparen.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T07:30:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/industrial-machinery.jpg', coverCaption: illustration('xing bowen', 'Bilden visar inte Aderbys Rörs verksamhet.'),
    tags: ['Assemblin', 'VVS', 'Förvärv', 'Västsverige'],
    seoDescription: 'Assemblin har förvärvat Aderbys Rör i Kungsbacka. Bolaget har 49 medarbetare och en omsättning på cirka 150 miljoner kronor.',
    isWire: true,
    sources: [{ label: 'Assemblin: förvärvar Aderbys Rör AB', url: 'https://www.assemblin.com/sv/om-oss/press/2026/assemblin-forvarvar-aderbys-ror-ab-och-starker-sin-position-i-vastra-sverige/' }],
  },
  {
    id: 'news-munters-exergenics-2026',
    slug: 'munters-koper-ai-bolaget-exergenics-inom-kylning',
    title: 'Munters köper Exergenics och breddar sitt digitala kylutbud',
    ingress: 'Det australiska bolaget utvecklar programvara som optimerar kylvattenanläggningar. Munters planerar att lägga verksamheten inom sitt datacenterområde.',
    body: `Munters har ingått avtal om att förvärva australiska Exergenics, som utvecklar programvara för att optimera kylvattenanläggningar. Tekniken riktar sig bland annat till industri, kommersiella fastigheter och datacenter.\n\nMunters beskriver köpet som ett sätt att lägga till ett digitalt eftermarknadserbjudande inom energieffektiv kylning. Exergenics är tänkt att ingå i affärsområdet Data Center Technologies. Uppgifterna kommer från Munters och själva tillträdet följer villkoren i förvärvsavtalet.\n\n## Programvara vid sidan av hårdvara\n\nAffären speglar en bredare utveckling där industrileverantörer kompletterar utrustning med mjukvara och optimeringstjänster. Det kan skapa fler återkommande kundkontakter, men bolaget har inte lämnat någon detaljerad prognos för intäkter eller besparingar från köpet.\n\nMunters är ett svenskt bolag med internationell verksamhet. Exergenics har sin bas i Australien.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T05:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/laboratory-engineer.jpg', coverCaption: illustration('ThisisEngineering', 'Bilden visar inte Exergenics eller Munters produkter.'),
    tags: ['Munters', 'AI', 'Datacenter', 'Förvärv'],
    seoDescription: 'Munters har avtalat om att köpa australiska Exergenics, som gör programvara för effektivare kylning.',
    isWire: true,
    sources: [{ label: 'Munters: förvärvar Exergenics', url: 'https://www.mfn.se/cis/a/munters-group/munters-forvarvar-exergenics-adderar-mjukvara-for-energieffektiv-kylning-18de3e21.iframe' }],
  },
  {
    id: 'news-max-katrineholm-2026',
    slug: 'max-oppnar-i-katrineholm-och-rekryterar-50',
    title: 'MAX öppnar i Katrineholm – etableringen väntas ge omkring 50 jobb',
    ingress: 'Restaurangen är kedjans första i staden och den 169:e i Sverige, enligt företaget.',
    body: `MAX Burgers öppnade sin första restaurang i Katrineholm den 2 december. Företaget uppger att etableringen skapar omkring 50 arbetstillfällen och blir kedjans 169:e restaurang i Sverige.\n\nRestaurangen ligger vid handelsområdet Lövåsen. MAX beskriver öppningen som en del av bolagets fortsatta expansion och säger att ytterligare två svenska restauranger planeras öppna före årsskiftet.\n\n## Lokal etablering\n\nEn ny restaurang påverkar både arbetsmarknaden och utbudet i området, men pressmeddelandet anger inte hur många av tjänsterna som är heltid eller hur bemanningen fördelas över året.\n\nMAX är en privatägd svensk restaurangkedja. Uppgifterna om antal restauranger och nya arbetstillfällen kommer från bolaget.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T10:55:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/small-shop.jpg', coverCaption: illustration('Zhen Yao', 'Bilden visar inte MAX-restaurangen i Katrineholm.'),
    tags: ['MAX', 'Katrineholm', 'Restaurang', 'Arbetsmarknad'],
    seoDescription: 'MAX har öppnat sin första restaurang i Katrineholm. Företaget uppger att etableringen ger omkring 50 jobb.',
    isWire: true,
    sources: [{ label: 'MAX Burgers: etablerar sig i Katrineholm', url: 'https://news.cision.com/se/max-burgers/r/max-etablerar-sig-i-katrineholm---oppnar-sin-forsta-restaurang-i-staden%2Cc4432035' }],
  },
  {
    id: 'news-babyland-launch-2026',
    slug: 'babyland-se-oppnar-fore-planerad-tid',
    title: 'Babyland.se öppnade tidigare än planerat inför julhandeln',
    ingress: 'Sweden Buyersclub lanserade den nya nätbutiken fyra veckor efter att bolaget köpt varumärket Babyland.',
    body: `Sweden Buyersclub öppnade den nya nätbutiken Babyland.se på Black Friday, den 27 november. Bolaget hade tidigare kommunicerat att lanseringen skulle ske senast den 1 december och att den ursprungliga planen var första kvartalet 2027.\n\nEnligt företaget använder butiken samma tekniska plattform, lager och logistik som Buyersclubs övriga nätbutiker. Sortimentet omfattade vid lanseringen över 50 varumärken inom bland annat leksaker, barnböcker och babyprodukter.\n\n## Återbruk av befintlig e-handelsplattform\n\nLanseringen visar hur en återanvänd plattform kan korta tiden från varumärkesförvärv till försäljning. Buyersclub har inte offentliggjort försäljningssiffror eller hur mycket lanseringen hittills bidragit till resultatet.\n\nFöretagets uppgifter om sortiment och lanseringsdatum är hämtade från dess pressmeddelande.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T16:38:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/shop-tablet.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte Babyland eller Sweden Buyersclub.'),
    tags: ['E-handel', 'Babyland', 'Sweden Buyersclub', 'Julhandel'],
    seoDescription: 'Sweden Buyersclub öppnade Babyland.se på Black Friday, tidigare än den ursprungliga planen för 2027.',
    isWire: true,
    sources: [{ label: 'Sweden Buyersclub: Babyland.se öppnade till Black Friday', url: 'https://news.cision.com/se/sweden-buyersclub-ab/r/rekordsnabb-nylansering--babyland-se-oppnade-redan-till-black-friday%2Cc4432767' }],
  },
  {
    id: 'news-levelbio-techtum-order-2026',
    slug: 'techtum-lab-far-reagensorder-pa-14-miljoner',
    title: 'Techtum Lab får reagensorder värd 1,4 miljoner kronor',
    ingress: 'Ordern från ett svenskt akademiskt laboratorium ska levereras löpande under tio månader, enligt ägaren Level Bio.',
    body: `Techtum Lab, som ingår i Level Bio, har fått en order på reagenser värd cirka 1,4 miljoner kronor exklusive moms. Kunden är ett större akademiskt laboratorium i Sverige, men namnges inte i bolagets meddelande.\n\nLeveranserna ska enligt Level Bio ske löpande under tio månader. Produkterna används inom nästa generations sekvensering, en metod för att analysera genetiskt material.\n\n## Återkommande försäljning\n\nLevel Bio beskriver reagensförsäljning som en del av arbetet med att bygga en stabil intäktsbas i Techtum. Ordern visar en enskild affär och ger inte i sig underlag för att bedöma den framtida försäljningstakten.\n\nOrdervärdet och leveransperioden kommer från Level Bios pressmeddelande. Kunden är anonymiserad i den information som offentliggjorts.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T11:45:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/lab-research.jpg', coverCaption: illustration('Nathan Rimoux', 'Bilden visar inte kundens laboratorium.'),
    tags: ['Life science', 'Level Bio', 'Techtum Lab', 'Order'],
    seoDescription: 'Techtum Lab har fått en order på reagenser värd cirka 1,4 miljoner kronor, enligt Level Bio.',
    isWire: true,
    sources: [{ label: 'Level Bio: Techtum Lab får order på cirka 1,4 MSEK', url: 'https://news.cision.com/se/level-bio-ab/r/level-bios-dotterbolag-techtum-lab-har-fatt-en-order-med-ett-ordervarde-om-ca-1-4-msek,c4433037' }],
  },
  {
    id: 'news-telenor-autonomous-logistics-test-2026',
    slug: 'telenor-testar-uppkopplad-sjalvkorande-transport-i-vasterbotten',
    title: 'Telenor testar uppkopplad, självkörande transport i Västerbotten',
    ingress: 'Ett fälttest i Hällnäs och Vindeln undersöker hur teknik kan användas för matleveranser och paket på landsbygden.',
    body: `Telenor har deltagit i ett fälttest i Västerbotten där en elektrifierad, självkörande bandvagn användes för att pröva transportlösningar. Testet genomfördes i Hällnäs och Vindeln och omfattade bland annat matleveranser och ett rullande paketskåp, enligt operatören.\n\nProjekten får finansiering från Vinnova. Telenor beskriver försöken som utforskande och kopplar dem till frågor om samhällsservice och beredskap. Det är alltså ett test, inte en lanserad reguljär transporttjänst.\n\n## Teknik möter lokal logistik\n\nFälttestet visar hur mobilnät och autonoma fordon kan prövas i områden med långa avstånd. Pressmeddelandet anger inte kostnaden för en framtida lösning eller om någon av tjänsterna kommer att införas permanent.\n\nBolagets och projektparternas beskrivning av testet är källan till uppgifterna i artikeln.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T12:57:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Bilden visar inte testfordonet i Västerbotten.'),
    tags: ['Telenor', 'Logistik', 'Autonomi', 'Västerbotten'],
    seoDescription: 'Telenor har deltagit i ett Vinnovafinansierat test av uppkopplade transporter i Västerbotten.',
    isWire: true,
    sources: [{ label: 'Telenor: fälttest av autonoma transporter i Västerbotten', url: 'https://news.cision.com/se/telenor-sverige/r/telenor-kopplar-upp-autonom-bandvagn-i-unikt-falttest-i-vasterbotten-for-framtidens-transporter,c4433013' }],
  },
  {
    id: 'news-b3-finansinspektionen-cyber-2026',
    slug: 'b3-far-ramavtal-med-finansinspektionen-for-cybersakerhet',
    title: 'B3 tecknar ramavtal med Finansinspektionen inom cybersäkerhet',
    ingress: 'Avtalet omfattar drift och cybersäkerhet. B3 offentliggjorde beskedet den 3 december.',
    body: `Konsultbolaget B3 har tecknat ett ramavtal med Finansinspektionen inom drift och cybersäkerhet. Avtalet offentliggjordes av bolaget den 3 december.\n\nEtt ramavtal anger villkor för möjliga framtida uppdrag. Det innebär inte automatiskt att en viss volym tjänster kommer att beställas. Pressmeddelandet innehåller inte ett garanterat kontraktsvärde eller en specificerad omsättning från avtalet.\n\n## Konsultuppdrag inom myndighetsdrift\n\nAvtalet placerar B3 i en upphandling med koppling till den finansiella tillsynsmyndighetens IT-miljö. För konsultmarknaden kan ramavtal ge möjlighet att konkurrera om enskilda avrop under avtalsperioden.\n\nBolaget har inte lämnat någon uppskattning av hur många uppdrag eller konsulter som kan komma att omfattas.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T17:30:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte B3 eller Finansinspektionen.'),
    tags: ['B3', 'Finansinspektionen', 'Cybersäkerhet', 'Konsulter'],
    seoDescription: 'B3 har tecknat ramavtal med Finansinspektionen inom drift och cybersäkerhet. Inget garanterat kontraktsvärde har offentliggjorts.',
    isWire: true,
    sources: [{ label: 'B3: ramavtal med Finansinspektionen', url: 'https://news.cision.com/se/b3-consulting-group-ab--publ-/r/b3-tecknar-ramavtal-med-finansinspektionen-inom-drift-och-cybersakerhet,c4432785' }],
  },
  {
    id: 'news-umida-snackmates-2026',
    slug: 'umida-och-i-just-want-to-be-cool-lanserar-snackmates',
    title: 'Umida och I Just Want To Be Cool lanserar snacksvarumärket Snackmates',
    ingress: 'De första produkterna blir fyra popcornsorter som planeras till januari 2027. Bolaget uppger att sortimentet fått centrala listningar hos Coop.',
    body: `Umida Group har presenterat Snackmates, ett snacksvarumärke som utvecklas tillsammans med humorgruppen I Just Want To Be Cool. De första fyra produkterna ska vara smaksatta popcorn och lanseringen planeras till januari 2027.\n\nUmida uppger att produkterna fått centrala listningar hos Coop och att det finns möjlighet till centrala aktiviteter hos ICA och Axfood. En listning är inte samma sak som att varje butik kommer att ta in produkterna eller att försäljningen redan är säkrad.\n\n## Samarbetet bakom varumärket\n\nUpplägget kombinerar Umidas produkt- och distributionsarbete med samarbetspartnerns marknadsföring i egna kanaler. Pressmeddelandet ger ingen försäljningsprognos för Snackmates.\n\nUppgifterna om lanseringsplan och återförsäljare kommer från Umida. Det återstår att se hur produkterna tas emot när de når handeln.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-25T09:37:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/small-shop.jpg', coverCaption: illustration('Zhen Yao', 'Bilden visar inte Snackmates produkter eller en av de nämnda butikskedjorna.'),
    tags: ['Umida', 'Snackmates', 'Livsmedel', 'Varumärke'],
    seoDescription: 'Umida och I Just Want To Be Cool planerar att lansera fyra popcornprodukter under varumärket Snackmates i januari 2027.',
    isWire: true,
    sources: [{ label: 'Umida: lansering av Snackmates 2027', url: 'https://news.cision.com/se/umida-group-ab--publ-/r/umida--lansering-snackmates-2027%2Cc4429043' }],
  },
  {
    id: 'news-compactor-bond-2026',
    slug: 'compactor-emitterar-obligationer-pa-300-miljoner',
    title: 'Compactor emitterar obligationer på 300 miljoner kronor',
    ingress: 'Fastighetsbolaget har fått ett prospekt godkänt av Finansinspektionen och avser att ansöka om notering av lånet på Nasdaq Stockholm.',
    body: `Compactor Fastigheter har emitterat icke säkerställda obligationer om 300 miljoner kronor inom ett ramverk på upp till en miljard kronor. Lånet förfaller i januari 2030, enligt bolagets information den 4 december.\n\nFinansinspektionen har godkänt prospektet. Compactor uppger att bolaget ska ansöka om att obligationerna tas upp till handel på Nasdaq Stockholm. Ett godkänt prospekt är ett informationsunderlag för investerare och innebär inte att myndigheten rekommenderar värdepapperet.\n\n## Finansiering via obligationsmarknaden\n\nObligationer låter företag låna kapital från investerare mot villkor om ränta och återbetalning. Eftersom lånet är icke säkerställt har det inte den särskilda säkerhet som vissa andra lån kan ha. Investerare behöver läsa prospektet för att bedöma risker och villkor.\n\nArtikeln återger bolagets meddelande och är inte en rekommendation att köpa eller sälja värdepapper.`,
    category: 'ekonomi-politik', articleType: 'news', author: editor,
    publishedAt: '2026-12-04T15:45:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/finance-charts.jpg', coverCaption: illustration('Jakub Żerdzicki', 'Bilden visar inte Compactors obligationer.'),
    tags: ['Compactor', 'Obligationer', 'Fastigheter', 'Finansiering'],
    seoDescription: 'Compactor Fastigheter har emitterat obligationer på 300 miljoner kronor och avser ansöka om notering.',
    isWire: true,
    sources: [{ label: 'Compactor Fastigheter: obligationsprospekt godkänt', url: 'https://news.cision.com/se/compactor-fastigheter-ab/r/compactor-offentliggor-obligationsprospekt-och-ansoker-om-upptagande-till-handel-av-obligationslan-v,c4433145' }],
  },
  {
    id: 'news-clean-motion-bankruptcy-2026',
    slug: 'clean-motion-forsatt-i-konkurs-av-goteborgs-tingsratt',
    title: 'Clean Motion försätts i konkurs av Göteborgs tingsrätt',
    ingress: 'Domstolen fattade beslut dagen efter att elfordonsbolaget lämnat in sin konkursansökan.',
    body: `Göteborgs tingsrätt beslutade den 3 december att försätta Clean Motion AB i konkurs. Bolagets styrelse hade lämnat in konkursansökan dagen innan efter att ha bedömt att företaget var på obestånd.\n\nEn konkursförvaltare har utsetts för att hantera bolagets tillgångar och skulder. Det fortsatta arbetet ska bland annat klarlägga vilka tillgångar som finns och hur fordringsägarnas krav ska behandlas.\n\n## Bakgrunden enligt bolaget\n\nI ansökan uppgav Clean Motions styrelse att arbetet med att säkra fortsatt finansiering inte lett till någon lösning. Bolaget tillverkade och sålde elfordon och var noterat på Nasdaq First North Growth Market.\n\nKonkursbeslutet innebär att verksamheten hanteras enligt konkursförfarandet. Det säger inte i sig hur mycket borgenärer kan få tillbaka eller om delar av verksamheten kan få en ny ägare.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T11:08:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/factory-line.jpg', coverCaption: illustration('Remy Gieling', 'Bilden visar inte Clean Motions produktion.'),
    tags: ['Clean Motion', 'Konkurs', 'Elfordon', 'Företag'],
    seoDescription: 'Göteborgs tingsrätt har försatt elfordonsbolaget Clean Motion i konkurs efter bolagets ansökan.',
    isWire: true,
    sources: [{ label: 'Clean Motion: bolaget försatt i konkurs', url: 'https://news.cision.com/se/clean-motion-ab/r/clean-motion-ab-forsatt-i-konkurs%2Cc4432597' }],
  },
  {
    id: 'news-sectra-ai-reporting-prototype-2026',
    slug: 'sectra-visar-ai-prototyp-for-granskning-av-radiologisvar',
    title: 'Sectra visar AI-prototyp för granskning av radiologisvar',
    ingress: 'Forskningsprototypen ska låta radiologer granska AI-genererade utkast i samma arbetsflöde. Den är inte tillgänglig för klinisk användning.',
    body: `Medicinteknikbolaget Sectra har visat en forskningsprototyp där radiologer kan granska och redigera AI-genererade utkast till fynd i bilddiagnostik. Funktionen demonstrerades i anslutning till den internationella radiologimässan RSNA 2026.\n\nEnligt Sectra ska systemet göra skillnaden mellan modellens utkast och radiologens ändringar tydlig. Radiologen ska kunna navigera mellan bilderna och texten för att kontrollera att beskrivningen stämmer.\n\n## Fortfarande forskning\n\nSectra betonar att prototypen inte är kommersiellt tillgänglig. Modellen som visades är inte godkänd för klinisk användning; sådan användning skulle kräva tillämpliga regulatoriska godkännanden och validering.\n\nNyheten handlar därför om ett utvecklingsspår, inte en produkt som sjukhus kan börja använda i vården i dag. All klinisk bedömning skulle enligt bolaget fortfarande ligga hos radiologen.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T15:35:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/laboratory-engineer.jpg', coverCaption: illustration('ThisisEngineering', 'Bilden visar inte Sectras prototyp eller en klinisk undersökning.'),
    tags: ['Sectra', 'AI', 'Medtech', 'Radiologi'],
    seoDescription: 'Sectra har visat en forskningsprototyp för granskning av AI-utkast i radiologers arbetsflöde. Den är ännu inte kliniskt godkänd.',
    isWire: true,
    sources: [{ label: 'Sectra: prototyp för AI-utkast i Sectra Reporting', url: 'https://news.cision.com/se/sectra/r/sectra-visar-bildkopplad-granskning-av-ai-utkast-i-sectra-reporting-for-effektivare-arbetsfloden%2Cc4432271' }],
  },
  {
    id: 'news-new-company-registrations-nov-2026',
    slug: 'fler-nya-aktiebolag-registrerades-i-november',
    title: 'Nyföretagandet ökade i november när konkurserna blev färre',
    ingress: 'Breakit rapporterar, med hänvisning till Creditsafe, att 6 065 nya aktiebolag registrerades under månaden och att konkurserna minskade jämfört med året före.',
    body: `I november registrerades 6 065 nya aktiebolag i Sverige, en ökning med fyra procent jämfört med november 2025. Samtidigt gick 836 aktiebolag i konkurs, tio procent färre än samma månad i fjol. Siffrorna kommer från Creditsafe och har rapporterats av Breakit.\n\nFör hela året fram till och med november redovisade Creditsafe 8 575 konkurser, en minskning med sju procent från motsvarande period året före. Antalet konkurser bland företag varierar mellan branscher och månader, så en enskild månads uppgång eller nedgång behöver läsas tillsammans med den längre utvecklingen.\n\n## Registrering är inte samma sak som aktiv verksamhet\n\nAntalet nya aktiebolag visar registreringar, inte hur många företag som hunnit få kunder, anställda eller intäkter. På samma sätt beskriver konkursstatistiken juridiska beslut och inte hela bilden av företag som avvecklas på andra sätt.\n\nStatistiken återges här med Creditsafe som ursprunglig källa enligt Breakits rapportering.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T07:21:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte några av de nyregistrerade företagen.'),
    tags: ['Nya företag', 'Aktiebolag', 'Konkurser', 'Creditsafe'],
    seoDescription: '6 065 nya aktiebolag registrerades i november och konkurserna var färre än ett år tidigare, enligt Creditsafe via Breakit.',
    isWire: true,
    sources: [{ label: 'Breakit: konkurserna minskar och nyföretagandet ökar', url: 'https://www.breakit.se/artikel/48174/konkurserna-fortsatter-minska-lagsta-nivan-pa-fyra-ar' }],
  },
  {
    id: 'news-sse-business-lab-startups-2026',
    slug: 'sex-nya-startups-tas-in-i-sse-business-lab',
    title: 'Sex nya startups tas in i SSE Business Labs höstprogram',
    ingress: 'Årets kull utvecklar bland annat verktyg inom försäkring, fabrikssystem, bokföring och digital identitet, enligt Breakit.',
    body: `SSE Business Lab vid Handelshögskolan i Stockholm har tagit in sex bolag i sitt höstprogram. Breakit rapporterar att gruppen bland annat innehåller företag som utvecklar AI-stöd för försäkring, kopplingar mellan fabriksmaskiner och affärssystem samt digitalt skydd för identiteter.\n\nEtt av bolagen arbetar med ett eget redovisningssystem och testar det i en mindre bokföringsverksamhet. Ett annat utvecklar ett verktyg för att hjälpa människor att dokumentera livsberättelser. Inkubatorn tog enligt artikeln in över 360 bolag sedan starten 2001.\n\n## Från branschproblem till produkt\n\nFlera av idéerna kommer från grundarnas tidigare erfarenheter i de branscher där de vill sälja. Det kan ge en tydlig bild av kundernas problem, men säger ännu inget om bolagens framtida försäljning eller lönsamhet.\n\nArtikeln bygger på Breakits rapportering om höstens kull. Ett av de sex bolagen var inte namngivet i den publicerade artikeln.`,
    category: 'foretagande', articleType: 'news', author: editor,
    publishedAt: '2026-10-27T15:49:00+02:00', readingTimeMinutes: 2,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Bilden visar inte bolagen i SSE Business Labs program.'),
    tags: ['Startups', 'SSE Business Lab', 'AI', 'Entreprenörskap'],
    seoDescription: 'SSE Business Lab har tagit in sex nya bolag, med idéer inom bland annat försäkring, industri och bokföring.',
    isWire: true,
    sources: [{ label: 'Breakit: sex nya bolag till SSE Business Lab', url: 'https://www.breakit.se/artikel/47848/sex-nya-bolag-till-startupfabriken-sse-business-lab' }],
  },
  {
    id: 'news-green-sm-stockholm-entry-2026',
    slug: 'green-sm-forbereder-taxilansering-i-stockholm',
    title: 'Green SM förbereder taxilansering i Stockholm',
    ingress: 'Den vietnamesiska mobilitetsaktören planerar att etablera sig på marknaden med en egen fordonsflotta. Breakit har granskat upplägget inför starten.',
    body: `Det vietnamesiska bolaget Green SM förbereder en lansering i Stockholms taximarknad. Breakit rapporterade i november, med hänvisning till uppgifter från bland annat Dagens Nyheter och Aftonbladet, att bolaget hade fordon placerade i Rosersberg och tillstånd för taxiverksamhet i Sverige.\n\nGreen SM:s modell skiljer sig från plattformar där enskilda förare använder egna bilar. Enligt Breakits genomgång ska bolaget äga fordonen och rekrytera förare med grundlön och bonus. Exakta villkor och tidpunkt för full drift behöver bekräftas av bolaget.\n\n## En ny aktör i en konkurrensutsatt marknad\n\nEn etablering med en större flotta kan påverka priser och konkurrens, men det går inte att avgöra marknadseffekten innan tjänsten är igång. Uppgifter om antal fordon och tillstånd i denna artikel återges från Breakits rapportering och de källor som den hänvisar till.\n\nDetta är en förhandsbild av en planerad etablering, inte en utvärdering av bolagets faktiska drift eller ekonomi i Sverige.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-09T15:45:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Bilden visar inte Green SM eller dess fordon.'),
    tags: ['Green SM', 'Taxi', 'Stockholm', 'Mobilitet'],
    seoDescription: 'Green SM förbereder en etablering i Stockholm. Uppgifterna om flottan och affärsmodellen bygger på Breakits rapportering.',
    isWire: true,
    sources: [{ label: 'Breakit: Green SM förbereder etablering i Stockholm', url: 'https://www.breakit.se/artikel/47973/uber-och-bolts-nya-utmanare-rullar-in-i-stockholm-har-ar-allt-vi-vet-om-green-sm' }],
  },
  {
    id: 'news-acast-libsyn-acquisition-2026',
    slug: 'acast-koper-podcastplattformen-libsyn-for-en-miljard',
    title: 'Acast köper Libsyn för drygt en miljard kronor',
    ingress: 'Det svenska poddbolaget vill stärka sin position i USA genom köpet av en amerikansk värdtjänst för poddar.',
    body: `Acast har ingått avtal om att förvärva amerikanska Liberated Syndication, som driver podcastplattformen Libsyn. Företagsvärdet anges till 103 miljoner dollar, motsvarande cirka 1,06 miljarder kronor, på kassa- och skuldfri basis.\n\nLibsyn erbjuder hosting åt fler än 60 000 poddar. Acast uppger att bolaget hade en nettoomsättning på omkring 75,9 miljoner dollar och justerad EBITDA på cirka 7 miljoner dollar under tolvmånadersperioden till september 2026.\n\n## Större andel av den nordamerikanska marknaden\n\nAcast räknar med att Nordamerika ska stå för mer än hälften av koncernens nettoomsättning efter ett genomfört förvärv. Affären är villkorad och väntas slutföras under fjärde kvartalet 2026, enligt bolagets besked.\n\nBeloppen och prognosen kommer från Acast. De beskriver bolagets plan och är inte en garanti för hur verksamheten utvecklas efter ett eventuellt tillträde.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T00:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Bilden visar inte Acast eller Libsyn.'),
    tags: ['Acast', 'Poddar', 'USA', 'Förvärv'],
    seoDescription: 'Acast har avtalat om att köpa podcastplattformen Libsyn för ett företagsvärde på cirka 1,06 miljarder kronor.',
    isWire: true,
    sources: [{ label: 'Acast: förvärvar podcastpionjären Libsyn', url: 'https://www.acast.com/sv/press-room/acast-to-acquire-podcast-pioneer-libsyn-creating-the-largest-pure-play-podcasting-company-in-the-us' }],
  },
  {
    id: 'news-exsitec-control-edge-transfer-2026',
    slug: 'exsitec-tar-over-vismas-control-edge-verksamhet',
    title: 'Exsitec tar över Vismas Control Edge-verksamhet i Sverige',
    ingress: 'Nästan 30 personer inom leverans, support och försäljning följer med affärsenheten. Visma behåller ansvar för produktutveckling och drift.',
    body: `Exsitec har tillträtt den svenska affärsenheten för Control Edge från Visma Software Nordic. Nästan 30 medarbetare inom försäljning, leverans och support går över till Exsitec, enligt bolagens besked den 1 december.\n\nVisma behåller licensavtalen med kunderna och fortsätter ansvara för andra linjens support, drift och vidareutveckling av programvaran. Exsitec ska sälja, leverera och ge förstalinjesupport för Control Edge i Sverige.\n\n## Fördelning av ansvar\n\nÖvergången delar upp kundnära arbete och produktansvar mellan två bolag. Exsitec har arbetat med systemet sedan 2022 och uppger att affären ska göra det möjligt att utveckla erbjudandet vidare med den nya gruppen.\n\nKöpeskilling har inte offentliggjorts. Uppgifterna om överlåtelsen och ansvarsfördelningen kommer från Exsitec.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T16:30:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte Exsitec eller Visma.'),
    tags: ['Exsitec', 'Visma', 'Affärssystem', 'Förvärv'],
    seoDescription: 'Exsitec har tagit över den svenska kundnära verksamheten för Control Edge från Visma Software Nordic.',
    isWire: true,
    sources: [{ label: 'Exsitec: har tillträtt Control Edge-verksamheten', url: 'https://mfn.se/a/exsitec-holding/exsitec-holding-ab-publ-exsitec-har-tilltratt-visma-software-ab-s-affarsenhet-for-control-edge.iframe' }],
  },
  {
    id: 'news-volvo-trucks-france-dealer-2026',
    slug: 'volvo-lastvagnar-koper-fransk-aterforsaljare',
    title: 'Volvo Lastvagnar köper återförsäljare med fyra anläggningar i Frankrike',
    ingress: 'Förvärvet av Groupe Arrouzé är ett första steg mot ett större helägt återförsäljarnätverk i Europa, enligt Volvo.',
    body: `Volvo Lastvagnar har avtalat om att förvärva Groupe Arrouzé, en fransk sälj- och serviceverksamhet för lastbilar. Företaget driver fyra anläggningar i sydvästra Frankrike.\n\nVolvo beskriver köpet som ett första steg i en strategi för att öka andelen helägda återförsäljare på europeiska marknader. Enligt bolaget ska nätverket stärka stödet till befintliga kunder och göra det lättare att nå nya.\n\n## Begränsad finansiell påverkan enligt Volvo\n\nLastbilstillverkaren uppger att förvärvet inte väntas få någon väsentlig påverkan på Volvokoncernens finansiella ställning. Köpeskilling och planerat tillträdesdatum framgår inte av pressmeddelandet.\n\nGroupe Arrouzé säljer och servar lastbilar. Affären gäller därmed kundnära verksamhet och serviceinfrastruktur snarare än en tillverkare.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Bilden visar inte Volvo eller Groupe Arrouzé.'),
    tags: ['Volvo Lastvagnar', 'Frankrike', 'Lastbilar', 'Förvärv'],
    seoDescription: 'Volvo Lastvagnar har avtalat om att köpa Groupe Arrouzé med fyra sälj- och serviceanläggningar i Frankrike.',
    isWire: true,
    sources: [{ label: 'Volvo Lastvagnar: förvärvar Groupe Arrouzé', url: 'https://news.cision.com/se/volvo-trucks/r/volvo-lastvagnar-forvarvar-aterforsaljare-i-frankrike%2Cc4432189' }],
  },
  {
    id: 'news-nordec-aitik-industrial-buildings-2026',
    slug: 'nordec-bygger-industribyggnader-vid-aitikgruvan',
    title: 'Nordec får uppdrag vid Aitikgruvan i Gällivare',
    ingress: 'Tre avtal gäller stommar och väggar till verkstad, lager och personalbyggnad i Bolidens industriområde.',
    body: `Nordec har tecknat tre avtal med Nåiden Bygg om konstruktioner till nya industribyggnader vid Aitikgruvan utanför Gällivare. Uppdraget omfattar en verkstad med kontor, en lagerbyggnad och en personalbyggnad.\n\nDen största byggnaden blir cirka 6 400 kvadratmeter och ska samla funktioner för gruvans drift och underhåll. Nordecs del omfattar tillverkning och montering av stålkonstruktioner, prefabricerade betongdelar, väggpaneler och trappor.\n\n## En del av ett nytt industriområde\n\nByggnaderna ingår i utvecklingen av Aitik Centralt Industriområde, som ska ersätta det befintliga industriområdet. Nordec har inte offentliggjort något kontraktsvärde i det publicerade meddelandet.\n\nProjektet kopplar samman bygg- och industrileverantörer i en större investering kring en av Sveriges gruvor. Uppgifterna om omfattning kommer från Nordec.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-12-03T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/factory-line.jpg', coverCaption: illustration('Remy Gieling', 'Bilden visar inte Aitikgruvan eller byggprojektet.'),
    tags: ['Nordec', 'Gällivare', 'Gruvindustri', 'Bygg'],
    seoDescription: 'Nordec har fått tre byggavtal för industribyggnader vid Bolidens Aitikgruva i Gällivare.',
    isWire: true,
    sources: [{ label: 'Nordec: avtal om industribyggnader vid Aitikgruvan', url: 'https://news.cision.com/se/nordec-group-oy/r/nordec-tecknar-avtal-om-industribyggnader-vid-sveriges-storsta-koppardagbrott%2Cc4431939' }],
  },
  {
    id: 'news-advenica-cyber-order-2026',
    slug: 'advenica-far-cybersakerhetsorder-pa-21-miljoner',
    title: 'Advenica får myndighetsorder på 2,1 miljoner kronor',
    ingress: 'Ordern gäller datadioder och treåriga underhålls- och supportavtal för en nordeuropeisk kund.',
    body: `Malmöbaserade Advenica har fått en order värd 2,1 miljoner kronor från en nordeuropeisk myndighetskund. Affären gäller datadioder, hårdvara för enkelriktad dataöverföring mellan system, samt underhåll och support.\n\nEn del av avtalet gäller produkter för omgående leverans. Underhålls- och supportavtalen börjar enligt bolaget gälla 2027 och omfattar både den nya ordern och tidigare sålda produkter. Kunden namnges inte.\n\n## Säkerhetsprodukter och service\n\nOrdern kombinerar en produktleverans med löpande serviceavtal. Det är ett enskilt kundbesked och säger inte hur stor andel av Advenicas totala försäljning som kommer från återkommande support.\n\nUppgifterna om ordervärde, omfattning och tidplan kommer från Advenica.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-12-02T13:05:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/laboratory-engineer.jpg', coverCaption: illustration('ThisisEngineering', 'Bilden visar inte Advenicas produkter eller kundens system.'),
    tags: ['Advenica', 'Cybersäkerhet', 'Myndigheter', 'Malmö'],
    seoDescription: 'Advenica har fått en order på 2,1 miljoner kronor för datadioder och support från en nordeuropeisk myndighetskund.',
    isWire: true,
    sources: [{ label: 'Advenica: order på 2,1 MSEK från myndighetskund', url: 'https://ir.advenica.com/press-media/advenica-vinner-affar-vard-2-1-msek-fran-nordeuropeisk-myndighet/' }],
  },
  {
    id: 'news-vattenfall-uppsala-grid-investments-2026',
    slug: 'vattenfall-planerar-39-miljarder-i-elnatsinvesteringar-i-uppsala-lan',
    title: 'Vattenfall planerar investeringar på 3,9 miljarder i Uppsala läns elnät',
    ingress: 'Planen för 2026–2029 omfattar förstärkningar, vädersäkring och nya stationer när elbehovet i regionen ökar.',
    body: `Vattenfall Eldistribution planerar att investera drygt 3,9 miljarder kronor i elnätet i Uppsala län mellan 2026 och 2029. Av beloppet ska närmare 2,3 miljarder gå till lokalnätet och drygt 1,6 miljarder till regionnätet, enligt bolaget.\n\nPlanen omfattar bland annat nya stationer och ledningar, modernisering av äldre anläggningar och åtgärder för att göra nätet mer tåligt mot väder. Vattenfall kopplar investeringsbehovet till regionens tillväxt och ökad elanvändning från bostäder, verksamheter och elektrifierade transporter.\n\n## En plan över fyra år\n\nBolaget uppger att omkring 2,2 miljarder kronor investerades i länets elnät under perioden 2022–2025. Den nya summan är en planerad investeringsnivå; utfallet kan förändras när projekt och behov utvecklas.\n\nElnätsinvesteringar är en del av den infrastruktur som krävs för att ansluta nya företag och öka kapaciteten i regionen.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-19T07:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/wind-turbine-blue.jpg', coverCaption: illustration('Jesse Barker', 'Bilden visar inte elnätet i Uppsala län.'),
    tags: ['Vattenfall', 'Uppsala län', 'Elnät', 'Energi'],
    seoDescription: 'Vattenfall Eldistribution planerar investeringar på drygt 3,9 miljarder kronor i elnätet i Uppsala län 2026–2029.',
    isWire: true,
    sources: [{ label: 'Vattenfall: elnätsinvesteringar i Uppsala län', url: 'https://news.cision.com/se/vattenfall-eldistribution-ab/r/3-9-miljarder-for-ett-robustare-elnat-nar-uppsala-lan-vaxer%2Cc4426557' }],
  },
  {
    id: 'news-skf-vertevo-listed-2026',
    slug: 'skf-vertevo-noteras-pa-stockholmsborsen',
    title: 'SKF Vertevo börjar handlas som självständigt bolag på Nasdaq Stockholm',
    ingress: 'Noteringen fullbordar separationen från SKF och ger fordonsverksamheten ett eget börsbolag.',
    body: `Aktierna i SKF Vertevo började handlas på Nasdaq Stockholm den 1 december. Noteringen följer på separationen från kullagerkoncernen SKF och gör fordonsverksamheten till ett självständigt börsbolag.\n\nSKF Vertevo levererar kundanpassade fordonslager och relaterade produkter för bland annat personbilar, kommersiella fordon och eftermarknaden. Bolaget beskriver sin nya status som en möjlighet att fokusera tydligare på fordonsindustrin.\n\n## Börsnotering efter avknoppning\n\nNär ett bolag knoppas av delas ägandet från moderbolaget enligt de beslutade villkoren, varefter aktien kan handlas separat. SKF hade tidigare kommunicerat utdelning av aktierna till sina aktieägare och ett planerat första handelsdatum.\n\nNoteringen i sig säger inget om aktiens framtida utveckling. Uppgifterna om verksamheten och handelsstarten kommer från SKF.`,
    category: 'ekonomi-politik', articleType: 'news', author: editor,
    publishedAt: '2026-12-01T09:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/industrial-machinery.jpg', coverCaption: illustration('xing bowen', 'Bilden visar inte SKF Vertevos produkter.'),
    tags: ['SKF Vertevo', 'Börsen', 'Avknoppning', 'Fordonsindustri'],
    seoDescription: 'SKF Vertevo började handlas på Nasdaq Stockholm den 1 december efter separationen från SKF.',
    isWire: true,
    sources: [{ label: 'SKF: handeln i SKF Vertevo inleds', url: 'https://news.cision.com/se/skf/r/idag-inleds-handeln-i-skf-vertevos-aktier-pa-nasdaq-stockholm%2Cc4431249' }],
  },
  {
    id: 'news-twinfinity-new-owner-2026',
    slug: 'proptechbolaget-twinfinity-far-ny-agare-efter-sweco',
    title: 'Sweco säljer proptechbolaget Twinfinity till TSS',
    ingress: 'Twinfinity utvecklar en plattform för fastighetsinformation. Bolaget ska fortsätta under eget namn och med samma organisation, enligt beskedet.',
    body: `Mjukvarukoncernen Total Specific Solutions, TSS, har förvärvat det svenska proptechbolaget Twinfinity från Sweco. Twinfinity utvecklar en plattform där fastighetsägare kan samla ritningar, dokument och information om byggnader och tekniska komponenter.\n\nTwinfinity uppger att verksamheten fortsätter självständigt under eget varumärke och med samma produkter och kontaktvägar. Det innebär enligt bolaget inga förändringar i det dagliga samarbetet med kunderna.\n\n## Ägarbyte inom fastighetsteknik\n\nTSS beskriver sin inriktning som långsiktig utveckling av specialiserade mjukvarubolag. Twinfinity säger att ägaren ska ge stöd i att vidareutveckla plattformen, bland annat med sikte på att göra fastighetsinformation mer tillgänglig för andra system.\n\nKöpeskilling och finansiella villkor har inte offentliggjorts. Uppgifterna kommer från Twinfinitys meddelande om affären.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-11-02T15:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Bilden visar inte Twinfinity eller Sweco.'),
    tags: ['Twinfinity', 'Sweco', 'Proptech', 'Förvärv'],
    seoDescription: 'TSS har förvärvat Twinfinity från Sweco. Proptechbolaget ska fortsätta under eget namn och med samma organisation.',
    isWire: true,
    sources: [{ label: 'Twinfinity: ny ägare efter förvärv från Sweco', url: 'https://news.cision.com/se/twinfinity-ab/r/twinfinity-far-ny-agare-nar-tss-forvarvar-bolaget-fran-sweco%2Cc4418700' }],
  },
  {
    id: 'news-scandic-dalata-completion-2026',
    slug: 'scandic-slutfor-kop-av-dalatas-hotellverksamhet',
    title: 'Scandic slutför köpet av Dalatas hotellverksamhet',
    ingress: 'Affären omfattar 57 hotell och cirka 12 500 rum i Irland och Storbritannien. Köpeskillingen uppgår till 500 miljoner euro.',
    body: `Scandic Hotels Group har slutfört förvärvet av Dalata Hotel Groups hotellverksamhet. Portföljen omfattar 57 hotell med cirka 12 500 rum samt en pipeline med ytterligare omkring 1 600 rum.\n\nScandic uppger att köpeskillingen var 500 miljoner euro på kassa- och skuldfri basis. Verksamheten konsolideras från den 2 november i segmentet Övriga Europa. I köpet ingår bland annat hotellvarumärkena Clayton Hotels och Maldron Hotels.\n\n## Större europeisk närvaro\n\nFörvärvet stärker Scandics närvaro i Irland och Storbritannien. Bolaget säger att det får en bredare europeisk hotellplattform, men den faktiska ekonomiska effekten behöver följas i kommande rapporter.\n\nAffären finansierades med likvida medel och lånefaciliteter enligt Scandic.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-02T15:10:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/stockholm-old-town.jpg', coverCaption: illustration('Keisha Østergaard', 'Bilden visar inte något hotell i Dalatas portfölj.'),
    tags: ['Scandic', 'Hotell', 'Förvärv', 'Europa'],
    seoDescription: 'Scandic har slutfört köpet av Dalatas hotellverksamhet, som omfattar 57 hotell och cirka 12 500 rum.',
    isWire: true,
    sources: [{ label: 'Scandic: slutför förvärvet av Dalatas hotellverksamhet', url: 'https://news.cision.com/se/scandic-hotels-group-ab/r/scandic-hotels-group-slutfor-forvarvet-av-dalatas-hotellverksamhet%2Cc4418777' }],
  },
  {
    id: 'news-coop-cibus-store-properties-2026',
    slug: 'coop-vast-saljer-13-butiksfastigheter-till-cibus',
    title: 'Coop Väst säljer 13 butiksfastigheter till Cibus',
    ingress: 'Butikerna fortsätter drivas av Coop med långsiktiga hyresavtal. Fastigheterna värderas till 396 miljoner kronor.',
    body: `Coop Väst och fastighetsbolaget Cibus har kommit överens om att Cibus tar över ägandet av 13 Coop-fastigheter i Bohuslän, Dalsland och Trollhättan. Coop fortsätter driva butikerna och tecknar långsiktiga hyresavtal.\n\nÖverenskommelsen omfattar också förlängda hyresavtal för 17 andra Coop-butiker där Cibus redan är hyresvärd. Tillsammans berör upplägget 30 butikslägen. Fastigheterna i den nya försäljningen värderas till 396 miljoner kronor, enligt parterna.\n\n## Kapital till kärnverksamheten\n\nCoop Väst uppger att försäljningen frigör kapital som tidigare varit bundet i fastigheter. Efter affären äger föreningen fortfarande 41 butiksfastigheter.\n\nAffären väntades genomföras under fjärde kvartalet 2026. Pressmeddelandet ger inte mer detaljer om hyresnivåerna.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-16T14:56:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/small-shop.jpg', coverCaption: illustration('Zhen Yao', 'Bilden visar inte någon av de berörda Coop-butikerna.'),
    tags: ['Coop Väst', 'Cibus', 'Fastigheter', 'Detaljhandel'],
    seoDescription: 'Coop Väst säljer 13 butiksfastigheter till Cibus och fortsätter driva butikerna som hyresgäst.',
    isWire: true,
    sources: [{ label: 'Coop Väst och Cibus: överenskommelse om 30 butikslägen', url: 'https://news.cision.com/se/keelion-law-advokatbyra-ab/r/coop-vast-och-cibus-satsar-langsiktigt-pa-30-butiker-i-vastsverige%2Cc4425124' }],
  },
  {
    id: 'news-mybeat-onemobile-acquisition-2026',
    slug: 'my-beat-avtalar-om-kop-av-mobiloperatorn-one-mobile',
    title: 'My Beat avtalar om att köpa mobiloperatören ONE Mobile',
    ingress: 'Avtalet kan tillföra cirka sex miljoner kronor i årliga återkommande intäkter. Köpeskillingen består av kontanter och aktier.',
    body: `My Beat har ingått avtal om att köpa samtliga aktier i 1 Telecom & Systems Sverige, som säljer mobilabonnemang under varumärket ONE Mobile. Bolaget uppger att verksamheten har omkring sex miljoner kronor i årliga återkommande intäkter.\n\nDen fasta köpeskillingen är fyra miljoner kronor, varav 1,5 miljoner betalas kontant och resten med aktier. Därutöver kan en prestationsbaserad tilläggsköpeskilling på upp till fyra miljoner kronor utgå.\n\n## Tillträdet hade villkor\n\nVid offentliggörandet i november var affären villkorad av godkännande från nätleverantören och planerat tillträde omkring den 20 november. My Beat beskrev bolaget som lönsamt och lyfte fram dess försäljningsorganisation och kundservice.\n\nIntäktsnivån är beräknad från ONE Mobiles då aktuella månadsintäkter, inte en prognos för framtida utfall. Artikeln återger köparens uppgifter.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-12T18:56:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-collaboration.jpg', coverCaption: illustration('Vitaly Gariev', 'Bilden visar inte My Beat eller ONE Mobile.'),
    tags: ['My Beat', 'ONE Mobile', 'Telekom', 'Förvärv'],
    seoDescription: 'My Beat har avtalat om att köpa ONE Mobile, en svensk mobiloperatör med cirka sex miljoner kronor i årliga återkommande intäkter enligt köparen.',
    isWire: true,
    sources: [{ label: 'My Beat: avtal om förvärv av ONE Mobile', url: 'https://news.cision.com/se/my-beat-ab/r/my-beat-forvarvar-lonsamma-one-mobile---starker-tillvaxtkapaciteten-och-tillfor-cirka-6-msek-i-arlig%2Cc4423942' }],
  },
  {
    id: 'news-ourliving-boappa-projects-2026',
    slug: 'ourliving-far-boappa-uppdrag-i-tva-bostadsprojekt',
    title: 'OurLiving får Boappa-uppdrag i två nya bostadsprojekt',
    ingress: 'Plattformen ska användas från projektering och byggnation till överlämning och förvaltning av bostadsrättsföreningar.',
    body: `OurLiving har fått uppdrag att leverera sin boendeplattform Boappa till två bostadsutvecklingsprojekt. Företaget säger att plattformen kan användas för dokumentation och kommunikation under byggtiden och sedan fortsätta användas av bostadsrättsföreningen.\n\nBolaget uppskattade i november att det skulle hantera omkring 30–35 nyproduktionsprojekt under 2026, med i genomsnitt 35 lägenheter per projekt. Det är en prognos från företaget och projekten befinner sig i olika skeden.\n\n## Digital dokumentation från start\n\nBoappa används bland annat för att samla ritningar, garantier och skötselinstruktioner samt för kommunikation med bostadsköpare. OurLiving lyfter fram att informationen kan finnas kvar när byggherren lämnar över till föreningens styrelse.\n\nKöparna och den planerade intäkten från de två nya uppdragen namnges inte. Uppgifterna kommer från OurLiving.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-11-02T14:25:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/office-team-laptop.jpg', coverCaption: illustration('Cherrydeck', 'Bilden visar inte OurLiving eller något av bostadsprojekten.'),
    tags: ['OurLiving', 'Boappa', 'Proptech', 'Bostadsutveckling'],
    seoDescription: 'OurLiving har fått två uppdrag för boendeplattformen Boappa i nyproduktionsprojekt.',
    isWire: true,
    sources: [{ label: 'OurLiving: två nya nyproduktionsprojekt', url: 'https://news.cision.com/se/ourliving-ab/r/ourliving-vinner-ytterligare-tva-nyproduktionsprojekt---starker-positionen-pa-en-marknad-i-aterhamtn%2Cc4418657' }],
  },
  {
    id: 'news-volvo-culina-truck-order-2026',
    slug: 'volvo-lastvagnar-far-order-pa-1051-lastbilar-i-storbritannien',
    title: 'Volvo Lastvagnar får order på 1 051 lastbilar från brittiska Culina',
    ingress: 'Leveranserna ska ske i tre omgångar och alla fordon väntas vara i trafik senast under andra kvartalet 2027.',
    body: `Volvo Lastvagnar har fått en order på 1 051 FH Aero-lastbilar från det brittiska logistikbolaget Culina. Enligt Volvo är det Culinas största beställning hittills från tillverkaren.\n\nCulina köpte 134 FH Aero-lastbilar 2024 och hänvisar till tidigare erfarenheter av bränsleekonomin. De nya dragbilarna ska levereras i tre omgångar och vara i trafik senast under andra kvartalet 2027.\n\n## En stor flottinvestering\n\nCulina arbetar med bland annat kyl- och färskvarulogistik, transporter och kontraktspackning. Företaget har enligt Volvo en flotta med fler än 2 400 lastbilar.\n\nOrdervärdet har inte offentliggjorts. Uppgifterna om volym och leveransplan kommer från Volvo Lastvagnar.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-25T09:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/delivery-logistics.jpg', coverCaption: illustration('Georgi Kalaydzhiev', 'Bilden visar inte Culinas fordon.'),
    tags: ['Volvo Lastvagnar', 'Culina', 'Logistik', 'Order'],
    seoDescription: 'Culina har beställt 1 051 Volvo FH Aero-lastbilar. Leveranserna ska vara klara senast andra kvartalet 2027.',
    isWire: true,
    sources: [{ label: 'Volvo Lastvagnar: rekordorder från Culina', url: 'https://news.cision.com/se/volvo-trucks/r/volvo-lastvagnar-tar-rekordorder-i-storbritannien%2Cc4428805' }],
  },
  {
    id: 'news-aralyth-letter-of-intent-2026',
    slug: 'stockholm-treasury-overvager-kopa-edge-ai-bolaget-aralyth',
    title: 'Stockholm Treasury vill köpa resterande del av edge-AI-bolaget Aralyth',
    ingress: 'Parterna har undertecknat en avsiktsförklaring, men inget bindande aktieöverlåtelseavtal fanns när beskedet lämnades.',
    body: `Stockholm Treasury har ingått en avsiktsförklaring om att köpa de återstående 95 procenten av Aralyth. Investmentbolaget ägde sedan tidigare fem procent. Aralyth utvecklar edge-AI-system för försvar och säkerhet och har även en IT-konsultverksamhet, enligt beskedet.\n\nKöpeskillingen skulle betalas med nyemitterade aktier i Stockholm Treasury. Avsiktsförklaringen var villkorad av bland annat due diligence, myndighetsprövning och ett slutligt avtal.\n\n## Inte ett genomfört förvärv\n\nBolaget betonade att avsiktsförklaringen inte i sig innebar en bindande aktieöverlåtelse. Planer om ägarförändring och möjlig framtida särnotering var därför villkorade och kunde ändras.\n\nArtikeln återger läget när avsiktsförklaringen offentliggjordes den 2 november 2026. Senare besked behöver följas för att fastställa om affären slutförts.`,
    category: 'tech-innovation', articleType: 'news', author: editor,
    publishedAt: '2026-11-02T08:00:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/laboratory-engineer.jpg', coverCaption: illustration('ThisisEngineering', 'Bilden visar inte Aralyths teknik.'),
    tags: ['Aralyth', 'Stockholm Treasury', 'AI', 'Försvarsteknik'],
    seoDescription: 'Stockholm Treasury offentliggjorde en icke bindande avsiktsförklaring om att köpa resterande 95 procent av Aralyth.',
    isWire: true,
    sources: [{ label: 'Stockholm Treasury: avsiktsförklaring om Aralyth', url: 'https://news.cision.com/se/stockholm-treasury/r/stockholm-treasury-ingar-avsiktsforklaring-om-forvarv-av-resterande-95---i-edge-ai-bolaget-aralyth%2Cc4418218' }],
  },
  {
    id: 'news-vattenfall-vasternorrland-grid-2026',
    slug: 'vattenfall-planerar-narmare-en-miljard-till-elnatet-i-vasternorrland',
    title: 'Vattenfall planerar närmare en miljard till elnätet i Västernorrland',
    ingress: 'Investeringarna ska genomföras mellan 2026 och 2029 och omfatta modernisering och förstärkt kapacitet.',
    body: `Vattenfall Eldistribution planerar att investera 974 miljoner kronor i elnätet i Västernorrland under perioden 2026–2029. Företaget säger att satsningen ska modernisera nätet, öka kapaciteten och göra leveranserna mer motståndskraftiga mot väder och störningar.\n\nArbetet omfattar bland annat förnyelse av ledningar och stationer samt åtgärder för att kunna hitta och hantera fel snabbare. Vattenfall kopplar satsningen till samhällets växande elbehov och elektrifiering.\n\n## Flerårig plan\n\nBeloppet är en planerad investeringsnivå över fyra år, inte ett redan genomfört utlägg. Tidplan och projekt kan förändras när behoven och förutsättningarna utvecklas.\n\nVattenfall Eldistribution ansvarar för nätet som levererar el till hushåll och företag i området. Uppgifterna kommer från bolagets pressmeddelande.`,
    category: 'naringsliv', articleType: 'news', author: editor,
    publishedAt: '2026-11-18T07:15:00+01:00', readingTimeMinutes: 2,
    coverImage: '/images/wind-turbine-blue.jpg', coverCaption: illustration('Jesse Barker', 'Bilden visar inte elnätet i Västernorrland.'),
    tags: ['Vattenfall', 'Västernorrland', 'Elnät', 'Energi'],
    seoDescription: 'Vattenfall Eldistribution planerar att investera 974 miljoner kronor i elnätet i Västernorrland 2026–2029.',
    isWire: true,
    sources: [{ label: 'Vattenfall: investeringar i elnätet i Västernorrland', url: 'https://news.cision.com/se/vattenfall-eldistribution-ab/r/vattenfall-eldistribution-investerar-narmare-en-miljard-for-mer-robust-elnat-i-vasternorrland%2Cc4425802' }],
  },
];
