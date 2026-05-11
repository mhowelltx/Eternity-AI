// Save file state — parsed NMS save context (Phase 2).

import { create } from 'zustand';
import type { SaveStateContext } from '../lib/eternity/persona';

interface SaveState {
  saveContext: SaveStateContext | null;
  isLoaded: boolean;
  loadError: string | null;
  usingManualInput: boolean;

  setSaveContext: (context: SaveStateContext) => void;
  setManualInput: (context: SaveStateContext) => void;
  setLoadError: (error: string) => void;
  clearSave: () => void;
}

export const useSaveStore = create<SaveState>((set) => ({
  saveContext: null,
  isLoaded: false,
  loadError: null,
  usingManualInput: false,

  setSaveContext: (saveContext) =>
    set({ saveContext, isLoaded: true, loadError: null, usingManualInput: false }),

  setManualInput: (saveContext) =>
    set({ saveContext, isLoaded: true, loadError: null, usingManualInput: true }),

  setLoadError: (loadError) => set({ loadError, isLoaded: false }),

  clearSave: () =>
    set({ saveContext: null, isLoaded: false, loadError: null, usingManualInput: false }),
}));
