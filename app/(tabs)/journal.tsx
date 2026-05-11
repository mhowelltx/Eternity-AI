import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';

export default function JournalScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Journal</Text>
      <Text style={styles.note}>
        Log module is still compiling. I'm cataloguing everything. You'll have it when you need it.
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
