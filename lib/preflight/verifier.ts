// Pre-flight checklist verification engine.
// Runs each ChecklistItem against parsed inventory data (or flags as manual).

import type {
  ChecklistItem,
  AutoVerification,
  InventoryVerification,
} from '@/constants/preflightChecklist';
import type { PreflightInventoryData } from '@/lib/saveParser';
import {
  findItem,
  findItemInMultiple,
  hasBuildingType,
  type ParsedInventory,
} from '@/lib/saveParser/inventoryParser';

export type VerificationStatus =
  | 'verified'        // auto-confirmed from save file OR manually tapped
  | 'failed'          // auto check ran but condition not met
  | 'no_save'         // auto item but no save file available
  | 'manual_pending'; // manual item, not yet tapped by user

export interface ChecklistItemResult {
  itemId: string;
  status: VerificationStatus;
  verifiedCount?: number;    // populated for quantity items (e.g., 24 warp cells)
  isManuallyChecked: boolean;
}

export interface PreflightResult {
  items: ChecklistItemResult[];
  autoVerifiedCount: number;
  manualCheckedCount: number;
  totalCount: number;
  readinessScore: number;    // verified + manually checked
  hasSaveData: boolean;
}

function suitInventory(data: PreflightInventoryData): ParsedInventory {
  return {
    slots: data.suitSlots,
    totalSlots: data.suitTotalSlots,
    usedSlots: data.suitTotalSlots - data.suitFreeSlots,
    freeSlots: data.suitFreeSlots,
  };
}

function shipInventory(data: PreflightInventoryData): ParsedInventory {
  const slots = data.shipSlots;
  const usedSlots = slots.filter((s) => !s.IsEmpty && s.Id !== '').length;
  return {
    slots,
    totalSlots: slots.length,
    usedSlots,
    freeSlots: slots.length - usedSlots,
  };
}

function shipTechInventory(data: PreflightInventoryData): ParsedInventory {
  const slots = data.shipTechSlots;
  return {
    slots,
    totalSlots: slots.length,
    usedSlots: slots.filter((s) => !s.IsEmpty && s.Id !== '').length,
    freeSlots: 0,
  };
}

function checkInventoryVerification(
  spec: InventoryVerification,
  data: PreflightInventoryData
): { passed: boolean; count: number } {
  const suit = suitInventory(data);
  const ship = shipInventory(data);

  let result: { found: boolean; count: number };

  if (spec.inventoryScope === 'suit') {
    result = findItem(suit, spec.itemId);
  } else if (spec.inventoryScope === 'ship') {
    result = findItem(ship, spec.itemId);
  } else {
    result = findItemInMultiple([suit, ship], spec.itemId);
  }

  const minCount = spec.minCount === 0 ? 1 : spec.minCount;
  return { passed: result.count >= minCount, count: result.count };
}

function runAutoVerification(
  verification: AutoVerification,
  data: PreflightInventoryData
): { passed: boolean; count?: number } {
  switch (verification.kind) {
    case 'inventory': {
      const { passed, count } = checkInventoryVerification(verification.spec, data);
      return { passed, count };
    }
    case 'tech': {
      const tech = shipTechInventory(data);
      const result = findItem(tech, verification.spec.techId);
      return { passed: result.found };
    }
    case 'base_building': {
      const found = hasBuildingType(
        data.freighterBaseObjects,
        verification.spec.buildingType
      );
      return { passed: found };
    }
    case 'free_slots': {
      const passed = data.suitFreeSlots >= verification.minFreeSlots;
      return { passed, count: data.suitFreeSlots };
    }
  }
}

function verifyItem(
  item: ChecklistItem,
  inventoryData: PreflightInventoryData | null,
  manualChecks: ReadonlySet<string>
): ChecklistItemResult {
  const isManuallyChecked = manualChecks.has(item.id);

  if (item.verificationMode === 'manual') {
    return {
      itemId: item.id,
      status: isManuallyChecked ? 'verified' : 'manual_pending',
      isManuallyChecked,
    };
  }

  // Auto verification
  if (inventoryData === null) {
    return {
      itemId: item.id,
      status: 'no_save',
      isManuallyChecked: false,
    };
  }

  // Compound verification (all sub-checks must pass)
  if (item.compoundVerification !== null) {
    const allPass = item.compoundVerification.every(
      (spec) => checkInventoryVerification(spec, inventoryData).passed
    );
    return {
      itemId: item.id,
      status: allPass ? 'verified' : 'failed',
      isManuallyChecked: false,
    };
  }

  // Single auto verification
  if (item.autoVerification !== null) {
    const { passed, count } = runAutoVerification(item.autoVerification, inventoryData);
    return {
      itemId: item.id,
      status: passed ? 'verified' : 'failed',
      verifiedCount: count,
      isManuallyChecked: false,
    };
  }

  // Auto item with no verification spec — treat as no_save
  return { itemId: item.id, status: 'no_save', isManuallyChecked: false };
}

export function verifyChecklist(
  items: ChecklistItem[],
  inventoryData: PreflightInventoryData | null,
  manualChecks: ReadonlySet<string>
): PreflightResult {
  const results = items.map((item) => verifyItem(item, inventoryData, manualChecks));

  const autoVerifiedCount = results.filter(
    (r) => r.status === 'verified' && !r.isManuallyChecked
  ).length;
  const manualCheckedCount = results.filter(
    (r) => r.status === 'verified' && r.isManuallyChecked
  ).length;
  const readinessScore = results.filter((r) => r.status === 'verified').length;

  return {
    items: results,
    autoVerifiedCount,
    manualCheckedCount,
    totalCount: items.length,
    readinessScore,
    hasSaveData: inventoryData !== null,
  };
}
