// Single pre-flight checklist item row.
// Shows auto-verified state (from save file) or manual tap-to-confirm state.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { EternityColors } from '@/constants/Colors';
import type { ChecklistItem } from '@/constants/preflightChecklist';
import type { ChecklistItemResult } from '@/lib/preflight/verifier';

interface ChecklistRowProps {
  item: ChecklistItem;
  result: ChecklistItemResult;
  onToggleManual: (itemId: string) => void;
}

function StatusIcon({ status }: { status: ChecklistItemResult['status'] }) {
  switch (status) {
    case 'verified':
      return <FontAwesome name="check-circle" size={20} color={EternityColors.success} />;
    case 'failed':
      return <FontAwesome name="times-circle" size={20} color={EternityColors.error} />;
    case 'no_save':
      return <FontAwesome name="question-circle" size={20} color={EternityColors.textMuted} />;
    case 'manual_pending':
      return <FontAwesome name="circle-o" size={20} color={EternityColors.textMuted} />;
  }
}

export function ChecklistRow({ item, result, onToggleManual }: ChecklistRowProps) {
  const isInteractive = item.verificationMode === 'manual';
  const isVerified = result.status === 'verified';
  const isNoSave = result.status === 'no_save';

  const rowStyle = [
    styles.row,
    isVerified && styles.rowVerified,
    result.status === 'failed' && styles.rowFailed,
    isNoSave && styles.rowNoSave,
  ];

  const labelStyle = [
    styles.label,
    isVerified && styles.labelVerified,
    isNoSave && styles.labelMuted,
  ];

  const content = (
    <View style={styles.inner}>
      <StatusIcon status={result.status} />
      <View style={styles.textBlock}>
        <Text style={labelStyle}>{item.label}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
      {result.verifiedCount !== undefined && result.verifiedCount > 0 && (
        <View style={styles.countBadge}>
          <Text style={styles.countText}>{result.verifiedCount}</Text>
        </View>
      )}
      {isNoSave && (
        <Text style={styles.noSaveTag}>auto</Text>
      )}
    </View>
  );

  if (isInteractive) {
    return (
      <Pressable
        style={({ pressed }) => [rowStyle, pressed && styles.rowPressed]}
        onPress={() => onToggleManual(item.id)}
        accessible
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isVerified }}
        accessibilityLabel={item.label}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={rowStyle}>{content}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    backgroundColor: EternityColors.surface,
    borderWidth: 1,
    borderColor: EternityColors.inputBorder,
    borderRadius: 8,
    marginBottom: 6,
    overflow: 'hidden',
  },
  rowVerified: {
    borderColor: 'rgba(76,175,80,0.3)',
    backgroundColor: 'rgba(76,175,80,0.05)',
  },
  rowFailed: {
    borderColor: 'rgba(207,102,121,0.3)',
    backgroundColor: 'rgba(207,102,121,0.04)',
  },
  rowNoSave: {
    opacity: 0.5,
  },
  rowPressed: {
    opacity: 0.7,
  },
  inner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  textBlock: {
    flex: 1,
  },
  label: {
    fontFamily: 'SpaceMono',
    fontSize: 12,
    color: EternityColors.text,
    lineHeight: 18,
  },
  labelVerified: {
    color: EternityColors.success,
  },
  labelMuted: {
    color: EternityColors.textMuted,
  },
  description: {
    fontSize: 11,
    color: EternityColors.textMuted,
    lineHeight: 15,
    marginTop: 1,
  },
  countBadge: {
    backgroundColor: 'rgba(76,175,80,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(76,175,80,0.3)',
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  countText: {
    fontFamily: 'SpaceMono',
    fontSize: 11,
    color: EternityColors.success,
  },
  noSaveTag: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: EternityColors.textMuted,
    letterSpacing: 1,
    opacity: 0.6,
  },
});
