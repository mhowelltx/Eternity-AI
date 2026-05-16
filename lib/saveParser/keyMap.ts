// NMS save file key mapping — obfuscated key -> human-readable name.
// Source: https://github.com/zencq/NomNom
// Update this file after major NMS patches that change save key names.

// NMS item IDs used for pre-flight checklist verification.
// TODO: Verify PLANETARY_CHART and PORTABLE_REFINER against NomNom source.
export const CHECKLIST_ITEM_IDS = {
  WARP_CELL: 'FUEL1',
  DI_HYDROGEN: 'DIHYD',
  FERRITE_DUST: 'LAND_IRON',
  CARBON: 'FUEL',
  OXYGEN: 'OXYGEN',
  TRITIUM: 'FUEL2',
  PLANETARY_CHART: 'CHART_T_CRASH',       // TODO: verify — may be CHART_POI_CRASH
  PORTABLE_REFINER: 'UTILITY_PROC_1',     // TODO: verify against NomNom
  ECONOMY_SCANNER: 'SHIPTECH_ECONOMY_SCANNER',
  FLEET_ROOM: 'BUILDABLE_FLEET_CONTROL',
} as const;

export const KEY_MAP: Record<string, string> = {
  // Economy
  F2P: 'Units',
  R1Y: 'Nanites',
  E5W: 'Quicksilver',

  // Location
  GalaxyIndex: 'GalaxyIndex',
  VoxelX: 'VoxelX',
  VoxelY: 'VoxelY',
  VoxelZ: 'VoxelZ',
  SolarSystemIndex: 'SolarSystemIndex',

  // Ships
  ShipOwnership: 'ShipOwnership',
  PrimaryShip: 'PrimaryShip',

  // Multitools
  MultiToolList: 'MultiToolList',

  // Inventory
  Inventory: 'Inventory',
  Inventory_Suit: 'Inventory_Suit',

  // Milestones / quests
  Milestones: 'Milestones',
  MissionProgress: 'MissionProgress',
  AtlasStationAdvancements: 'AtlasStationAdvancements',

  // Bases and fleet
  PersistentPlayerBases: 'PersistentPlayerBases',
  OwnerShip: 'OwnerShip',

  // Companions
  Companions: 'Companions',
};

export function decodeKey(obfuscatedKey: string): string {
  return KEY_MAP[obfuscatedKey] ?? obfuscatedKey;
}
