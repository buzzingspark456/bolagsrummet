import type { Article } from './types';

export const SEED_ARTICLES: Article[] = [
  // 1. HERO LEAD [Ekonomi & Politik]
  {
    id: 'art-1',
    slug: 'riksbankens-rantebesked-pressar-ner-lanekostnaderna',
    title: 'Riksbankens räntebesked lättar trycket på svenska småbolag: "Investeringarna kommer tillbaka"',
    ingress:
      'Lägre finansieringskostnader börjar nu synas i både företagslån och köpstarka hushållskassor. Flera branschorganisationer vittnar om att uppskjutna investeringar återigen skrivs in i budgeten för det kommande året.',
    category: 'ekonomi-politik',
    articleType: 'news',
    isLead: true,
    isWire: false,
    publishedAt: '2026-12-03T17:10:00+01:00',
    updatedAt: '2026-12-03T17:25:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/architecture-bank.jpg',
    coverCaption: 'Finanskvarteren i Stockholm. Lägre styrränta ger andrum för både belånade fastighetsbolag och växande industriföretag.',
    author: {
      name: 'Henrik Lindström',
      role: 'Chefredaktör',
      initials: 'HL',
      bio: 'Henrik Lindström är chefredaktör på Bolagsrummet och bevakar makroekonomi, räntepolitik och svenskt näringsliv.',
    },
    tags: ['Riksbanken', 'Styrränta', 'Företagslån', 'Konjunktur'],
    seoDescription:
      'Analys av Riksbankens senaste räntebesked och hur lägre räntor påverkar svenska småbolags investeringsvilja och lånekostnader.',
    body: `Efter flera år där höga finansieringskostnader och försiktiga konsumenter tvingat många svenska bolag till strikt kostnadskontroll finns nu tydliga tecken på ett skifte i näringslivet.

När styrräntan pressas nedåt sker en dubbel effekt för ägarledda företag. Dels sjunker räntekostnaderna för checkkrediter, maskininvesteringar och rörelselån. Dels frigörs köpkraft hos både hushåll och större industrikunder som återigen vågar lägga beställningar med längre horisont.

## Bygg, verkstad och B2B vädrar morgonluft

Bland de sektorer som snabbast märker förändringen syns maskintillverkare, teknikkonsulter och delar av bygg- och installationsbranschen där större beställare tidigare skjutit projekt på framtiden.

> "Förfrågningarna som låg frysta i våras börjar nu signeras. Samtidigt ser vi att företagen är betydligt mer disciplinerade kring likviditet än före räntechocken."

Enligt nya siffror från flera svenska affärsbanker har ansökningarna om gröna investeringslån och kapacitetsutbyggnad ökat markant under det fjärde kvartalet.

## Rådet från ekonomer: Stärk kassan först

Trots ljuspunkterna varnar flera företagsekonomer för att omedelbart dra på sig höga fasta kostnader. Marginaler i underleverantörsled är fortsatt pressade, och el- samt fraktpriser varierar kraftigt mellan regioner.

– Det klokaste ett bolag kan göra nu är att omförhandla befintliga krediter och säkerställa att faktureringsrutiner och kassaflöde sitter som berget innan man skalar upp personalstyrkan, säger chefsekonomen Eva Wallin till Bolagsrummet.`,
  },

  // 2. HERO SECONDARY 1 [Näringsliv]
  {
    id: 'art-2',
    slug: 'svensk-exportindustri-vaxlar-upp-i-tyskland-och-norden',
    title: 'Svensk exportindustri växlar upp när orderböckerna fylls i Tyskland och Norden',
    ingress:
      'Underleverantörer inom verkstad och automation i Småland och Västra Götaland rapporterar starkare efterfrågan inför våren. Svagare krona ger fortsatt draghjälp åt svenska exportbolag.',
    category: 'naringsliv',
    articleType: 'news',
    isSecondaryHero: true,
    isWire: false,
    publishedAt: '2026-12-03T15:50:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/industry-factory.jpg',
    coverCaption: 'Automatiserad produktion hos svenska verkstadsbolag drar nytta av stärkt europeisk industriefterfrågan.',
    author: {
      name: 'Johan Lindholm',
      role: 'Näringslivsreporter',
      initials: 'JL',
      bio: 'Johan Lindholm bevakar svensk tillverkningsindustri, exportmarknader och energi på Bolagsrummet.',
    },
    tags: ['Export', 'Industri', 'Kronkurs', 'Tillverkning'],
    seoDescription:
      'Svenska exportföretag och verkstadsindustrin ser växande orderböcker i Europa och Norden trots global osäkerhet.',
    body: `Den svenska exportmotorn visar oväntad styrka när flera medelstora industriföretag nu redovisar ökande orderingång från nyckelmarknader som Tyskland, Norge och Danmark.

Kombinationen av automatiserade fabriker, hög leveranssäkerhet och en fortsatt konkurrenskraftig svensk krona har gett svenska underleverantörer ett tydligt övertag i upphandlingar mot kontinentaleuropeiska konkurrenter.

## Brist på komponentingenjörer bromsar expansion

Samtidigt är utmaningen på hemmaplan tydlig: när produktionen ska skalas upp saknas utbildade CNC-operatörer och automationsingenjörer.

> "Vår begränsning just nu är inte bristen på kunder, utan att hitta tillräckligt många erfarna tekniker som vill jobba utanför storstäderna."

Flera branschorganisationer kräver nu snabbare yrkesutbildningar och förenklade regler för arbetskraftsinvandring av specialistkompetens.`,
  },

  // 3. HERO SECONDARY 2 [Företagande]
  {
    id: 'art-3',
    slug: 'skatteverket-skarper-kontrollen-av-kvitton-och-utlagg',
    title: 'Skatteverket skärper kontrollen av kvitton och utlägg – här är fällorna företagen missar',
    ingress:
      'Riktade granskningar visar att nära fyra av tio mindre bolag brister i underlagen för ingående moms. Kortslippar och otydlig representation står för flest underkända avdrag.',
    category: 'foretagande',
    articleType: 'guide',
    isSecondaryHero: true,
    isWire: false,
    showBokixTip: true,
    publishedAt: '2026-12-03T14:40:00+01:00',
    readingTimeMinutes: 5,
    coverImage: '/images/finance-desk.jpg',
    coverCaption: 'Dokumentationskraven på digitala verifikationer kvarstår trots att papperskvitton får kastas.',
    author: {
      name: 'Astrid Bergqvist',
      role: 'Ekonomiredaktör',
      initials: 'AB',
      bio: 'Astrid Bergqvist bevakar skatterätt, redovisning och regelverk för svenska ägarledda bolag på Bolagsrummet.',
    },
    tags: ['Skatteverket', 'Kvitton', 'Bokföring', 'Momsregler'],
    seoDescription:
      'Skatteverket skärper granskningen av företags kvitton, moms och utlägg. Se checklistan för godkända verifikationer.',
    keyTakeaways: [
      'Papperskvitton får kastas efter digitalisering — men bilden måste vara skarp, komplett och lagrad säkert i 7 år.',
      'Kortterminalens kvittoslip duger aldrig som momsunderlag; fullständig momsspecifikation krävs.',
      'Representation utan dokumenterat affärssyfte och deltagarlista underkänns regelmässigt.',
    ],
    body: `Trots förenklingar kring pappersarkivering har Skatteverkets senaste kontrollinsatser visat att många mindre aktiebolag och enskilda firmor slarvar med vad som faktiskt krävs på ett verifikat.

I nära fyra av tio granskade momsdeklarationer har handläggare upptäckt ofullständiga underlag vid kortköp, restaurangbesök och resor.

## Kortslippen som kostar tusenlappar

Den vanligaste bristen gäller snabba inköp där enbart kortterminalens betalningsbekräftelse sparas i stället för själva specificerade kvittot med momsbelopp och organisationsnummer.

> "Ett kontoutdrag visar bara att pengar flyttats, aldrig vad som köpts eller vilken momssats som gäller. Saknas specifikationen ryker momsavdraget direkt."

:::fakta
**Checklista: Godkänt kvitto enligt bokföringslagen**
1. Datum för inköpet och utfärdandet.
2. Säljarens fullständiga namn, adress och momsregistreringsnummer.
3. Beskrivning av varan eller tjänsten.
4. Pris exklusive moms samt specificerad moms i kronor per momssats.
:::

## Rutiner minskar felen

Allt fler moderna ekonomiverktyg — från klassiska plattformar till svenska uppstickare som **Bokix** — bygger nu in automatiska kontroller som varnar direkt om momsrad eller datum saknas på ett inskickat kvitto.`,
    faqs: [
      {
        question: 'Får jag slänga papperskvittot direkt efter skanning?',
        answer:
          'Ja, så snart verifikatet överförts till ett läsbart och säkert digitalt format enligt bokföringslagen får pappersoriginalet förstöras.',
      },
      {
        question: 'Hur länge måste digitala kvitton sparas?',
        answer:
          'Räkenskapsinformation måste alltid sparas ordnat och säkert i minst 7 år efter utgången av det kalenderår då räkenskapsåret avslutades.',
      },
    ],
  },

  // 4. WIRE 1 [Nyheter - 16:45]
  {
    id: 'art-4',
    slug: 'arbetsmarknaden-2026-brist-pa-tekniker-och-ekonomer',
    title: 'Ny rapport: Fortsatt huggsexa om erfarna ekonomer och systemutvecklare trots svalare arbetsmarknad',
    ingress:
      'Medan nyexaminerade möter hårdare konkurrens skriker svenska medelstora bolag efter seniora ekonomichefer och specialister.',
    category: 'nyheter',
    articleType: 'news',
    isWire: true,
    wireTime: '16:45',
    publishedAt: '2026-12-03T16:45:00+01:00',
    readingTimeMinutes: 3,
    coverImage: '/images/stockholm-city.jpg',
    author: {
      name: 'Johan Lindholm',
      role: 'Näringslivsreporter',
      initials: 'JL',
      bio: 'Johan Lindholm bevakar svensk tillverkningsindustri, exportmarknader och energi på Bolagsrummet.',
    },
    tags: ['Arbetsmarknad', 'Rekrytering', 'Kompetens'],
    seoDescription:
      'Bristen på erfarna ekonomer och utvecklare består i svenska företag trots högre arbetslöshet totalt.',
    body: `En färsk rekryteringsbarometer visar en tydligt tudelad svensk arbetsmarknad inför 2027. Samtidigt som det finns gott om sökande till breda administrativa roller är bristen på erfarna controllers, lönespecialister och seniora systemingenjörer akut.

Flera växande bolag väljer därför att i allt högre grad automatisera löpande ekonomirutiner för att frigöra sina mest erfarna medarbetare till analys och affärsstöd.`,
  },

  // 5. WIRE 2 [Näringsliv - 15:20]
  {
    id: 'art-5',
    slug: 'e-handeln-vander-uppat-men-returer-pressar-marginalerna',
    title: 'Svensk e-handel vänder uppåt igen – men dyra returer och frakter pressar lönsamheten',
    ingress:
      'Omsättningen ökar i svenska nätbutiker, men allt fler aktörer överger fria returer för att rädda bruttomarginalen.',
    category: 'naringsliv',
    articleType: 'news',
    isWire: true,
    wireTime: '15:20',
    publishedAt: '2026-12-03T15:20:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/warehouse-logistics.jpg',
    author: {
      name: 'Linnea Forsberg',
      role: 'Handelsreporter',
      initials: 'LF',
      bio: 'Linnea Forsberg följer svensk detaljhandel, e-handel, logistik och betallösningar på Bolagsrummet.',
    },
    tags: ['E-handel', 'Logistik', 'Returer', 'Marginaler'],
    seoDescription:
      'Svensk e-handel växer igen, men högre returkostnader tvingar nätbutiker att skärpa sin prissättning.',
    body: `Färska handelssiffror bekräftar att svenska konsumenter ökar sina köp online inom hem, teknik och specialhandel. Men bakom omsättningslyftet sker en tydlig strategiändring hos grundare och logistikchefer.

Allt fler svenska handlare inför en fast returavgift på 49–79 kronor. Erfarenheten visar att detta dramatiskt minskar andelen okynnesreturer och skyddar täckningsbidraget på varje orderrad.

> "En retur kostar ofta tre gånger så mycket som man först räknar med när lagerplock, emballage och värdeminskning räknas in."`,
  },

  // 6. WIRE 3 [Företagande - 13:40]
  {
    id: 'art-6',
    slug: 'rekordmanga-uf-foretag-startas-i-norra-sverige',
    title: 'Rekordmånga UF-företag i norr: "En ny generation digitala entreprenörer"',
    ingress:
      'Gymnasieelever i Västerbotten och Norrbotten driver fler bolag än någonsin — med e-handel och mjukvara i spetsen.',
    category: 'foretagande',
    articleType: 'news',
    isWire: true,
    wireTime: '13:40',
    publishedAt: '2026-12-03T13:40:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/startup-team.jpg',
    author: {
      name: 'Linnea Forsberg',
      role: 'Handelsreporter',
      initials: 'LF',
      bio: 'Linnea Forsberg följer svensk detaljhandel, e-handel, logistik och betallösningar på Bolagsrummet.',
    },
    tags: ['UF-företag', 'Entreprenörskap', 'Ungt företagande'],
    seoDescription:
      'Rekordmånga gymnasieelever startar UF-företag i norra Sverige med fokus på digitala tjänster och e-handel.',
    body: `Höstens nyregistreringar inom Ung Företagsamhet slår historiska rekord i norra Sverige. Jämfört med tidigare år syns ett tydligt teknikskifte där unga entreprenörer snabbt kombinerar sociala medier med egna webbutiker och digitala betalflöden.

Enligt lokala UF-rådgivare är den största utmaningen för många unga team att få samma disciplin i bokföringen som i försäljningen – något som drivit på efterfrågan på lättanvända svenska redovisningsverktyg direkt i mobilen.`,
  },

  // 7. WIRE 4 [Tech & Innovation - 11:15]
  {
    id: 'art-7',
    slug: 'sa-anvander-svenska-konsultbolag-ai-for-offerter',
    title: 'Svenska konsultbolag tar täten med AI i säljprocessen – sparar fem timmar i veckan',
    ingress:
      'Mindre byråer inom IT och rådgivning låter interna AI-flöden omvandla kundmöten till strukturerade offertutkast på minuter.',
    category: 'tech-innovation',
    articleType: 'news',
    isWire: true,
    wireTime: '11:15',
    publishedAt: '2026-12-03T11:15:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/tech-office.jpg',
    author: {
      name: 'Erik Nyström',
      role: 'Techreporter',
      initials: 'EN',
      bio: 'Erik Nyström bevakar svenska techbolag, AI-verktyg och SaaS-sektorn på Bolagsrummet.',
    },
    tags: ['AI', 'Konsultbolag', 'Digitalisering', 'Produktivitet'],
    seoDescription:
      'Svenska konsultbolag sparar debiterbar tid genom att använda företagsanpassade AI-flöden för möten och offerter.',
    body: `För konsultbolag med upp till 20 anställda är ledtiden från kundmöte till skickad offert ofta avgörande för vem som vinner affären.

Genom att koppla mötestranskribering till bolagets egna prislistor och villkorsmallar kan konsulter idag ta fram ett välskrivet utkast på mindre än en kvart. Nyckeln, betonar säkerhetsexperter, är att använda slutna företagslicenser där kunddata aldrig används för extern modellträning.`,
  },

  // 8. WIRE 5 [Debatt & Analys - 09:05]
  {
    id: 'art-8',
    slug: 'b2b-forsaljning-darfor-slar-telefonsamtal-automatiska-utskick',
    title: 'Krönika: Varför ett personligt telefonsamtal återigen slår automatiserade säljmejl',
    ingress:
      'När allas inkorgar svämmar över av AI-mejl har mänsklig närvaro och telefonen blivit den vassaste konkurrensfördelen i B2B.',
    category: 'debatt-analys',
    articleType: 'news',
    isWire: true,
    wireTime: '09:05',
    publishedAt: '2026-12-03T09:05:00+01:00',
    readingTimeMinutes: 3,
    coverImage: '/images/boardroom-talk.jpg',
    author: {
      name: 'Henrik Lindström',
      role: 'Chefredaktör',
      initials: 'HL',
      bio: 'Henrik Lindström är chefredaktör på Bolagsrummet och bevakar makroekonomi, räntepolitik och svenskt näringsliv.',
    },
    tags: ['B2B', 'Försäljning', 'Ledarskap', 'Krönika'],
    seoDescription:
      'Krönika om B2B-försäljning: Varför personlig kontakt och genomarbetade samtal slår massutskick.',
    body: `Under flera år handlade nästan all försäljningsrådgivning om maximal automatisering. Tusentals prospekt skulle matas in i sekvenser som skrev personliga hälsningar med hjälp av språkmodeller.

Resultatet? Beslutsfattare i svenska bolag möts av femtio likadana mejl varje morgon och raderar dem på reflex. De bolag som växer snabbast idag har därför återgått till gammaldags research på tio utvalda kunder om dagen – och ett ärligt, rakt telefonsamtal.`,
  },

  // 9. DAGENS VIKTIGASTE LÄSNING #1 [Ekonomi & Politik]
  {
    id: 'art-9',
    slug: 'regeringens-forslag-om-enklare-3-12-regler-detta-galler',
    title: 'Nya 3:12-förslaget för fåmansbolag: Så förändras skatten på utdelning för ägarledda företag',
    ingress:
      'Förenklingsregeln och löneunderlaget ritas om i grunden. För många konsult- och ägarledda bolag innebär reformen ett högre grundbelopp för lågbeskattad utdelning.',
    category: 'ekonomi-politik',
    articleType: 'news',
    publishedAt: '2026-12-02T16:15:00+01:00',
    readingTimeMinutes: 5,
    coverImage: '/images/newspaper-desk.jpg',
    author: {
      name: 'Astrid Bergqvist',
      role: 'Ekonomiredaktör',
      initials: 'AB',
      bio: 'Astrid Bergqvist bevakar skatterätt, redovisning och regelverk för svenska ägarledda bolag på Bolagsrummet.',
    },
    tags: ['3:12-reglerna', 'Fåmansbolag', 'Skatt', 'Utdelning'],
    seoDescription:
      'Genomgång av förändringarna i 3:12-reglerna för aktiebolag och hur det påverkar utdelningsutrymmet på K10-blanketten.',
    body: `De så kallade 3:12-reglerna styr hur mycket vinst en aktiv ägare av ett fåmansaktiebolag får ta ut till 20 procents kapitalskatt i stället för att betala hög inkomstskatt som lön.

Med det uppdaterade regelverket slås förenklingsregeln och huvudregeln ihop till en mer enhetlig modell med höjt grundbelopp, samtidigt som det särskilda löneuttagskravet förenklas för bolag med anställda.

## Vinnare och förlorare på förändringen

Konsultbolag och enmansaktiebolag utan anställda får generellt ett högre schablonmässigt utdelningsutrymme per år, medan större delägarledda byråer med många delägare under fyra procent ägarandel behöver se över sina ägarstrukturer i god tid.`,
  },

  // 10. DAGENS VIKTIGASTE LÄSNING #2 [Tech & Innovation - Objective Bokix SaaS News]
  {
    id: 'art-10',
    slug: 'svenska-saas-uppstickaren-bokix-utmanar-jattarna',
    title: 'Uppstickaren Bokix utmanar bokföringsjättarna: "Småbolag betalar för menyer de aldrig öppnar"',
    ingress:
      'Marknaden för ekonomisystem i Sverige domineras av Fortnox och Spiris. Nu växer yngre aktörer som Bokix snabbt genom att satsa på hastighet, lägre totalkostnad och enkelhet för mindre aktiebolag.',
    category: 'tech-innovation',
    articleType: 'news',
    publishedAt: '2026-12-02T14:20:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/office-meeting.jpg',
    author: {
      name: 'Erik Nyström',
      role: 'Techreporter',
      initials: 'EN',
      bio: 'Erik Nyström bevakar svenska techbolag, AI-verktyg och SaaS-sektorn på Bolagsrummet.',
    },
    tags: ['SaaS', 'Bokix', 'Fortnox', 'Spiris', 'Fintech'],
    seoDescription:
      'Svenska SaaS-bolaget Bokix utmanar Fortnox och Spiris med ett avskalat ekonomisystem riktat mot småbolag och enskilda firmor.',
    body: `Efter ett decennium av kraftig konsolidering på den svenska marknaden för ekonomiprogramvara syns nu en ny våg av utmanare. När prishöjningar och moduluppdelade abonnemang väcker irritation bland mindre företagare passar yngre techbolag på att positionera sig.

Ett av bolagen som fått fart under 2026 är svenska **Bokix**, vars plattform riktar sig mot enmansbolag, konsulter, e-handlare och UF-företag som vill sköta fakturering, kvitton och moms i ett enda avskalat arbetsflöde.

## Avskalat alternativ till komplexa affärssystem

– Många traditionella program har byggts ut för medelstora koncerner och redovisningsbyråer under 20 år. För den som bara driver ett mindre AB eller enskild firma blir inlärningströskeln onödigt hög, säger SaaS-analytikern Karin Holm.

Samtidigt är konkurrensen knivskarp: både Fortnox och Spiris har djupa byråekosystem och hundratals färdiga integrationer. För utmanare som Bokix avgörs tillväxten framåt av hur väl automatisk AI-bokföring och bankkopplingar levererar i vardagen.`,
  },

  // 11. DAGENS VIKTIGASTE LÄSNING #3 [Debatt & Analys - Objective Comparison Test]
  {
    id: 'art-11',
    slug: 'stort-test-basta-bokforingsprogrammet-2026',
    title: 'Stort test: Bästa bokföringsprogrammet 2026 – Bokix, Bokio, Spiris och Fortnox i närkamp',
    ingress:
      'Vilket system ger bäst överblick och lägst månadskostnad för svenska företag? Bolagsrummet har testat fyra av marknadens mest omtalade bokföringsplattformar.',
    category: 'debatt-analys',
    articleType: 'comparison',
    showBokixTip: true,
    publishedAt: '2026-12-01T15:00:00+01:00',
    updatedAt: '2026-12-03T10:00:00+01:00',
    readingTimeMinutes: 7,
    coverImage: '/images/laptop-coffee.jpg',
    author: {
      name: 'Astrid Bergqvist',
      role: 'Ekonomiredaktör',
      initials: 'AB',
      bio: 'Astrid Bergqvist bevakar skatterätt, redovisning och regelverk för svenska ägarledda bolag på Bolagsrummet.',
    },
    tags: ['Test', 'Bokföringsprogram', 'Bokix', 'Fortnox', 'Spiris', 'Bokio'],
    seoDescription:
      'Oberoende jämförelse 2026 av Bokix, Bokio, Spiris och Fortnox: pris, användarvänlighet, funktioner och betyg.',
    keyTakeaways: [
      'Fortnox och Spiris är bäst rustade för större bolag med flera anställda och byråsamarbeten, men kräver tilläggsmoduler.',
      'Bokio ger en lättillgänglig helhet med företagskonto men blir dyrare i takt med att bolaget växer.',
      'Bokix kammar hem toppbetyg i enkelhet och prisvärdhet för mindre aktiebolag, enskild firma och UF-företag.',
    ],
    comparisonRows: [
      {
        feature: 'Bäst för',
        bokix: 'Småbolag, enskild firma & UF',
        bokio: 'Konsulter & enmansbolag',
        spiris: 'Växande AB & byråkunder',
        fortnox: 'Mindre till medelstora AB',
      },
      {
        feature: 'Användarvänlighet',
        bokix: '★★★★★ (Snabbast igång)',
        bokio: '★★★★☆ (Tydligt gränssnitt)',
        spiris: '★★★☆☆ (Kräver viss vana)',
        fortnox: '★★★☆☆ (Omfattande menyer)',
      },
      {
        feature: 'Prismodell',
        bokix: 'Tydligt paket utan dolda moduler',
        bokio: 'Nivåbaserat abonnemang',
        spiris: 'Grundpaket + tillägg',
        fortnox: 'Löpande per modul & användare',
      },
      {
        feature: 'Stöd för UF-företag',
        bokix: 'Ja, anpassat flöde',
        bokio: 'Begränsat',
        spiris: 'Via separat avtal',
        fortnox: 'Via skolsamarbete',
      },
      {
        feature: 'Lager & Artikelkoll',
        bokix: 'Inbyggd FIFO- & prisöversikt',
        bokio: 'Enklare artikellista',
        spiris: 'Via tilläggsmodul',
        fortnox: 'Tilläggsmodul Lager',
      },
    ],
    body: `Att byta eller välja bokföringsprogram påverkar arbetsveckan för tusentals svenska företagare. Vi har skapat identiska testföretag och kört vardagliga flöden – från skapade kundfakturor till hantering av 20 kvitton och momsrapport – hos **Bokix**, **Bokio**, **Spiris** och **Fortnox**.

## Resultat i korthet

**Fortnox** och **Spiris** behåller positionen som branschstandard när en extern redovisningskonsult ska sköta bokslut och komplex lön. Deras bredd är svårslagen, men prislappen springer snabbt iväg för mindre bolag när lager, skanning och e-faktura läggs på.

**Bokio** fortsätter att locka soloentreprenörer som vill samla företagskort och bokföring på ett ställe, medan **Bokix** tar testets förstaplats för snabbhet, prisbild och tydlighet. Särskilt positivt är hur sömlöst fakturering, artikelprissättning och bokföring hänger ihop utan onödiga extramoduler.`,
    faqs: [
      {
        question: 'Kan jag flytta bokföringen via SIE-fil mellan programmen?',
        answer:
          'Ja, samtliga seriösa svenska bokföringsprogram stödjer export och import via branschstandarden SIE4, vilket gör ett byte möjligt när som helst.',
      },
    ],
  },

  // 12. NATIVE PARTNER ARTICLE (Placed cleanly lower in the feed!) [Företagande]
  {
    id: 'art-12',
    slug: 'sa-kapar-du-administrationen-till-10-minuter-i-veckan',
    title: 'Så kapar du administrationen till 10 minuter i veckan – nya arbetsflödet för småbolag och UF',
    ingress:
      'Genom att låta kvitton, kundfakturor och momsunderlag flöda automatiskt slipper du helgpass vid datorn. Så här sätter du rutinen från första dagen.',
    category: 'foretagande',
    articleType: 'native',
    isSponsored: true,
    showBokixTip: true,
    publishedAt: '2026-12-01T11:00:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/founder-portrait.jpg',
    author: {
      name: 'Bokix Partnerstudio',
      role: 'Sponsrat innehåll',
      initials: 'BP',
      bio: 'Kommersiellt innehåll framtaget i samarbete med Bokix (bokix.se).',
    },
    tags: ['Bokix', 'Automation', 'Småföretag', 'Bokföring'],
    seoDescription:
      'Partnerartikel i samarbete med Bokix: Så sparar du timmar varje månad på kvittohantering och fakturering.',
    body: `För många företagare blir ekonomiadministrationen en tung börda först när kunderna börjar bli fler. Kvitton samlas på skrivbordet och avstämningen skjuts upp till sista veckan före momsdeklarationen.

I samarbete med **Bokix** har vi sammanställt tre enkla rutiner som kapar veckans ekonomiadministration till tio minuter.

## 1. Fota kvittot i samma stund som köpet sker

Med direkt mobil uppladdning tolkas belopp, datum och moms automatiskt och läggs in på rätt BAS-konto direkt. Du slipper leta efter bleknade termokvitton månader senare.

## 2. Koppla ihop offert, faktura och bokföring

När samma system hanterar kundregister, artikelpriser och färdiga verifikat försvinner allt manuellt dubbelarbete. Betalningar prickas av direkt och resultaträkningen uppdateras i realtid.`,
  },

  // 13. [Näringsliv] - Svenska hamnar & grön sjöfart
  {
    id: 'art-13',
    slug: 'svenska-hamnar-investerar-miljarder-i-gron-sjofart',
    title: 'Svenska storhamnar investerar miljarder i elektrifiering och fossilfri godstrafik',
    ingress:
      'Göteborg och Trelleborg växlar upp utbyggnaden av landström och gröna korridorer för att möta industrins nya klimatkrav på transporter.',
    category: 'naringsliv',
    articleType: 'news',
    publishedAt: '2026-11-30T14:00:00+01:00',
    readingTimeMinutes: 4,
    coverImage: '/images/nordic-harbor.jpg',
    author: {
      name: 'Johan Lindholm',
      role: 'Näringslivsreporter',
      initials: 'JL',
      bio: 'Johan Lindholm bevakar svensk tillverkningsindustri, exportmarknader och energi på Bolagsrummet.',
    },
    tags: ['Logistik', 'Sjöfart', 'Hållbarhet', 'Infrastruktur'],
    seoDescription:
      'Svenska hamnar gör rekordstora investeringar i elanslutningar och grön sjöfart för att stärka exportens konkurrenskraft.',
    body: `Stora exportbolag inom stål, skog och fordonsindustri ställer allt hårdare krav på att hela transportkedjan ska vara utsläppssnål. Nu svarar Sveriges största godshamnar med omfattande utbyggnad av elkraft vid kajerna och digitaliserad terminalhantering.`,
  },

  // 14. [Företagande - Guide] - AB vs Enskild Firma
  {
    id: 'art-14',
    slug: 'aktiebolag-eller-enskild-firma-2026-komplett-genomgang',
    title: 'Aktiebolag eller enskild firma 2026? Komplett genomgång av skatt, utdelning och risk',
    ingress:
      'Var går den verkliga brytpunkten för när aktiebolag lönar sig? Vi går igenom siffrorna, ansvarsfrågan och kraven på årsredovisning.',
    category: 'foretagande',
    articleType: 'guide',
    showBokixTip: true,
    publishedAt: '2026-11-29T10:00:00+01:00',
    readingTimeMinutes: 6,
    coverImage: '/images/executive-work.jpg',
    author: {
      name: 'Astrid Bergqvist',
      role: 'Ekonomiredaktör',
      initials: 'AB',
      bio: 'Astrid Bergqvist bevakar skatterätt, redovisning och regelverk för svenska ägarledda bolag på Bolagsrummet.',
    },
    tags: ['Aktiebolag', 'Enskild firma', 'Skatt', 'Bolagsform'],
    seoDescription:
      'Jämför aktiebolag och enskild firma: aktiekapital, ansvarsfrihet, utdelning och bokföringskrav 2026.',
    keyTakeaways: [
      'Enskild firma passar för testverksamhet i mindre skala utan större affärsrisk.',
      'Aktiebolag kräver 25 000 kr i aktiekapital men separerar din privatekonomi från bolaget.',
      'Vid vinster över ca 500 000 kr per år – eller om du redan har en heltidslön – blir aktiebolag oftast skattemässigt överlägset.',
    ],
    body: `Att välja företagsform är det första stora beslutet för varje ny entreprenör. Skillnaderna handlar både om hur mycket skatt du betalar på vinsten och vilken privatekonomisk risk du tar om något går snett.

## Juridiskt skydd i aktiebolag

I en enskild firma ansvarar du personligen för alla firmans avtal och skulder. I ett aktiebolag är bolaget en egen juridisk person och risken begränsas normalt till det satsade aktiekapitalet.`,
  },

  // 15. [Näringsliv / Tech Guide] - Shopify & Stripe
  {
    id: 'art-15',
    slug: 'bokfora-forsaljning-i-shopify-och-stripe-moms-utland',
    title: 'Så bokför du försäljning via Shopify och Stripe rätt – undvik fällorna med avgifter och EU-moms',
    ingress:
      'Många e-handlare bokför enbart nettobeloppet som trillar in på banken. Det gör både årsomsättningen och momsdeklarationen fel.',
    category: 'tech-innovation',
    articleType: 'guide',
    showBokixTip: true,
    publishedAt: '2026-11-27T12:00:00+01:00',
    readingTimeMinutes: 5,
    coverImage: '/images/commerce-store.jpg',
    author: {
      name: 'Linnea Forsberg',
      role: 'Handelsreporter',
      initials: 'LF',
      bio: 'Linnea Forsberg följer svensk detaljhandel, e-handel, logistik och betallösningar på Bolagsrummet.',
    },
    tags: ['Shopify', 'Stripe', 'E-handel', 'OSS-moms'],
    seoDescription:
      'Guide för e-handlare: Så redovisar du Stripe-avgifter, bruttoförsäljning och OSS-moms i bokföringen.',
    body: `Betalväxlar som Stripe och Shopify Payments drar sina transaktionsavgifter direkt innan pengarna betalas ut till ditt svenska företagskonto.

För att bokföringen ska bli rätt måste hela bruttobeloppet från kunden redovisas som försäljning (konto \`3001\`) och moms (\`2611\`), medan avgiften bokförs separat som en bankkostnad på konto \`6570\`.`,
  },
];
