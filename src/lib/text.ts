/** Quita tildes y pasa a minúsculas, para comparar texto escrito por el usuario. */
export const normalize = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
