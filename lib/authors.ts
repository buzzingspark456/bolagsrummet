export const EDITORIAL_STAFF = [
  { name: 'Daniel Eriksson', role: 'Skribent', initials: 'DE', bio: '' },
  { name: 'Esther Marklund', role: 'Skribent', initials: 'EM', bio: '' },
  { name: 'Adam Berggren', role: 'Skribent', initials: 'AB', bio: '' },
  { name: 'Selma Isaksson', role: 'Skribent', initials: 'SI', bio: '' },
] as const;

export function getArticleByline(articleId: string) {
  const hash = [...articleId].reduce((total, character) => total + character.charCodeAt(0), 0);
  return EDITORIAL_STAFF[hash % EDITORIAL_STAFF.length];
}
