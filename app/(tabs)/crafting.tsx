import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';

export default function CraftingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Crafting</Text>
      <Text style={styles.note}>
        Refinery's offline. Check back when I've run the diagnostic. Should be a few parsecs.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EternityColors.background,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    gap: 16,
  },
  label: {
    color: EternityColors.accent,
    fontFamily: 'SpaceMono',
    fontSize: 16,
  },
  note: {
    color: EternityColors.textMuted,
    fontFamily: 'SpaceMono',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 22,
  },
});
