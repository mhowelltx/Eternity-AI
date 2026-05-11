import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';

export function EternityAvatar() {
  return (
    <View style={styles.circle}>
      <Text style={styles.letter}>E</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: EternityColors.accentDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letter: {
    color: EternityColors.accent,
    fontSize: 14,
    fontFamily: 'SpaceMono',
    fontWeight: 'bold',
  },
});
