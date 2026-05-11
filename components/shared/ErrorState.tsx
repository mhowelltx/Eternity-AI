import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { EternityColors } from '@/constants/Colors';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.message}>{message}</Text>
      {onRetry && (
        <Pressable style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]} onPress={onRetry}>
          <Text style={styles.buttonText}>Try again.</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: EternityColors.background,
    paddingHorizontal: 32,
    gap: 20,
  },
  message: {
    color: EternityColors.textMuted,
    fontSize: 14,
    fontFamily: 'SpaceMono',
    textAlign: 'center',
    lineHeight: 22,
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: EternityColors.accentDim,
    borderRadius: 4,
  },
  buttonPressed: {
    opacity: 0.6,
  },
  buttonText: {
    color: EternityColors.accent,
    fontSize: 13,
    fontFamily: 'SpaceMono',
  },
});
