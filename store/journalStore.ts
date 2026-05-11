// Journal state — session logs, portal vault, planet notes (Phase 4).

import { create } from 'zustand';

export interface PortalAddress {
  id: string;
  glyphs: string;         // 12-character glyph string
  label: string;
  notes: string;
  tags: string[];
  savedAt: string;        // ISO date
}

export interface JournalEntry {
  id: string;
  sessionDate: string;    // ISO date
  title: string;
  notes: string;
  planet?: string;
  system?: string;
  starType?: string;
  rating?: number;        // 1–5
  screenshots?: string[]; // local file URIs
}

interface JournalState {
  entries: JournalEntry[];
  portalVault: PortalAddress[];

  addEntry: (entry: JournalEntry) => void;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => void;
  removeEntry: (id: string) => void;
  addPortalAddress: (address: PortalAddress) => void;
  removePortalAddress: (id: string) => void;
}

export const useJournalStore = create<JournalState>((set) => ({
  entries: [],
  portalVault: [],

  addEntry: (entry) =>
    set((state) => ({ entries: [entry, ...state.entries] })),

  updateEntry: (id, updates) =>
    set((state) => ({
      entries: state.entries.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    })),

  removeEntry: (id) =>
    set((state) => ({ entries: state.entries.filter((e) => e.id !== id) })),

  addPortalAddress: (address) =>
    set((state) => ({ portalVault: [address, ...state.portalVault] })),

  removePortalAddress: (id) =>
    set((state) => ({ portalVault: state.portalVault.filter((a) => a.id !== id) })),
}));
