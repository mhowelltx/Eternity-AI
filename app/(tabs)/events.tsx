import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';

export default function EventsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Events</Text>
      <Text style={styles.note}>
        Long-range events dashboard is coming online. Current expedition data feeds straight into our chat in the meantime.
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
