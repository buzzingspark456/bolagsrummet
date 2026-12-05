export type AdPosition = 'top-leaderboard' | 'mid-rectangle' | 'sidebar-sticky' | 'in-article';

const bokixUrl = 'https://bokix.se/?utm_source=bolagsrummet&utm_medium=display&utm_campaign=brand';

export const adConfig: Record<AdPosition, { label: string; enabled: boolean; href: string; headline: string; copy: string }> = {
  'top-leaderboard': { label: 'ANNONS', enabled: true, href: bokixUrl, headline: 'Få bättre koll på företagets ekonomi', copy: 'Upptäck Bokix – samla fakturor, kvitton och bokföring i ett och samma verktyg. Prova gratis i 30 dagar.' },
  'mid-rectangle': { label: 'ANNONS', enabled: true, href: bokixUrl, headline: 'Fakturor, kvitton och bokföring – på samma ställe', copy: 'Bokix hjälper dig att samla företagets ekonomiarbete. Upptäck verktyget och prova gratis i 30 dagar.' },
  'sidebar-sticky': { label: 'ANNONS', enabled: true, href: bokixUrl, headline: 'Mer samlat kring företagets ekonomi', copy: 'Håll ordning på fakturor, kvitton och bokföring med Bokix.' },
  'in-article': { label: 'ANNONS', enabled: true, href: bokixUrl, headline: 'Få bättre koll på företagets ekonomi', copy: 'Upptäck Bokix och samla fakturor, kvitton och bokföring i ett verktyg. Prova gratis i 30 dagar.' },
};
