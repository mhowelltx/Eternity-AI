// Galaxy index -> name mapping for NMS.
// Index 0 = Euclid (the starting galaxy).

export const GALAXY_NAMES: Record<number, string> = {
  0: 'Euclid',
  1: 'Hilbert Dimension',
  2: 'Calypso',
  3: 'Hesperius Dimension',
  4: 'Hyades',
  5: 'Ickjamatew',
  6: 'Budullangr',
  7: 'Kikolgallr',
  8: 'Eltiensleen',
  9: 'Eissentam',
  10: 'Elkupalos',
  // ... continues to 255. Add additional galaxies as needed.
};

export function getGalaxyName(index: number): string {
  return GALAXY_NAMES[index] ?? `Galaxy ${index}`;
}
