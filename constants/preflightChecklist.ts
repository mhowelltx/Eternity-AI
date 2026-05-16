// Pre-flight session preparation checklist items.
// 16 items sourced from the NMS Wealth Builder field reference.
// Auto-verified items require save file; manual items are tap-to-confirm.

import { CHECKLIST_ITEM_IDS } from '@/lib/saveParser/keyMap';

export type VerificationMode = 'auto' | 'manual';
export type ItemCategory = 'fuel' | 'consumables' | 'inventory' | 'tech' | 'external';

export interface InventoryVerification {
  itemId: string;
  minCount: number;
  inventoryScope: 'suit' | 'ship' | 'either';
}

export type AutoVerification =
  | { kind: 'inventory'; spec: InventoryVerification }
  | { kind: 'tech'; spec: { techId: string; scope: 'ship_tech' | 'suit_tech' } }
  | { kind: 'base_building'; spec: { buildingType: string } }
  | { kind: 'free_slots'; minFreeSlots: number };

export interface ChecklistItem {
  id: string;
  label: string;
  description: string;
  verificationMode: VerificationMode;
  autoVerification: AutoVerification | null;
  compoundVerification: InventoryVerification[] | null;
  category: ItemCategory;
}

export const PREFLIGHT_CHECKLIST: ChecklistItem[] = [
  {
    id: 'warp_cells',
    label: 'Warp Cells (20+)',
    description: 'Keep hyperdrive fueled for full trade runs',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'inventory',
      spec: { itemId: CHECKLIST_ITEM_IDS.WARP_CELL, minCount: 20, inventoryScope: 'either' },
    },
    compoundVerification: null,
    category: 'fuel',
  },
  {
    id: 'launch_fuel',
    label: 'Launch Thruster Fuel',
    description: 'Di-hydrogen Jelly or raw Di-hydrogen',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'inventory',
      spec: { itemId: CHECKLIST_ITEM_IDS.DI_HYDROGEN, minCount: 1, inventoryScope: 'either' },
    },
    compoundVerification: null,
    category: 'fuel',
  },
  {
    id: 'life_support',
    label: 'Life Support Gel',
    description: 'Di-hydrogen to keep suit power going',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'inventory',
      spec: { itemId: CHECKLIST_ITEM_IDS.DI_HYDROGEN, minCount: 1, inventoryScope: 'suit' },
    },
    compoundVerification: null,
    category: 'fuel',
  },
  {
    id: 'ion_batteries',
    label: 'Ion Batteries & Power Cells',
    description: 'Emergency power for suit and tools',
    verificationMode: 'manual',
    autoVerification: null,
    compoundVerification: null,
    category: 'consumables',
  },
  {
    id: 'repair_materials',
    label: 'Repair Materials',
    description: 'Ferrite Dust, Carbon, and Oxygen stocked',
    verificationMode: 'auto',
    autoVerification: null,
    compoundVerification: [
      { itemId: CHECKLIST_ITEM_IDS.FERRITE_DUST, minCount: 1, inventoryScope: 'either' },
      { itemId: CHECKLIST_ITEM_IDS.CARBON, minCount: 1, inventoryScope: 'either' },
      { itemId: CHECKLIST_ITEM_IDS.OXYGEN, minCount: 1, inventoryScope: 'either' },
    ],
    category: 'consumables',
  },
  {
    id: 'frigate_fuel',
    label: 'Frigate Fuel Ingredients',
    description: 'Tritium and Di-hydrogen ready for expedition dispatch',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'inventory',
      spec: { itemId: CHECKLIST_ITEM_IDS.TRITIUM, minCount: 1, inventoryScope: 'either' },
    },
    compoundVerification: null,
    category: 'fuel',
  },
  {
    id: 'planetary_charts',
    label: 'Planetary Charts (5+)',
    description: 'Stocked for crash ship runs and distress signals',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'inventory',
      spec: { itemId: CHECKLIST_ITEM_IDS.PLANETARY_CHART, minCount: 5, inventoryScope: 'either' },
    },
    compoundVerification: null,
    category: 'inventory',
  },
  {
    id: 'portable_refiner',
    label: 'Portable Refiner',
    description: 'In inventory for field refining',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'inventory',
      spec: { itemId: CHECKLIST_ITEM_IDS.PORTABLE_REFINER, minCount: 1, inventoryScope: 'either' },
    },
    compoundVerification: null,
    category: 'inventory',
  },
  {
    id: 'free_slots',
    label: 'Free Inventory Slots (3+)',
    description: 'Room for unexpected finds',
    verificationMode: 'auto',
    autoVerification: { kind: 'free_slots', minFreeSlots: 3 },
    compoundVerification: null,
    category: 'inventory',
  },
  {
    id: 'hazard_protection',
    label: 'Hazard Protection Additives',
    description: 'For storm and radiation planet runs',
    verificationMode: 'manual',
    autoVerification: null,
    compoundVerification: null,
    category: 'consumables',
  },
  {
    id: 'shield_health',
    label: 'Shield Batteries & Health Items',
    description: 'Stocked for any combat session',
    verificationMode: 'manual',
    autoVerification: null,
    compoundVerification: null,
    category: 'consumables',
  },
  {
    id: 'cargo_organized',
    label: 'Cargo Inventory Organized',
    description: "Don't leave docked with cargo full",
    verificationMode: 'manual',
    autoVerification: null,
    compoundVerification: null,
    category: 'inventory',
  },
  {
    id: 'economy_scanner',
    label: 'Economy Scanner Installed',
    description: 'Confirmed installed and functional in active ship',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'tech',
      spec: { techId: CHECKLIST_ITEM_IDS.ECONOMY_SCANNER, scope: 'ship_tech' },
    },
    compoundVerification: null,
    category: 'tech',
  },
  {
    id: 'fleet_command',
    label: 'Fleet Command Room Checked',
    description: 'Expeditions debriefed, new dispatches ready',
    verificationMode: 'auto',
    autoVerification: {
      kind: 'base_building',
      spec: { buildingType: CHECKLIST_ITEM_IDS.FLEET_ROOM },
    },
    compoundVerification: null,
    category: 'tech',
  },
  {
    id: 'nexus_quicksilver',
    label: 'Nexus Quicksilver Checked',
    description: "Check today's Quicksilver mission availability",
    verificationMode: 'manual',
    autoVerification: null,
    compoundVerification: null,
    category: 'external',
  },
  {
    id: 'teleport_saved',
    label: 'Teleport Save Set',
    description: 'Bookmark set in any key system to return to',
    verificationMode: 'manual',
    autoVerification: null,
    compoundVerification: null,
    category: 'external',
  },
];
