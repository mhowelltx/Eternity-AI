import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';

export default function FleetScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Fleet</Text>
      <Text style={styles.note}>
        Fleet management module is offline. The frigates are still out there. I'm tracking them.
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
