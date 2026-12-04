export type AdPosition = 'top-leaderboard' | 'mid-rectangle' | 'sidebar-sticky' | 'in-article';

export const adConfig: Record<AdPosition, { label: string; enabled: boolean; href: string; headline: string; copy: string }> = {
  'top-leaderboard': { label: 'ANNONS', enabled: true, href: 'https://bokix.se', headline: 'Bokföring som sköter sig själv', copy: 'Byggt för svenska småföretagare. Testa Bokix gratis.' },
  'mid-rectangle': { label: 'ANNONS', enabled: true, href: 'https://bokix.se', headline: 'Mindre admin. Mer företag.', copy: 'Samla fakturor, kvitton och bokföring på ett ställe.' },
  'sidebar-sticky': { label: 'ANNONS', enabled: true, href: 'https://bokix.se', headline: 'Få bättre koll på företagets ekonomi', copy: 'Upptäck Bokix – prova gratis.' },
  'in-article': { label: 'ANNONS', enabled: true, href: 'https://bokix.se', headline: 'Bokföring utan krångel', copy: 'Se hur Bokix kan förenkla vardagen.' },
};
