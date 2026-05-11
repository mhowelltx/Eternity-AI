// NMS star type data — class and color information.

export interface StarType {
  class: string;
  color: string;
  description: string;
  rarity: 'common' | 'uncommon' | 'rare' | 'exotic';
}

export const STAR_TYPES: Record<string, StarType> = {
  F: { class: 'F', color: 'Yellow-White', description: 'Warm star', rarity: 'common' },
  G: { class: 'G', color: 'Yellow', description: 'Sun-like star', rarity: 'common' },
  K: { class: 'K', color: 'Orange', description: 'Cool star', rarity: 'common' },
  M: { class: 'M', color: 'Red', description: 'Red dwarf', rarity: 'common' },
  E: { class: 'E', color: 'Green', description: 'Radioactive star', rarity: 'uncommon' },
  O: { class: 'O', color: 'Blue', description: 'Hot blue star', rarity: 'uncommon' },
  B: { class: 'B', color: 'Blue-White', description: 'Giant blue star', rarity: 'uncommon' },
  A: { class: 'A', color: 'White', description: 'White star', rarity: 'uncommon' },
  T: { class: 'T', color: 'Purple', description: 'Exotic star (T-class)', rarity: 'rare' },
  P: { class: 'P', color: 'Teal', description: 'Exotic star (P-class)', rarity: 'rare' },
  U: { class: 'U', color: 'Yellow', description: 'Exotic star (U-class)', rarity: 'exotic' },
};
