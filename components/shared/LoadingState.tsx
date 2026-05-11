import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';
import { ETERNITY_STRINGS } from '@/constants/eternity';

export function LoadingState() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={EternityColors.accent} />
      <Text style={styles.text}>{ETERNITY_STRINGS.INITIALIZING}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: EternityColors.background,
    gap: 16,
  },
  text: {
    color: EternityColors.textMuted,
    fontSize: 14,
    fontFamily: 'SpaceMono',
  },
});
