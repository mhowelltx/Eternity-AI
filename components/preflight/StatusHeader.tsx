// Pre-flight status header — shows readiness score and save file state.

import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { EternityColors } from '@/constants/Colors';
import type { PreflightResult } from '@/lib/preflight/verifier';

interface StatusHeaderProps {
  result: PreflightResult | null;
  hasSaveFile: boolean;
  onResetSession: () => void;
}

export function StatusHeader({ result, hasSaveFile, onResetSession }: StatusHeaderProps) {
  const score = result?.readinessScore ?? 0;
  const total = result?.totalCount ?? 16;
  const isFullyReady = score === total;

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.kicker}>// LOADOUT CHECK</Text>
          <Text style={styles.title}>Pre-Flight Check</Text>
        </View>
        <View style={styles.scoreBlock}>
          <Text style={[styles.scoreNum, isFullyReady && styles.scoreNumReady]}>
            {score}
          </Text>
          <Text style={styles.scoreTotal}>/{total}</Text>
        </View>
      </View>

      {!hasSaveFile && (
        <View style={styles.noSaveNote}>
          <FontAwesome name="info-circle" size={13} color={EternityColors.accent} />
          <Text style={styles.noSaveText}>
            Connect a save file to auto-verify 10 items
          </Text>
        </View>
      )}

      {hasSaveFile && result !== null && (
        <View style={styles.saveNote}>
          <FontAwesome name="check" size={11} color={EternityColors.success} />
          <Text style={styles.saveText}>
            {result.autoVerifiedCount} items auto-verified from save
          </Text>
        </View>
      )}

      <Pressable
        style={({ pressed }) => [styles.resetBtn, pressed && styles.resetBtnPressed]}
        onPress={onResetSession}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Reset session checks"
      >
        <Text style={styles.resetText}>Reset session</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: EternityColors.surface,
    borderBottomWidth: 1,
    borderBottomColor: EternityColors.tabBarBorder,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  kicker: {
    fontFamily: 'SpaceMono',
    fontSize: 9,
    color: EternityColors.accent,
    letterSpacing: 2,
    opacity: 0.7,
    marginBottom: 3,
  },
  title: {
    fontFamily: 'SpaceMono',
    fontSize: 18,
    color: EternityColors.text,
    letterSpacing: 1,
  },
  scoreBlock: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  scoreNum: {
    fontFamily: 'SpaceMono',
    fontSize: 36,
    color: EternityColors.accent,
    lineHeight: 40,
  },
  scoreNumReady: {
    color: EternityColors.success,
  },
  scoreTotal: {
    fontFamily: 'SpaceMono',
    fontSize: 18,
    color: EternityColors.textMuted,
    marginBottom: 4,
  },
  noSaveNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  noSaveText: {
    fontFamily: 'SpaceMono',
    fontSize: 11,
    color: EternityColors.accent,
    opacity: 0.75,
  },
  saveNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  saveText: {
    fontFamily: 'SpaceMono',
    fontSize: 11,
    color: EternityColors.success,
    opacity: 0.8,
  },
  resetBtn: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: EternityColors.inputBorder,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  resetBtnPressed: {
    opacity: 0.6,
  },
  resetText: {
    fontFamily: 'SpaceMono',
    fontSize: 10,
    color: EternityColors.textMuted,
    letterSpacing: 1,
  },
});
