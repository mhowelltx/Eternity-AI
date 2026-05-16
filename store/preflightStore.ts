// Zustand store for pre-flight checklist state.
// Manual check-offs persist to AsyncStorage, reset daily at session start.

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { PreflightResult } from '@/lib/preflight/verifier';

const MANUAL_CHECKS_KEY = 'preflight_manual_checks';
const PREFLIGHT_DATE_KEY = 'preflight_date';

function todayString(): string {
  return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
}

interface PreflightState {
  manualChecks: Set<string>;
  lastResult: PreflightResult | null;

  toggleManualCheck: (itemId: string) => void;
  setResult: (result: PreflightResult) => void;
  resetForNewSession: () => void;
  loadPersistedChecks: () => Promise<void>;
  persistChecks: (checks: Set<string>) => Promise<void>;
}

export const usePreflightStore = create<PreflightState>((set, get) => ({
  manualChecks: new Set<string>(),
  lastResult: null,

  toggleManualCheck: (itemId) => {
    const current = new Set(get().manualChecks);
    if (current.has(itemId)) {
      current.delete(itemId);
    } else {
      current.add(itemId);
    }
    set({ manualChecks: current });
    get().persistChecks(current);
  },

  setResult: (result) => set({ lastResult: result }),

  resetForNewSession: () => {
    const empty = new Set<string>();
    set({ manualChecks: empty });
    get().persistChecks(empty);
  },

  loadPersistedChecks: async () => {
    try {
      const [storedDate, storedChecks] = await Promise.all([
        AsyncStorage.getItem(PREFLIGHT_DATE_KEY),
        AsyncStorage.getItem(MANUAL_CHECKS_KEY),
      ]);

      const today = todayString();

      if (storedDate !== today) {
        // New day — reset checks
        const empty = new Set<string>();
        set({ manualChecks: empty });
        await Promise.all([
          AsyncStorage.setItem(PREFLIGHT_DATE_KEY, today),
          AsyncStorage.setItem(MANUAL_CHECKS_KEY, JSON.stringify([])),
        ]);
        return;
      }

      if (storedChecks) {
        const parsed: unknown = JSON.parse(storedChecks);
        if (Array.isArray(parsed)) {
          const validIds = parsed.filter((v): v is string => typeof v === 'string');
          set({ manualChecks: new Set(validIds) });
        }
      }
    } catch {
      // Persistence failure is non-fatal — start fresh
      set({ manualChecks: new Set<string>() });
    }
  },

  persistChecks: async (checks) => {
    try {
      const today = todayString();
      await Promise.all([
        AsyncStorage.setItem(PREFLIGHT_DATE_KEY, today),
        AsyncStorage.setItem(MANUAL_CHECKS_KEY, JSON.stringify(Array.from(checks))),
      ]);
    } catch {
      // Non-fatal
    }
  },
}));
