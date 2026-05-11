// NMS save file key mapping — obfuscated key -> human-readable name.
// Source: https://github.com/zencq/NomNom
// Update this file after major NMS patches that change save key names.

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
