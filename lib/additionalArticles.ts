import type { Article, ArticleSource } from './types';

type GuideInput = {
  id: string;
  slug: string;
  title: string;
  ingress: string;
  category: Article['category'];
  body: string;
  tags: string[];
  sources: ArticleSource[];
  keyTakeaways: string[];
  author?: Article['author'];
  readingTimeMinutes?: number;
};

const editor = {
  name: 'Bolagsrummets redaktion',
  role: 'Redaktionen',
  initials: 'BR',
  bio: 'Bolagsrummet bevakar företagande och ekonomi. Våra guider bygger på myndighetskällor och uppdateras när regler ändras.',
};

const images: Record<string, { src: string; caption: string }> = {
  'guide-first-employee': { src: '/images/office-collaboration.jpg', caption: 'Illustrationsbild: Vitaly Gariev / Unsplash. Bilden visar inte ett specifikt företag.' },
  'guide-preliminary-tax': { src: '/images/finance-calculator.jpg', caption: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte svenska skatteblanketter.' },
  'guide-vat-threshold': { src: '/images/money-documents.jpg', caption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash.' },
  'guide-vat-calendar': { src: '/images/paperwork-stack.jpg', caption: 'Illustrationsbild: Camilo Rueda López / Unsplash.' },
  'guide-f-tax': { src: '/images/desk-business.jpg', caption: 'Illustrationsbild: Andrew Neel / Unsplash.' },
  'guide-invoice-fields': { src: '/images/loading-dock.jpg', caption: 'Illustrationsbild: Jerry Wei / Unsplash.' },
  'guide-annual-report': { src: '/images/industrial-machinery.jpg', caption: 'Illustrationsbild: xing bowen / Unsplash. Bilden visar inte ett namngivet bolag.' },
  'guide-beneficial-owner': { src: '/images/office-team-laptop.jpg', caption: 'Illustrationsbild: Cherrydeck / Unsplash. Bilden visar inte ett specifikt bolags styrelse.' },
  'guide-ecommerce-consumer': { src: '/images/shop-tablet.jpg', caption: 'Illustrationsbild: Vitaly Gariev / Unsplash.' },
  'guide-consulting-pricing': { src: '/images/business-meeting.jpg', caption: 'Illustrationsbild: Vitaly Gariev / Unsplash.' },
  'guide-public-procurement': { src: '/images/factory-line.jpg', caption: 'Illustrationsbild: Remy Gieling / Unsplash.' },
  'guide-gdpr-small-business': { src: '/images/office-team.jpg', caption: 'Illustrationsbild: Rodeo Project Management Software / Unsplash.' },
  'guide-cyber-basics': { src: '/images/laboratory-engineer.jpg', caption: 'Illustrationsbild: ThisisEngineering / Unsplash.' },
  'guide-business-expenses': { src: '/images/finance-charts.jpg', caption: 'Illustrationsbild: Jakub Żerdzicki / Unsplash.' },
  'guide-unpaid-invoice': { src: '/images/delivery-logistics.jpg', caption: 'Illustrationsbild: Georgi Kalaydzhiev / Unsplash.' },
  'guide-eu-services': { src: '/images/warehouse-stock.jpg', caption: 'Illustrationsbild: Russ Murray / Unsplash.' },
  'guide-ecommerce-operations': { src: '/images/small-shop.jpg', caption: 'Illustrationsbild: Zhen Yao / Unsplash.' },
  'guide-year-end-reconciliation': { src: '/images/finance-calculator.jpg', caption: 'Illustrationsbild: Kelly Sikkema / Unsplash. Bilden visar inte svenska skatteblanketter.' },
  'guide-business-change': { src: '/images/stockholm-old-town.jpg', caption: 'Illustrationsbild: Keisha Østergaard / Unsplash. Bilden visar inte en specifik verksamhetsadress.' },
  'guide-payment-terms': { src: '/images/office-team-laptop.jpg', caption: 'Illustrationsbild: Cherrydeck / Unsplash.' },
};

function guide(input: GuideInput): Article {
  const image = images[input.id] ?? images['guide-first-employee'];
  return {
    ...input,
    author: input.author ?? editor,
    articleType: 'guide',
    publishedAt: '2026-12-04T05:30:00+01:00',
    readingTimeMinutes: input.readingTimeMinutes ?? 4,
    coverImage: image.src,
    coverCaption: image.caption,
    seoDescription: input.ingress,
    showBokixTip: ['guide-vat-calendar', 'guide-business-expenses'].includes(input.id),
  };
}

export const ADDITIONAL_ARTICLES: Article[] = [
  guide({
    id: 'guide-first-employee', slug: 'anstalla-forsta-medarbetaren-checklista',
    title: 'Ska du anställa för första gången? Börja med de här stegen',
    ingress: 'Den första anställningen innebär nya skyldigheter kring registrering, lön och rapportering. Med en tydlig rutin blir det lättare att göra rätt från start.',
    category: 'foretagande', tags: ['Anställa', 'Arbetsgivare', 'Lön'],
    body: `Att anställa är ett stort steg för ett mindre företag. Innan första lönen betalas ut behöver du ha koll på arbetsgivarregistrering, anställningsvillkor och hur löneuppgifter ska rapporteras.

## Registrera företaget som arbetsgivare

Om du ska betala ut ersättning för arbete behöver företaget i regel registreras som arbetsgivare hos Skatteverket. Registreringen kan göras via Verksamt. Skatteverket anger att arbetsgivardeklaration ska lämnas för varje redovisningsperiod så länge företaget är registrerat, även en period då inget belopp ska redovisas.

Kontrollera också om personen har F-skatt när du köper en tjänst av en uppdragstagare. En konsult med F-skatt är inte automatiskt anställd, men bedömningen beror på hur arbetet faktiskt organiseras.

## Bestäm villkoren innan arbetet börjar

Skriv ned arbetsuppgifter, omfattning, lön, startdatum, arbetsplats och uppsägningstid. Se över vilket kollektivavtal som gäller, om något, och hur semester, sjukfrånvaro och pension ska hanteras. Tydliga villkor minskar risken för olika förväntningar längre fram.

## Skapa en lönerutin

Bestäm ett fast datum för löneunderlag, attest, löneutbetalning och arbetsgivardeklaration. Spara avtal och löneunderlag på ett säkert sätt och begränsa åtkomsten till dem som behöver uppgifterna.

### Att göra före första lönen

- Registrera företaget som arbetsgivare.
- Skriv ett tydligt anställningsavtal.
- Bestäm vem som hanterar lön och rapportering.
- Lägg in deklarationsdatum och betalningar i kalendern.
- Informera den anställda om uppgifterna som redovisas.

Regler kan variera beroende på anställningsform och situation. Kontrollera aktuella krav hos Skatteverket och Verksamt innan första löneutbetalningen.`,
    keyTakeaways: ['Arbetsgivarregistrering behöver göras före lönehanteringen.', 'Arbetsgivardeklaration lämnas för varje redovisningsperiod under registreringen.', 'Skriv ned villkoren och skapa en återkommande lönerutin.'],
    sources: [
      { label: 'Skatteverket: registrera dig som arbetsgivare', url: 'https://www.skatteverket.se/foretagochorganisationer/arbetsgivare/arbetsgivarregistrering/registreradig.4.18e1b10334ebe8bc80003496.html' },
      { label: 'Skatteverket: lämna arbetsgivardeklaration', url: 'https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration.4.41f1c61d16193087d7fcaeb.html' },
      { label: 'Verksamt: rekrytera och anställa', url: 'https://verksamt.se/personal-rekrytering' },
    ],
  }),
  guide({
    id: 'guide-preliminary-tax', slug: 'preliminarskatt-nar-foretagets-prognos-andras',
    title: 'Preliminärskatten stämmer inte längre? Så gör du när prognosen ändras',
    ingress: 'Preliminärskatten bygger på en uppskattning av årets resultat. Om intäkter eller kostnader ändras kan företaget lämna en ny preliminär inkomstdeklaration.',
    category: 'ekonomi-politik', tags: ['Preliminärskatt', 'Skatt', 'Planering'],
    body: `Företagets preliminärskatt betalas löpande under beskattningsåret. Beloppet utgår från en beräkning av inkomsten, men verkligheten kan snabbt förändras när en större kund tillkommer, en investering skjuts upp eller försäljningen faller.

## Jämför beslutet med en aktuell prognos

Gör en uppdaterad uppskattning av årets resultat och jämför den med uppgifterna i Skatteverkets senaste beslut. För en enskild näringsidkare påverkar även privata inkomster och avdrag den preliminära skatten. För ett aktiebolag utgår beräkningen från bolagets förväntade beskattningsbara resultat.

En budget är en prognos, inte en garanti. Skriv därför ned vilka antaganden som ändrats och använd samma periodisering när du jämför utfall och budget.

## Lämna en ny preliminär inkomstdeklaration

Om underlaget inte längre stämmer kan du skicka in en ny preliminär inkomstdeklaration via Skatteverkets e-tjänst. Du kan göra det flera gånger under året. Fortsätt betala enligt det nuvarande beslutet tills Skatteverket har fattat ett nytt beslut.

## Följ upp efter ändringen

Lägg in nästa avstämning i kalendern. Om förutsättningarna ändras igen kan du lämna ytterligare en prognos. Det är också klokt att hålla företagets likviditetsplan uppdaterad, eftersom en ändrad preliminär skatt påverkar månadsbetalningarna men inte automatiskt företagets övriga skatter.

### En enkel rutin

- Stäm av resultatet månadsvis eller per kvartal.
- Dokumentera större förändringar i försäljning och kostnader.
- Uppdatera prognosen när avvikelsen blir tydlig.
- Kontrollera att Skatteverket har fattat ett nytt beslut innan betalningen ändras.

Skatt beror på företagsform och individuella förhållanden. Använd Skatteverkets aktuella vägledning eller rådgivning för din situation.`,
    keyTakeaways: ['Preliminärskatten bygger på en prognos av inkomsten.', 'En ny preliminär inkomstdeklaration kan lämnas när prognosen förändras.', 'Betala enligt gällande beslut tills ett nytt beslut kommer.'],
    sources: [{ label: 'Skatteverket: preliminärskatt för företag och föreningar', url: 'https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html' }],
  }),
  guide({
    id: 'guide-vat-threshold', slug: 'momsbefrielse-120000-kronor-vad-galler',
    title: 'Momsbefrielse vid låg omsättning: så fungerar gränsen på 120 000 kronor',
    ingress: 'Mindre verksamheter kan i vissa fall omfattas av undantag från momsplikt. Omsättningsgränsen är inte den enda förutsättningen att kontrollera.',
    category: 'ekonomi-politik', tags: ['Moms', 'Momsregistrering', 'Småföretag'],
    body: `Ett företag med låg omsättning kan i vissa fall vara undantaget från momsplikt i Sverige. Skatteverket anger en årsomsättningsgräns på 120 000 kronor, men företagets säte och omsättningen under tidigare kalenderår spelar också roll.

## Kontrollera samtliga villkor

För att omfattas av undantaget ska företagets årsomsättning i Sverige normalt vara högst 120 000 kronor under kalenderåret. Den får inte heller ha överstigit gränsen under något av de två närmast föregående kalenderåren, och företaget ska ha sitt säte i Sverige.

Omsättningen räknas enligt momsreglerna. Det är därför inte alltid samma belopp som företagets bokförda intäkter eller pengar på bankkontot. Kontrollera hur just dina försäljningar ska räknas.

## Vad innebär undantaget?

Om verksamheten omfattas av undantaget behöver den i de flesta fall inte momsregistreras och ska inte lägga moms på försäljningen. Samtidigt får företaget normalt inte dra av ingående moms på sina inköp. Det kan påverka priser och marginaler, särskilt i en verksamhet med stora inköp.

Företaget kan i vissa fall välja att registrera sig frivilligt. Ett sådant val kan få följder för avdrag och framtida redovisning, så jämför kostnaderna och kontrollera villkoren innan beslut.

### Innan du fakturerar

- Summera omsättningen enligt momsreglerna.
- Kontrollera innevarande och de två föregående kalenderåren.
- Bedöm om kunderna är företag eller konsumenter och hur inköpen påverkas.
- Kontrollera Skatteverkets vägledning om verksamheten säljer över gränser.

Momsregler har undantag och särskilda gränsdragningar. Stäm av med Skatteverket innan du ändrar hur företaget fakturerar.`,
    keyTakeaways: ['120 000 kronor är en årsgräns, men även tidigare år och företagets säte spelar roll.', 'Undantag innebär ofta att företaget inte tar ut eller drar av moms.', 'Kontrollera omsättningen enligt momsreglerna innan du väljer upplägg.'],
    sources: [{ label: 'Skatteverket: undantag från momsplikt vid låg årsomsättning', url: 'https://www.skatteverket.se/foretag/moms/momsregistrering/momsbefrielseforarsomsattningpahogst80000kronor.4.3152d9ac158968eb8fd1efe.html' }],
  }),
  guide({
    id: 'guide-vat-calendar', slug: 'momsdeklaration-sa-planerar-du-dina-datum',
    title: 'Momsdeklarationen: välj en rutin som gör datumen svåra att missa',
    ingress: 'Moms kan redovisas månadsvis, kvartalsvis eller årsvis beroende på företagets förutsättningar och registrering. En fast avstämning gör rapporteringen mer förutsägbar.',
    category: 'ekonomi-politik', tags: ['Moms', 'Deklaration', 'Bokföring'],
    body: `Momsredovisning blir enklare när fakturor, kvitton och betalningar stäms av löpande. Vilken redovisningsperiod som gäller står i företagets registrering hos Skatteverket och påverkar när deklarationen ska lämnas och betalningen finnas på skattekontot.

## Kontrollera företagets redovisningsperiod

Företag kan vara registrerade för att redovisa moms varje månad, varje kvartal eller en gång per år. Vilka alternativ som är möjliga beror bland annat på beskattningsunderlaget och företagets situation. Kontrollera uppgiften i e-tjänsten i stället för att utgå från en generell kalender.

## Stäm av underlagen före deklarationen

Gå igenom försäljning, inköp, kreditfakturor och eventuella EU-transaktioner för perioden. Matcha beloppen mot bokföringen och kontrollera att momssatsen och fakturauppgifterna blivit rätt. Om något saknas, dokumentera vad du väntar på och följ upp innan deklarationen lämnas.

Skatteverket anger att deklarationsdagarna varierar med redovisningsperiod och företagets förutsättningar. För kalenderkvartal är huvudregeln den 12:e i den andra månaden efter periodens slut, med särskilda datum i augusti. Kontrollera alltid datumet som gäller för just företaget.

### Gör kalendern till en rutin

- Lägg in deklarations- och betalningsdatum för hela året.
- Stäm av underlagen några dagar före deadline.
- Separera momsmedel från den löpande kassan i likviditetsplanen.
- Spara kvitton och fakturor så att varje deklarerat belopp går att följa.

Om företaget säljer eller köper över landsgränser kan särskilda regler och rapporter gälla. Läs Skatteverkets vägledning för transaktionen.`,
    keyTakeaways: ['Redovisningsperioden styrs av företagets registrering.', 'Avstämning av fakturor och kvitton före deklarationen minskar rättelser.', 'Deklarationsdatum beror på period och företagets förutsättningar.'],
    sources: [{ label: 'Skatteverket: när ska jag deklarera moms?', url: 'https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.html' }],
  }),
  guide({
    id: 'guide-f-tax', slug: 'f-skatt-och-fa-skatt-for-konsulter',
    title: 'F-skatt och FA-skatt: vad behöver konsulten känna till?',
    ingress: 'Skatteformen visar vem som ansvarar för skatter och avgifter på ersättningen. För den som både är anställd och driver enskild firma kan FA-skatt vara aktuell.',
    category: 'foretagande', tags: ['F-skatt', 'FA-skatt', 'Konsult'],
    body: `När en kund köper en tjänst behöver parterna veta vem som ansvarar för skatteavdrag och sociala avgifter. F-skatt innebär i regel att företagaren själv ansvarar för skatter och avgifter på ersättning för arbete i verksamheten.

## När FA-skatt kan bli aktuell

En person som både har anställningsinkomst och driver enskild näringsverksamhet kan ansöka om FA-skatt. Arbetsgivaren hanterar skatten på lönen, medan företagaren själv ansvarar för skatten på verksamhetens överskott. Skatteformen blir inte ett substitut för att bedöma om ett uppdrag i praktiken är en anställning.

## Var tydlig i offert och faktura

Verksamt rekommenderar att den som är godkänd för F-skatt anger det i offert eller avtal och på fakturan. För den som har FA-skatt är det särskilt viktigt att åberopa F-skatten i uppdraget. Spara registerutdrag och kontrollera uppgifterna när samarbetet börjar.

## Skatten behöver följas upp

F-skatt betyder inte att skatten redan är betald. Företagaren behöver planera för preliminärskatt och lämna deklarationer enligt sin registrering. Om överskottet ändras kan en ny preliminär inkomstdeklaration behöva lämnas.

### Praktiska kontroller

- Kontrollera att skatteformen passar inkomsterna.
- Skriv in godkänd F-skatt i offert, avtal och faktura när det är relevant.
- Håll prognosen för överskottet aktuell.
- Bedöm uppdragets faktiska upplägg – etiketten avgör inte ensam arbetsförhållandet.

Skatteform och anställningsbedömning beror på omständigheterna. Kontrollera uppgifterna hos Skatteverket eller Verksamt.`,
    keyTakeaways: ['F-skatt innebär i regel att företagaren själv hanterar skatter och avgifter.', 'FA-skatt kan gälla vid både anställning och enskild näringsverksamhet.', 'Godkännandet behöver åberopas tydligt i handlingar när det är aktuellt.'],
    sources: [
      { label: 'Verksamt: skatter och avgifter i enskild firma', url: 'https://verksamt.se/node/550' },
      { label: 'Verksamt: visa att du är godkänd för F-skatt', url: 'https://verksamt.se/avtal-fakturering/offert-och-anbud/visa-godkand-for-f-skatt' },
    ],
  }),
  guide({
    id: 'guide-invoice-fields', slug: 'faktura-vilka-uppgifter-maste-finnas-med',
    title: 'Fakturan saknar uppgifter? Det här bör du kontrollera före utskick',
    ingress: 'En tydlig faktura hjälper kunden att förstå vad som sålts och gör bokföring och momsredovisning lättare att följa. Vissa uppgifter krävs enligt momslagen.',
    category: 'foretagande', tags: ['Fakturering', 'Moms', 'Kundbetalning'],
    body: `En faktura är både ett betalningsunderlag och en del av företagets bokföring. Om den saknar uppgifter kan kunden behöva be om en rättelse och företagets momsrapportering bli svårare att följa.

## Uppgifter på en fullständig faktura

Skatteverket listar bland annat fakturadatum, unikt löpnummer, säljarens momsregistreringsnummer samt köparens namn och adress. Fakturan ska också beskriva varornas mängd och art eller tjänsternas omfattning och art. Datum för leveransen eller utförandet ska anges när det skiljer sig från fakturadatumet och kan fastställas.

Vid omvänd betalningsskyldighet gäller ytterligare uppgifter. Kontrollera Skatteverkets regler för den aktuella typen av försäljning innan du skickar fakturan.

## Gör fakturan begriplig för kunden

Beskriv uppdraget med ord som går att känna igen från offerten eller avtalet. Ange betalningsvillkor, förfallodatum och hur kunden kontaktar dig vid frågor. Skriv också tydligt om priset är inklusive eller exklusive moms, när det är relevant.

## Sätt en kontroll före utskick

Använd en återkommande checklista och kontrollera att kunduppgifter, fakturanummer, period, belopp och moms stämmer. När en faktura behöver ändras ska det finnas en spårbar hantering, inte en tyst ändring av redan bokförd information.

### Snabb check

- Rätt kundnamn och adress.
- Unikt fakturanummer och fakturadatum.
- Tydlig beskrivning av det som sålts.
- Belopp, moms och betalningsuppgifter.
- Eventuella särskilda hänvisningar.

Reglerna har undantag och förenklade fakturor kan vara tillåtna i vissa fall. Kontrollera Skatteverkets fullständiga vägledning för ditt upplägg.`,
    keyTakeaways: ['Fakturans innehåll ska uppfylla reglerna för den aktuella försäljningen.', 'Tydlig koppling till offert och leverans underlättar kundens kontroll.', 'Omvänd betalningsskyldighet kan kräva extra uppgifter.'],
    sources: [{ label: 'Skatteverket: momslagens regler om fakturering', url: 'https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momslagensregleromfakturering.4.58d555751259e4d66168000403.html' }],
  }),
  guide({
    id: 'guide-annual-report', slug: 'arsredovisning-aktiebolag-datum-och-rutiner',
    title: 'Årsredovisning i aktiebolag: börja förberedelserna innan bokslutet',
    ingress: 'Styrelsen ansvarar för att årsredovisningen upprättas och skickas in. Med löpande avstämningar blir bokslutet mindre av ett sista minuten-projekt.',
    category: 'foretagande', tags: ['Årsredovisning', 'Aktiebolag', 'Bokslut'],
    body: `Alla aktiebolag ska upprätta en årsredovisning och skicka den till Bolagsverket. Den ska ha kommit in senast sju månader efter räkenskapsårets slut. Det är styrelsens ansvar, även om redovisningsarbetet sköts med extern hjälp.

## Samla underlagen löpande

Börja med att stämma av bankkonton, kundfordringar och leverantörsskulder. Gå igenom lager, inventarier, lån och eventuella periodiseringar. Spara avtal och beslut som påverkar bolagets ställning och resultat.

En månads- eller kvartalsvis avstämning gör det lättare att upptäcka saknade kvitton och felaktiga konteringar. Den ger också ägare och styrelse bättre information under året, i stället för att allt kommer först när bokslutet ska göras.

## Planera bolagsstämmans och inlämningens datum

Lägg upp en tidsplan bakåt från sista inlämningsdagen. Räkna in tid för bokslutsarbete, styrelsens genomgång, underskrift och årsstämma. Kontrollera Bolagsverkets aktuella instruktioner för hur årsredovisningen ska lämnas in.

## Följ upp efter inlämningen

Spara den fastställda årsredovisningen tillsammans med protokoll och underlag. Använd utfallet för att uppdatera likviditetsplan, budget och eventuella finansieringsbehov.

### Årsrutinen i korthet

- Stäm av bokföringen löpande.
- Dokumentera viktiga beslut och avtal.
- Lägg in datum för bokslut, stämma och inlämning.
- Kontrollera att årsredovisningen kommit in och registrerats.

Bolagsform och storlek påverkar vad årsredovisningen ska innehålla. Följ Bolagsverkets vägledning och ta hjälp när redovisningsfrågan kräver en bedömning.`,
    keyTakeaways: ['Årsredovisningen ska normalt lämnas senast sju månader efter räkenskapsårets slut.', 'Styrelsen ansvarar för att den blir upprättad och inlämnad.', 'Löpande avstämningar minskar arbetet vid bokslut.'],
    sources: [{ label: 'Bolagsverket: aktiebolag och årsredovisning', url: 'https://bolagsverket.se/foretag/aktiebolag.475.html' }],
  }),
  guide({
    id: 'guide-beneficial-owner', slug: 'verklig-huvudman-anmalan-for-aktiebolag',
    title: 'Verklig huvudman: vad behöver ett aktiebolag reda ut?',
    ingress: 'Aktiebolag ska utreda vem som ytterst äger eller kontrollerar företaget och anmäla uppgifterna till Bolagsverket. Även förändringar behöver följas upp.',
    category: 'foretagande', tags: ['Bolagsverket', 'Ägande', 'Aktiebolag'],
    author: { name: 'Abdullah Alwaki', role: 'Skribent', initials: 'AA', bio: '' },
    body: `Ett aktiebolag ska ta reda på om det finns en eller flera verkliga huvudmän och anmäla uppgifterna till Bolagsverket. En verklig huvudman är den person som ytterst äger eller kontrollerar bolaget, direkt eller genom andra arrangemang.

## Ägande är inte den enda formen av kontroll

Kontroll kan exempelvis följa av röstandelar, rätt att utse styrelseledamöter eller avtal. Bolagsverket beskriver mer än 25 procent av rösterna som ett exempel på kontroll, men bolaget ska utreda hela ägar- och kontrollbilden. Närståendes innehav kan i vissa situationer räknas samman.

Det kan också finnas ett bolag där ingen person kan identifieras som verklig huvudman. Då behöver företaget ändå följa Bolagsverkets instruktioner för att anmäla utfallet av utredningen.

## Dokumentera hur ni kom fram till svaret

Spara ägarbild, rösträtt, aktieägaravtal och andra relevanta handlingar. Det gör det lättare att visa hur bedömningen gjordes och att upptäcka när en förändring påverkar anmälan.

## Uppdatera när något förändras

Om ägande eller kontroll ändras behöver bolaget utreda uppgifterna på nytt och vid behov lämna en ny anmälan. Utse gärna en ansvarig som kontrollerar registret i samband med större ägarförändringar.

### Kontrollista

- Kartlägg direkta och indirekta ägare.
- Kontrollera röster, styrelserätt och relevanta avtal.
- Dokumentera bedömningen.
- Anmäl uppgifterna och följ upp förändringar.

Bedömningen kan bli komplicerad i koncerner eller när avtal påverkar kontrollen. Följ Bolagsverkets vägledning och sök juridisk rådgivning vid osäkerhet.`,
    keyTakeaways: ['Bolaget ska utreda den yttersta ägar- och kontrollbilden.', 'Kontroll kan uppstå genom mer än aktieägande.', 'Ändrade ägarförhållanden kan kräva en ny utredning och anmälan.'],
    sources: [{ label: 'Bolagsverket: om verklig huvudman i aktiebolag', url: 'https://bolagsverket.se/foretag/aktiebolag/omverklighuvudmaniaktiebolag.811.html' }],
  }),
  guide({
    id: 'guide-ecommerce-consumer', slug: 'sjalja-online-till-konsument-information-angerratt',
    title: 'Sälja på nätet till privatpersoner: informationen som ska finnas före köp',
    ingress: 'E-handel med konsumenter kräver tydlig information om säljaren, priset och villkoren. Distansavtal omfattas som huvudregel av ångerrätt.',
    category: 'naringsliv', tags: ['E-handel', 'Konsumenträtt', 'Ångerrätt'],
    body: `När ett företag säljer till privatpersoner på nätet behöver köparen få viktig information innan avtalet ingås. Det gäller bland annat företagets identitet, produktens egenskaper, totalpris och villkor för leverans och betalning.

## Gör köpvillkoren lätta att hitta

Konsumentverket beskriver informationskrav för distansavtal. Konsumenten ska få veta om ångerrätt gäller, hur lång fristen är och hur den används. Som huvudregel är ångerfristen 14 dagar, men det finns undantag och särskilda regler för olika varor och tjänster.

Om rätt information om ångerrätten saknas kan fristen förlängas. Webbplatsen ska också ha en ångerfunktion när avtalet ingås där, enligt de regler som gäller för köpet.

## Granska hela köpresan

Kontrollera produkttext, pris, fraktkostnad, betalningssteg, orderbekräftelse och information om returer. Kunden ska förstå vad som beställs och vad den totala kostnaden blir innan köpet slutförs.

## Skilj på konsument- och företagsköp

Distansavtalsreglerna gäller konsumenter och inte på samma sätt när företag handlar av varandra. Om webbutiken säljer till båda grupperna behöver villkoren vara tydliga med vem som köper och vilka regler som gäller.

### Före lansering

- Visa säljarens kontaktuppgifter och totalpris.
- Beskriv leverans, betalning, reklamation och retur.
- Kontrollera ångerinformation och eventuella undantag.
- Testa att informationen går att hitta i mobilen.

Regler beror på produkt och försäljningsupplägg. Granska Konsumentverkets vägledning innan webbutiken öppnar.`,
    keyTakeaways: ['Konsumenten ska få viktig avtalsinformation före köpet.', 'Distansköp omfattas som huvudregel av 14 dagars ångerrätt, med undantag.', 'Informationen ska följa med genom hela köpresan.'],
    sources: [{ label: 'Konsumentverket: informationskrav vid distansavtal för företag', url: 'https://www.konsumentverket.se/marknadsratt-foretag/informationskrav-vid-distansavtal-regler-for-foretag/' }],
  }),
  guide({
    id: 'guide-consulting-pricing', slug: 'sa-satter-du-pris-pa-konsulttjanster',
    title: 'Så sätter du pris på konsulttjänster utan att räkna på bara arbetstimmen',
    ingress: 'Ett hållbart konsultpris behöver täcka mer än tiden i kundmötet. Räkna även med försäljning, administration, ledighet och kostnader mellan uppdrag.',
    category: 'naringsliv', tags: ['Konsult', 'Prissättning', 'Lönsamhet'],
    body: `Ett timpris kan se konkurrenskraftigt ut och ändå ge för lite kvar när årets kostnader är betalda. För en konsult behöver priset bära både leveranstid och allt arbete som inte faktureras direkt.

## Börja med företagets kostnadsbild

Samla fasta kostnader som programvara, försäkring, redovisning, utrustning och lokaler. Lägg till den ersättning du behöver för arbete, skatter och sociala avgifter beroende på företagsform. Dela inte bara årskostnaden med alla årets arbetstimmar: en del tid går till försäljning, kompetensutveckling, administration och återhämtning.

## Uppskatta debiterbar tid realistiskt

Gör en prognos över hur många timmar du rimligen kan sälja under ett år. Räkna med luckor mellan projekt och variation mellan månader. Om du säljer projektpris behöver även omfattning, ändringar och kundens medverkan beskrivas tydligt.

## Testa priset mot kundvärdet och marknaden

Kostnadsbasen ger ett golv, men kundens problem och alternativ påverkar vad erbjudandet är värt. Intervjua kunder, jämför relevanta konkurrenter och följ upp hur ofta offerter accepteras. Målet är inte att vinna alla affärer utan att förstå vilka uppdrag som är lönsamma.

### En enkel modell

- Beräkna årliga kostnader och önskad ersättning.
- Uppskatta realistiska debiterbara timmar.
- Lägg in buffert för frånvaro och ojämnt inflöde.
- Följ upp faktisk marginal per projekt.

Pris påverkas av kompetens, bransch och avtal. Kontrollera även moms, betalningsvillkor och hur uppdragets omfattning dokumenteras.`,
    keyTakeaways: ['Priset behöver täcka både leveranstid och företagets övriga arbete.', 'Realistisk debiterbar tid är viktigare än årets alla arbetstimmar.', 'Följ upp marginal och offertutfall för att justera modellen.'],
    sources: [{ label: 'Verksamt: affärsplan och företagets ekonomi', url: 'https://verksamt.se/starta-foretag/forbered/affarsplan' }],
  }),
  guide({
    id: 'guide-public-procurement', slug: 'smaforetag-lamna-anbud-offentlig-upphandling',
    title: 'Offentlig upphandling för små företag: så hittar du rätt affär',
    ingress: 'Kommuner och myndigheter köper allt från IT-stöd till hantverk och rådgivning. En bevakning med tydliga sökord hjälper små leverantörer att hitta uppdrag som passar.',
    category: 'naringsliv', tags: ['Upphandling', 'Småföretag', 'Anbud'],
    body: `Offentliga verksamheter köper varor och tjänster genom upphandlingar. Även mindre företag kan lämna anbud, men det kräver att uppdragets krav och tidsplan går att hantera med verksamhetens resurser.

## Hitta relevanta annonser

Upphandlingsmyndigheten beskriver hur annonser publiceras i registrerade annonsdatabaser och, för upphandlingar över EU:s tröskelvärden, även i TED. Det finns ingen enda nationell databas som täcker allt. En leverantör kan därför behöva söka i fler än en tjänst.

Skapa bevakningar med produktområden, geografi och CPV-koder som passar företagets erbjudande. Börja med annonser där leveranskrav, omfattning och tidsplan är realistiska.

## Läs kraven före du räknar på priset

Gå igenom obligatoriska krav, avtalsperiod, försäkringar, referenser och hur anbudet ska lämnas. Frågor ska ställas genom upphandlingens angivna kanal och inom tidsfristen. Ett starkt pris kan inte kompensera för ett missat ska-krav.

## Bygg ett återanvändbart anbudsunderlag

Samla företagsfakta, referensuppdrag, certifikat och beskrivningar av arbetssätt. Anpassa ändå varje svar till upphandlingen och kontrollera att dokumenten är aktuella.

### Innan du lämnar anbud

- Bekräfta att leveransen ryms i kapaciteten.
- Markera alla krav och sista svarsdatum.
- Räkna på hela avtalsperiodens kostnader.
- Lämna anbudet i rätt system och spara kvittot.

Upphandlingsvillkor varierar mellan affärer. Läs alltid hela annonsen och bilagorna.`,
    keyTakeaways: ['Upphandlingar annonseras i flera registrerade databaser.', 'Granska ska-krav och leveranskapacitet före prissättning.', 'Återanvändbara underlag sparar tid men varje anbud behöver anpassas.'],
    sources: [
      { label: 'Upphandlingsmyndigheten: hitta affären i offentlig sektor', url: 'https://www.upphandlingsmyndigheten.se/gora-affarer-med-offentlig-sektor/hitta-affaren-i-offentlig-sektor/' },
      { label: 'Upphandlingsmyndigheten: små och medelstora företag', url: 'https://www.upphandlingsmyndigheten.se/inkopsprocessen/forbered-upphandling/sma-och-medelstora-foretag/' },
    ],
  }),
  guide({
    id: 'guide-gdpr-small-business', slug: 'gdpr-for-sma-foretag-borja-med-kartlaggning',
    title: 'GDPR för små företag: börja med att ta reda på vilka uppgifter ni har',
    ingress: 'Kundregister, nyhetsbrev och personaluppgifter innebär ansvar för personuppgifter. En enkel inventering visar vad företaget samlar in, varför och vem som kommer åt det.',
    category: 'tech-innovation', tags: ['GDPR', 'Personuppgifter', 'Digital säkerhet'],
    body: `GDPR gäller företag som behandlar personuppgifter i sin verksamhet. För ett mindre företag kan uppgifterna finnas i kundsystem, fakturor, mejl, webbformulär och personaladministration.

## Kartlägg ändamål och uppgifter

Skriv ned vilka uppgifter som samlas in, varifrån de kommer, varför företaget behöver dem och vem som får tillgång. IMY lyfter fram att företaget behöver känna till vilka personuppgifter som hanteras i olika delar av verksamheten och till vem uppgifterna lämnas ut.

Samla inte in fler uppgifter än vad det tydliga ändamålet kräver. Bestäm hur länge uppgifterna behöver sparas och hur de raderas eller arkiveras när behovet upphör. Bokförings- och andra lagkrav kan påverka hur länge vissa handlingar måste bevaras.

## Se över leverantörer och behörigheter

Om en extern tjänst behandlar personuppgifter för företagets räkning behöver ansvar och instruktioner vara tydliga. Kontrollera avtal, åtkomst, säkerhetsrutiner och hur företaget får ut eller raderar information när tjänsten avslutas.

Begränsa behörighet efter arbetsuppgift och ta bort konton när någon slutar. Utse en ansvarig för frågor och incidenter så att medarbetare vet vart de ska vända sig.

### Börja med fyra frågor

- Vilka personuppgifter hanterar vi?
- Varför behöver vi dem?
- Vem har åtkomst och vilka leverantörer hjälper till?
- När ska uppgifterna raderas eller ses över?

GDPR-kraven beror på behandlingens syfte och risker. Använd IMY:s vägledning och gör en bedömning för företagets egna flöden.`,
    keyTakeaways: ['Inventera uppgifter, ändamål, åtkomst och leverantörer.', 'Spara inte personuppgifter längre än verksamheten och reglerna kräver.', 'Gör ansvar och incidentvägar begripliga för medarbetarna.'],
    sources: [{ label: 'IMY: företags hantering av personuppgifter', url: 'https://www.imy.se/verksamhet/dataskydd/dataskydd-pa-olika-omraden/foretag/' }],
  }),
  guide({
    id: 'guide-cyber-basics', slug: 'cybersakerhet-smaforetag-backup-och-konton',
    title: 'Cybersäkerhet i ett litet företag börjar med konton och säkerhetskopior',
    ingress: 'Små bolag behöver inte börja med komplicerade system. Skydda de viktigaste kontona, gör säkerhetskopior och bestäm vem som agerar om något slutar fungera.',
    category: 'tech-innovation', tags: ['Cybersäkerhet', 'Säkerhetskopiering', 'Småföretag'],
    body: `E-post, kundregister och ekonomisystem är ofta centrala för den dagliga driften. Om ett konto kapas eller filer försvinner kan även ett mindre företag få svårt att fakturera, leverera och betala sina räkningar.

## Skydda inloggningarna

Använd unika lösenord och slå på flerfaktorsinloggning där tjänsten erbjuder det. Ge varje person ett eget konto i stället för att dela inloggningar. Ta bort behörigheter när någon byter roll eller lämnar verksamheten.

Var extra noggrann med mejl som uppmanar till snabb betalning eller lösenordsbyte. Kontrollera avsändaren via en annan kanal om ett meddelande känns oväntat.

## Testa att säkerhetskopian går att använda

MSB:s vägledning för små företag rekommenderar regelbundna säkerhetskopior och att de skyddas, exempelvis med stark autentisering eller genom att extern lagring kopplas bort efter kopieringen. En backup som aldrig testas kan visa sig vara ofullständig när den behövs.

## Bestäm vem som gör vad

Skriv en kort plan med kontaktpersoner, leverantörernas supportvägar och vilka tjänster som måste återställas först. Notera var viktig information lagras och hur företaget når den om ordinarie dator inte fungerar.

### En startlista

- Aktivera flerfaktorsinloggning på viktiga konton.
- Gör regelbundna säkerhetskopior och prova återställning.
- Begränsa behörigheter och undvik delade konton.
- Skriv ned en enkel plan för avbrott och incidenter.

Säkerhetsbehoven skiljer sig mellan verksamheter. Kartlägg vilka data som är mest kritiska och prioritera skyddet därefter.`,
    keyTakeaways: ['Skydda e-post och administratörskonton först.', 'En säkerhetskopia behöver testas, inte bara skapas.', 'En kort incidentplan gör det tydligare vem som agerar.'],
    sources: [{ label: 'MSB: informationssäkerhet för små företag', url: 'https://rib.msb.se/filer/pdf/28741.pdf' }],
  }),
  guide({
    id: 'guide-business-expenses', slug: 'foretagskostnad-eller-privat-utgift-sa-resonerar-du',
    title: 'Företagskostnad eller privat utgift? Så gör du bedömningen spårbar',
    ingress: 'En utgift blir inte avdragsgill bara för att företaget betalar den. Börja med kopplingen till verksamheten och spara underlaget som visar vad inköpet avser.',
    category: 'ekonomi-politik', tags: ['Avdrag', 'Bokföring', 'Kostnader'],
    body: `När en betalning görs från företagskontot är det fortfarande viktigt att avgöra vad utgiften avser. Skatteverket beskriver huvudregeln som att kostnader ska behövas för att bedriva verksamheten. Privata kostnader får inte dras av.

## Beskriv kopplingen till verksamheten

Fråga vilket arbete, uppdrag eller vilken funktion inköpet stödjer. Ett verktyg som behövs i den dagliga leveransen är lättare att motivera än en blandad privat och professionell utgift. Om något används både privat och i verksamheten kan särskilda regler och proportionering bli aktuella.

## Spara mer än bara betalningsbeviset

Kvitto eller faktura visar att en betalning skett, men en kort anteckning kan behövas för att förklara sammanhanget. Notera exempelvis vilket kundprojekt resan gällde eller vilka deltagare som deltog vid ett arbetsmöte. Följ företagets rutin för attest och arkivering.

## Skilj på kostnad och investering

Vissa inköp kan dras av direkt, medan andra ska fördelas över flera år enligt reglerna om avskrivning. Det gäller bland annat vissa inventarier. Bedömningen påverkas av belopp, användning och gällande gränser.

### Före bokföring

- Är inköpet kopplat till verksamheten?
- Finns en tydlig faktura eller ett kvitto?
- Behöver inköpet fördelas över flera år?
- Är det en blandad privat och företagsmässig användning?

Skattefrågor kan ha undantag och schabloner. Kontrollera Skatteverkets vägledning för den specifika kostnaden.`,
    keyTakeaways: ['Kostnaden ska ha en koppling till företagets verksamhet.', 'Dokumentera syftet när kvittot inte berättar hela historien.', 'Vissa inköp skrivs av över tid i stället för att dras av direkt.'],
    sources: [{ label: 'Skatteverket: avdrag för företag', url: 'https://www.skatteverket.se/avdragforetag' }],
  }),
  guide({
    id: 'guide-unpaid-invoice', slug: 'obetald-faktura-rutin-for-foretag',
    title: 'Obetald faktura: en lugn rutin från förfallodag till nästa åtgärd',
    ingress: 'En tydlig uppföljning skyddar kassaflödet och hjälper företaget att agera konsekvent. Börja med att kontrollera fakturan och dokumentera varje kontakt.',
    category: 'foretagande', tags: ['Fakturor', 'Likviditet', 'Kundrelationer'],
    body: `En försenad betalning kan snabbt påverka ett litet företags likviditet. En förutbestämd rutin gör att uppföljningen blir saklig och att ingen kundfaktura faller mellan stolarna.

## Kontrollera underlaget först

Bekräfta att fakturan skickats till rätt mottagare, att den innehåller rätt uppgifter och att betalningen inte redan kommit in. Kontrollera också om kunden har hört av sig om en invändning eller väntar på komplettering.

## Följ upp skriftligt och tydligt

Skicka en vänlig påminnelse med fakturanummer, belopp, förfallodatum och betalningsuppgifter. Hänvisa till avtalet och be kunden meddela om något behöver rättas. Spara datum och kopia på kontakten i kundhistoriken.

## Eskalera enligt en bestämd process

Om betalning uteblir kan företaget överväga nästa steg, exempelvis inkasso eller ansökan om betalningsföreläggande. Kronofogden beskriver hur företag kan ansöka när en skuld inte betalats. Innan dess behöver fordran vara tydlig och hanteringen följa gällande regler.

### Förebygg återkommande förseningar

- Kontrollera kredit- och kunduppgifter utifrån risk.
- Sätt betalningsvillkor i offert och avtal.
- Fakturera så snart leveransen och underlaget är klart.
- Följ upp öppna poster varje vecka.

Om kunden bestrider fakturan bör företaget reda ut sakfrågan och dokumentera kommunikationen. Regler kring avgifter och indrivning beror på situationen, så kontrollera myndighetsvägledning innan du agerar.`,
    keyTakeaways: ['Kontrollera faktura och betalning innan du skickar en påminnelse.', 'Dokumentera kontakten och följ en konsekvent rutin.', 'Vid tvist behöver sakfrågan redas ut innan nästa steg.'],
    sources: [{ label: 'Kronofogden: du vill få betalt', url: 'https://www.kronofogden.se/du-har-krav-mot-nagon/du-vill-fa-ett-beslut-om-ditt-krav-forelaggande/du-vill-fa-betalt' }],
  }),
  guide({
    id: 'guide-eu-services', slug: 'salja-konsulttjanster-till-eu-foretag-moms',
    title: 'Sälja konsulttjänster till EU-företag: kontrollera moms och köpare',
    ingress: 'När ett svenskt företag säljer tjänster över gränsen påverkar köparens status och tjänstens art hur momsen hanteras. Börja med att identifiera affären innan fakturan skickas.',
    category: 'ekonomi-politik', tags: ['EU', 'Moms', 'Export'],
    body: `Svenska konsulter kan sälja till kunder i andra EU-länder utan att möta kunden fysiskt. Momsbehandlingen beror bland annat på om köparen är ett företag eller en privatperson och vilken typ av tjänst som säljs.

## Ta reda på vem som köper

För en tjänst enligt huvudregeln som säljs till ett beskattningsbart företag i ett annat EU-land ska säljaren normalt inte ta ut svensk moms. Köparen redovisar i stället momsen i sitt land. Säljaren behöver kontrollera köparens momsregistreringsnummer och dokumentera affären.

## Kontrollera om tjänsten omfattas av ett undantag

Vissa tjänster, exempelvis sådana som har koppling till fastighet, evenemang eller transport, följer särskilda regler. Därför räcker det inte att se att kunden finns i ett annat EU-land. Tjänstens art och var den anses tillhandahållen kan ändra bedömningen.

## Fakturera och rapportera korrekt

När omvänd betalningsskyldighet gäller ska fakturan innehålla relevanta uppgifter och en hänvisning till omvänd betalningsskyldighet. Försäljningen kan också behöva redovisas i momsdeklaration och periodisk sammanställning.

### Innan första EU-uppdraget

- Bekräfta kundens företagsstatus och VAT-nummer.
- Beskriv tjänsten och var den anses omsatt.
- Kontrollera om ett undantag gäller.
- Stäm av faktura, momsdeklaration och periodisk sammanställning.

Internationell moms har flera undantag. Följ Skatteverkets anvisningar för just den tjänst och köpare som ingår i affären.`,
    keyTakeaways: ['Köparens status påverkar momsbedömningen.', 'Vissa tjänster har undantagsregler.', 'Fakturering och periodisk rapportering kan kräva extra uppgifter.'],
    sources: [{ label: 'Skatteverket: sälja tjänster till andra EU-länder', url: 'https://www.skatteverket.se/foretagorganisationer/moms/momsvidhandelmedeulander/momsvidinternationelltjanstehandel.4.76a43be412206334b89800010696.html' }],
  }),
  guide({
    id: 'guide-ecommerce-operations', slug: 'starta-ehandel-checklista-betalning-leverans-retur',
    title: 'Starta e-handel: planera betalning, leverans och returer före lansering',
    ingress: 'En webbutik är mer än en produktkatalog. Lager, kundservice, betalningar och returer behöver fungera tillsammans från första ordern.',
    category: 'naringsliv', tags: ['E-handel', 'Starta företag', 'Kundupplevelse'],
    body: `Det är lätt att fokusera på webbdesignen när en e-handel ska öppna. Men den dagliga driften avgör om kunderna får rätt produkt, i tid och med tydliga villkor.

## Bestäm hur ordern ska levereras

Välj hur lagersaldo uppdateras, vem som packar och hur transporten följs upp. Om en vara tar slut eller leveransen blir försenad behöver kunden få korrekt information och veta vem den kan kontakta.

## Gör kostnader och villkor tydliga

Visa totalpris och fraktkostnad före köp. Skriv ut vilka betalningssätt som erbjuds, leveranstid, reklamationsväg och hur returer hanteras. Distansförsäljning till konsumenter omfattas som huvudregel av ångerrätt, men reglerna innehåller undantag som beror på varan eller tjänsten.

## Följ upp marginalen per order

Räkna in betalavgifter, plock och pack, frakt, returer och kundservice när du bedömer lönsamheten. Omsättning från en order är inte samma sak som täckningsbidraget efter alla rörliga kostnader.

### Testa före lansering

- Lägg en testorder från mobil och dator.
- Kontrollera orderbekräftelse och lagerstatus.
- Testa återbetalning och returflöde.
- Säkerställ att kundservice kan hitta orderinformation.

E-handel påverkas av konsument-, moms- och produktspecifika regler. Gå igenom myndighetskraven för sortiment och målmarknad innan lansering.`,
    keyTakeaways: ['Planera orderflödet, inte bara själva webbplatsen.', 'Visa totalpris och villkor före köp.', 'Mät marginalen efter frakt, betalning och returer.'],
    sources: [
      { label: 'Konsumentverket: informationskrav vid distansavtal', url: 'https://www.konsumentverket.se/marknadsratt-foretag/informationskrav-vid-distansavtal-regler-for-foretag/' },
      { label: 'Skatteverket: e-handel till privatpersoner', url: 'https://www.skatteverket.se/foretag/drivaforetag/branscher/ehandeltillprivatpersoner.4.96cca41179bad4b1aa8b90.html' },
    ],
  }),
  guide({
    id: 'guide-year-end-reconciliation', slug: 'bokslut-forberedelser-stam-av-foretaget-lopande',
    title: 'Förbered bokslutet löpande: avstämningarna som gör skillnad',
    ingress: 'Ett ordnat bokslut börjar långt före räkenskapsårets sista dag. Regelbundna avstämningar ger företaget bättre beslutsunderlag och färre sena överraskningar.',
    category: 'ekonomi-politik', tags: ['Bokslut', 'Bokföring', 'Ekonomi'],
    body: `När bokslutet närmar sig behöver företagets siffror stämma med verkliga fordringar, skulder och tillgångar. Den som väntar till årets sista veckor riskerar att sakna underlag eller upptäcka avvikelser när tiden är knapp.

## Stäm av bank och kundfordringar

Jämför bokförda bankkonton med kontoutdrag och kontrollera att inbetalningar matchats mot rätt fakturor. Gå igenom kundfordringar och notera poster som är sena, bestridda eller behöver följas upp.

## Gå igenom inköp och inventarier

Kontrollera att leverantörsfakturor kommit med, att utlägg har underlag och att större inköp klassificerats rätt. Lagerföretag behöver planera inventering och dokumentera hur värdet har räknats fram.

## Identifiera periodiseringar

Fakturadatum och betalningsdatum säger inte alltid vilken period en kostnad eller intäkt hör till. Företag som använder faktureringsmetoden behöver bland annat hantera periodiseringar och värderingar enligt tillämpliga redovisningsregler.

### Avstämning under året

- Stäm av bankkonton varje månad.
- Följ upp obetalda kund- och leverantörsfakturor.
- Spara underlag kopplade till större beslut och inköp.
- Gör en preliminär genomgång av lager och tillgångar före årsskiftet.

Vilka bokslutsmoment som krävs beror på företagsform och regelverk. Använd aktuell vägledning från Skatteverket och Bokföringsnämnden.`,
    keyTakeaways: ['Bokslutet blir enklare när bank, fakturor och underlag stäms av regelbundet.', 'Lager och större inköp kan kräva särskild värdering.', 'Redovisningsmetod och företagsform påverkar bokslutsarbetet.'],
    sources: [{ label: 'Skatteverket: bokföring och bokslut', url: 'https://www.skatteverket.se/foretag/foretagare/bokforingbokslut.4.58d555751259e4d661680006527.html' }],
  }),
  guide({
    id: 'guide-business-change', slug: 'andra-foretagsuppgifter-adress-styrelse-bolagsverket',
    title: 'Flyttar eller byter företaget företrädare? Uppdatera registren i tid',
    ingress: 'Företagets kontaktuppgifter och registrerade företrädare används av myndigheter, kunder och banker. Gör ändringsanmälan när uppgifterna faktiskt ändras.',
    category: 'foretagande', tags: ['Bolagsverket', 'Företagsuppgifter', 'Administration'],
    body: `En flytt, ny styrelse eller ändrad firmateckning kan påverka både företagets post och vem som får företräda bolaget. Om registren inte uppdateras riskerar viktig information att hamna fel eller att avtal fördröjs.

## Ta reda på var uppgiften är registrerad

Ändringar kan behöva göras hos Bolagsverket, Skatteverket eller båda, beroende på vilken uppgift som ändrats. Bolagsverket anger att aktiebolag ska anmäla ändringar av registrerade uppgifter. Verksamt samlar flera e-tjänster för att göra ändringar.

## Kontrollera beslutsordningen

Ändring av styrelse eller firmateckning behöver fattas och dokumenteras enligt bolagets regler. Se till att protokoll och beslut är klara innan anmälan skickas in. Kontrollera även om banken eller avtalsparter behöver få uppdaterade uppgifter.

## Följ upp att ändringen registrerats

Spara kvitto på anmälan och kontrollera företagsuppgifterna efter handläggningen. Uppdatera därefter fakturamall, webbplats, avtal och kontaktlistor. Om bolaget har flera registreringar kan varje ändring kräva en separat åtgärd.

### Enkel ändringsrutin

- Dokumentera beslut och datum.
- Kontrollera vilka myndigheter som ska uppdateras.
- Skicka in ändringen via rätt e-tjänst.
- Följ upp registreringen och meddela berörda parter.

Vilka handlingar som krävs beror på ändringen. Följ myndighetens instruktioner för aktuell företagsform.`,
    keyTakeaways: ['Registrerade uppgifter behöver hållas aktuella.', 'Beslut om styrelse och firmateckning ska dokumenteras.', 'Följ upp ändringen och uppdatera företagets egna handlingar.'],
    sources: [
      { label: 'Bolagsverket: aktiebolag och ändringar', url: 'https://bolagsverket.se/foretag/aktiebolag.475.html' },
      { label: 'Verksamt: ändra uppgifter om företaget', url: 'https://verksamt.se/andra-uppgifter-om-foretag' },
    ],
  }),
  guide({
    id: 'guide-payment-terms', slug: 'betalningsvillkor-foretag-avtal-faktura',
    title: 'Betalningsvillkor mellan företag: skriv det som annars blir en diskussion',
    ingress: 'Otydliga villkor leder lätt till frågor om förfallodag, leverans och vad som händer vid ändringar. En tydlig offert och faktura ger båda parter samma utgångspunkt.',
    category: 'naringsliv', tags: ['Avtal', 'Fakturering', 'Kundrelationer'],
    body: `Betalningsvillkor påverkar företagets kassaflöde och kundens planering. De bör därför vara synliga redan när uppdraget avtalas, inte dyka upp som en överraskning på fakturan.

## Beskriv när betalningen ska ske

Ange betalningsfrist, hur den räknas och vilka uppgifter kunden ska använda vid betalning. För projekt kan delbetalningar kopplas till tydliga milstolpar. Skriv även vad som ingår i priset och hur tilläggsarbete godkänns.

## Bestäm vad som händer om planen ändras

Beskriv hur förseningar, avbeställningar och ändringar i omfattningen hanteras. Om kunden behöver godkänna leveransen innan fakturering, gör det tydligt vem som godkänner och inom vilken tid. Det minskar risken för att fakturan blir stående i en intern process.

## Skapa en enkel uppföljning

Fakturera i nära anslutning till utförd leverans och följ upp öppna poster på fasta dagar. Om betalningen blir sen, kontrollera först att fakturan nått rätt person och att den inte bestridits.

### Punkter att ta med i offerten

- Pris och vad som ingår.
- Betalningsfrist och faktureringsplan.
- Rutiner för ändringar och tillägg.
- Kontaktperson för ekonomi och leverans.
- Hantering av sena betalningar enligt gällande regler.

Avtalsvillkor kan få rättsliga följder. Vid större affärer eller oklara ansvarsfrågor bör företaget låta en rådgivare granska avtalet.`,
    keyTakeaways: ['Avtala om betalningsvillkoren innan arbetet startar.', 'Knyt delbetalningar till tydliga leveranser eller milstolpar.', 'Säkerställ att fakturan når rätt person hos kunden.'],
    sources: [{ label: 'Verksamt: offert och avtal', url: 'https://verksamt.se/avtal-fakturering/offert-och-anbud' }],
  }),
];
