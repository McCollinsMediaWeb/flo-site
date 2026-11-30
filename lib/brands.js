import flo from '@/content/seed/flo.json';

export const SEEDS = { 'flo': flo };
export const BRANDS = Object.keys(SEEDS);
export const MAIN = 'flo';

export function isBrand(b) {
  return Object.prototype.hasOwnProperty.call(SEEDS, b);
}
