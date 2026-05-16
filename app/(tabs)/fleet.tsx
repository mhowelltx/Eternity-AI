// Pre-flight session preparation screen.
// Auto-verifies items from NMS save file when available; falls back to manual check-off.

import React, { useCallback, useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';
import { PREFLIGHT_CHECKLIST, type ItemCategory } from '@/constants/preflightChecklist';
import { verifyChecklist, type ChecklistItemResult, type VerificationStatus } from '@/lib/preflight/verifier';
import { usePreflightStore } from '@/store/preflightStore';
import { useSaveFile } from '@/hooks/useSaveFile';
import { StatusHeader } from '@/components/preflight/StatusHeader';
import { ChecklistRow } from '@/components/preflight/ChecklistRow';

const CATEGORY_LABELS: Record<ItemCategory, string> = {
  fuel: 'Fuel & Power',
  consumables: 'Consumables',
  inventory: 'Inventory',
  tech: 'Tech & Infrastructure',
  external: 'External Checks',
};

const CATEGORY_ORDER: ItemCategory[] = ['fuel', 'consumables', 'inventory', 'tech', 'external'];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{title}</Text>
      {children}
    </View>
  );
}

function defaultResult(verificationMode: 'auto' | 'manual'): ChecklistItemResult {
  const status: VerificationStatus = verificationMode === 'manual' ? 'manual_pending' : 'no_save';
  return { itemId: '', status, isManuallyChecked: false };
}

export default function PreFlightScreen() {
  const {
    manualChecks,
    lastResult,
    toggleManualCheck,
    setResult,
    resetForNewSession,
    loadPersistedChecks,
  } = usePreflightStore();
  const { inventoryData, isLoaded: saveLoaded } = useSaveFile();

  // Load persisted manual checks on mount — also handles daily reset
  useEffect(() => {
    loadPersistedChecks();
  }, []);

  // Re-run verification whenever manual checks or inventory data changes
  useEffect(() => {
    const result = verifyChecklist(PREFLIGHT_CHECKLIST, inventoryData ?? null, manualChecks);
    setResult(result);
  }, [manualChecks, inventoryData]);

  const handleToggle = useCallback(
    (itemId: string) => toggleManualCheck(itemId),
    [toggleManualCheck]
  );

  const handleReset = useCallback(() => resetForNewSession(), [resetForNewSession]);

  const itemsByCategory = CATEGORY_ORDER.reduce<Record<ItemCategory, typeof PREFLIGHT_CHECKLIST>>(
    (acc, cat) => {
      acc[cat] = PREFLIGHT_CHECKLIST.filter((item) => item.category === cat);
      return acc;
    },
    {} as Record<ItemCategory, typeof PREFLIGHT_CHECKLIST>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusHeader
        result={lastResult}
        hasSaveFile={saveLoaded}
        onResetSession={handleReset}
      />

      {CATEGORY_ORDER.map((category) => {
        const items = itemsByCategory[category];
        if (items.length === 0) return null;

        return (
          <Section key={category} title={CATEGORY_LABELS[category]}>
            {items.map((item) => {
              const result =
                lastResult?.items.find((r) => r.itemId === item.id) ??
                defaultResult(item.verificationMode);

              return (
                <ChecklistRow
                  key={item.id}
                  item={item}
                  result={{ ...result, itemId: item.id }}
                  onToggleManual={handleToggle}
                />
              );
            })}
          </Section>
        );
      })}

      <Text style={styles.footer}>// NO EXPLOITS · NORMAL GAMEPLAY LOOPS ONLY</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EternityColors.background,
  },
  content: {
    paddingBottom: 32,
  },
  section: {
    paddingHorizontal: 14,
    paddingTop: 18,
  },
  sectionLabel: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    letterSpacing: 2.5,
    textTransform: 'uppercase',
    color: EternityColors.accent,
    opacity: 0.6,
    marginBottom: 8,
  },
  footer: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: EternityColors.textMuted,
    textAlign: 'center',
    letterSpacing: 2,
    opacity: 0.4,
    marginTop: 28,
    marginBottom: 8,
  },
});
