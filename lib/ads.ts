export type AdPosition = 'top-leaderboard' | 'mid-rectangle' | 'sidebar-sticky' | 'in-article';
export type AdTheme = 'startup' | 'invoice' | 'payroll' | 'bookkeeping';

export type AdCreative = {
  label: string;
  enabled: boolean;
  href: string;
  theme: AdTheme;
  eyebrow: string;
  headline: string;
  copy: string;
  features: string[];
};

const bokixUrl = 'https://bokix.se/?utm_source=bolagsrummet&utm_medium=display&utm_campaign=bokix_contextual';

export const bokixCreatives: Record<AdTheme, AdCreative> = {
  startup: {
    label: 'ANNONS', enabled: true, theme: 'startup',
    href: `${bokixUrl}&utm_content=new-company`, eyebrow: 'NYTT BOLAG',
    headline: 'Nytt bolag? Börja bokföra samma dag.',
    copy: 'Skriv in organisationsnumret. Bokix hämtar företagets grunduppgifter så du kan börja bokföra.',
    features: ['Organisationsnummer', 'Företagsuppgifter', 'Bokföring från dag 1'],
  },
  invoice: {
    label: 'ANNONS', enabled: true, theme: 'invoice',
    href: `${bokixUrl}&utm_content=first-invoice`, eyebrow: 'FÖRSTA KUNDEN',
    headline: 'Skapa din första faktura med koll på uppgifterna.',
    copy: 'Samla kunduppgifter, fakturanummer, rader och moms när du skapar fakturan.',
    features: ['Kunduppgifter', 'Fakturanummer', 'Moms'],
  },
  payroll: {
    label: 'ANNONS', enabled: true, theme: 'payroll',
    href: `${bokixUrl}&utm_content=first-payroll`, eyebrow: 'FÖRSTA ANSTÄLLNINGEN',
    headline: 'Första lönen? Ha koll på varje del.',
    copy: 'Få stöd med skatteavdrag, arbetsgivaravgifter och lönebesked inför första lönen.',
    features: ['Skatt enligt tabell', 'Arbetsgivaravgift', 'Lönebesked'],
  },
  bookkeeping: {
    label: 'ANNONS', enabled: true, theme: 'bookkeeping',
    href: `${bokixUrl}&utm_content=bookkeeping`, eyebrow: 'BOKFÖRING FRÅN DAG ETT',
    headline: 'Få ordning på kvittona medan allt är färskt.',
    copy: 'Fota kvittot, granska bokföringsförslaget och spara underlaget där du bokför.',
    features: ['Kvitto i mobilen', 'Förslag att granska', 'Underlag samlade'],
  },
};

const defaultThemeByPosition: Record<AdPosition, AdTheme> = {
  'top-leaderboard': 'startup',
  'mid-rectangle': 'bookkeeping',
  'sidebar-sticky': 'startup',
  'in-article': 'bookkeeping',
};

export const adConfig: Record<AdPosition, AdCreative> = {
  'top-leaderboard': bokixCreatives[defaultThemeByPosition['top-leaderboard']],
  'mid-rectangle': bokixCreatives[defaultThemeByPosition['mid-rectangle']],
  'sidebar-sticky': bokixCreatives[defaultThemeByPosition['sidebar-sticky']],
  'in-article': bokixCreatives[defaultThemeByPosition['in-article']],
};

export function getBokixAdTheme(article: { title: string; tags: string[]; articleType: string }): AdTheme | null {
  const topic = `${article.title} ${article.tags.join(' ')}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  if (/anstall|arbetsgiv|lon|lonebesked|loneutbetal/.test(topic)) return 'payroll';
  if (/starta|nytt bolag|aktiebolag|enskild firma|foretagsform|bolagsverket|organisationsnummer|registr/.test(topic)) return 'startup';
  if (/faktura|fakturering|kundfaktura/.test(topic)) return 'invoice';
  if (/bokfor|kvitto|underlag/.test(topic)) return 'bookkeeping';

  return article.articleType === 'native' ? 'bookkeeping' : null;
};
