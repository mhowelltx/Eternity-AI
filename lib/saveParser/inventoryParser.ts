// NMS inventory slot parsing utilities.
// Handles exosuit, ship cargo, ship tech, and freighter base objects.
// All functions accept unknown input and validate with type guards — no any.

export interface RawInventorySlot {
  Id: string;
  Amount: number;
  IsEmpty: boolean;
}

export interface ParsedInventory {
  slots: RawInventorySlot[];
  totalSlots: number;
  usedSlots: number;
  freeSlots: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parseSlot(raw: unknown): RawInventorySlot | null {
  if (!isRecord(raw)) return null;

  const isEmpty = raw['IsEmpty'];
  if (isEmpty === true) {
    return { Id: '', Amount: 0, IsEmpty: true };
  }

  const id = raw['Id'];
  const amount = raw['Amount'];

  if (typeof id !== 'string') return null;
  if (typeof amount !== 'number') return null;

  return {
    Id: id,
    Amount: amount,
    IsEmpty: id === '' || amount === 0,
  };
}

export function parseInventorySlots(rawInventory: unknown): ParsedInventory {
  if (!isRecord(rawInventory)) {
    return { slots: [], totalSlots: 0, usedSlots: 0, freeSlots: 0 };
  }

  const rawSlots = rawInventory['Slots'];
  if (!Array.isArray(rawSlots)) {
    return { slots: [], totalSlots: 0, usedSlots: 0, freeSlots: 0 };
  }

  const slots: RawInventorySlot[] = [];
  for (const raw of rawSlots) {
    const slot = parseSlot(raw);
    if (slot !== null) {
      slots.push(slot);
    }
  }

  const totalSlots = slots.length;
  const usedSlots = slots.filter((s) => !s.IsEmpty && s.Id !== '').length;
  const freeSlots = totalSlots - usedSlots;

  return { slots, totalSlots, usedSlots, freeSlots };
}

export function findItem(
  inventory: ParsedInventory,
  itemId: string
): { found: boolean; count: number } {
  let count = 0;
  for (const slot of inventory.slots) {
    if (!slot.IsEmpty && slot.Id === itemId) {
      count += slot.Amount;
    }
  }
  return { found: count > 0, count };
}

export function findItemInMultiple(
  inventories: ParsedInventory[],
  itemId: string
): { found: boolean; count: number } {
  let total = 0;
  for (const inv of inventories) {
    const result = findItem(inv, itemId);
    total += result.count;
  }
  return { found: total > 0, count: total };
}

export interface BaseObject {
  ObjectID: string;
}

function parseBaseObject(raw: unknown): BaseObject | null {
  if (!isRecord(raw)) return null;
  const id = raw['ObjectID'];
  if (typeof id !== 'string') return null;
  return { ObjectID: id };
}

export function parseBaseObjects(rawBase: unknown): BaseObject[] {
  if (!isRecord(rawBase)) return [];
  const rawObjects = rawBase['Objects'];
  if (!Array.isArray(rawObjects)) return [];

  const objects: BaseObject[] = [];
  for (const raw of rawObjects) {
    const obj = parseBaseObject(raw);
    if (obj !== null) objects.push(obj);
  }
  return objects;
}

export function hasBuildingType(baseObjects: BaseObject[], buildingType: string): boolean {
  return baseObjects.some((o) => o.ObjectID === buildingType);
}
