// NMS save file parser entry point.
// See docs/SAVE_FILE_FORMAT.md for format documentation.

import * as FileSystem from 'expo-file-system';
import type { SaveStateContext } from '../eternity/persona';
import {
  parseInventorySlots,
  parseBaseObjects,
  type RawInventorySlot,
  type BaseObject,
} from './inventoryParser';

// Full save parsing remains Phase 2.
export async function parseSaveFile(_filePath: string): Promise<SaveStateContext> {
  throw new Error('Full save file parsing not yet implemented (Phase 2)');
}

// ── Pre-flight inventory extraction ─────────────────────────────────────────
// Reads only the fields needed for checklist verification.
// Does not build a full SaveStateContext.

export interface PreflightInventoryData {
  suitSlots: RawInventorySlot[];
  suitFreeSlots: number;
  suitTotalSlots: number;
  shipSlots: RawInventorySlot[];
  shipTechSlots: RawInventorySlot[];
  freighterBaseObjects: BaseObject[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function extractInventoryForPreflight(
  filePath: string
): Promise<PreflightInventoryData> {
  const raw = await FileSystem.readAsStringAsync(filePath, {
    encoding: FileSystem.EncodingType.UTF8,
  });

  const json: unknown = JSON.parse(raw);

  if (!isRecord(json)) {
    throw new Error('Save file is not a valid JSON object');
  }

  // NMS save files may have a top-level wrapper — navigate to PlayerStateData if present.
  const root = isRecord(json['PlayerStateData']) ? json['PlayerStateData'] : json;

  // Exosuit inventory
  const suitInv = parseInventorySlots(root['Inventory_Suit']);

  // Primary ship — index from PrimaryShip key
  let shipSlots: RawInventorySlot[] = [];
  let shipTechSlots: RawInventorySlot[] = [];
  const primaryShipIndex =
    typeof root['PrimaryShip'] === 'number' ? root['PrimaryShip'] : 0;
  const shipOwnership = root['ShipOwnership'];

  if (Array.isArray(shipOwnership) && shipOwnership.length > primaryShipIndex) {
    const ship = shipOwnership[primaryShipIndex];
    if (isRecord(ship)) {
      shipSlots = parseInventorySlots(ship['Inventory']).slots;
      shipTechSlots = parseInventorySlots(ship['Inventory_TechOnly']).slots;
    }
  }

  // Freighter base objects (for Fleet Command Room detection)
  let freighterBaseObjects: BaseObject[] = [];
  const bases = root['PersistentPlayerBases'];
  if (Array.isArray(bases)) {
    for (const base of bases) {
      if (isRecord(base) && base['IsFreighter'] === true) {
        freighterBaseObjects = parseBaseObjects(base);
        break;
      }
    }
  }

  return {
    suitSlots: suitInv.slots,
    suitFreeSlots: suitInv.freeSlots,
    suitTotalSlots: suitInv.totalSlots,
    shipSlots,
    shipTechSlots,
    freighterBaseObjects,
  };
}
