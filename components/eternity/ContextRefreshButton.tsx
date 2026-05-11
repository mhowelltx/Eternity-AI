import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { EternityColors } from '@/constants/Colors';

interface ContextRefreshButtonProps {
  onRefresh: () => void;
  isLoading: boolean;
}

export function ContextRefreshButton({ onRefresh, isLoading }: ContextRefreshButtonProps) {
  return (
    <Pressable
      onPress={onRefresh}
      disabled={isLoading}
      style={({ pressed }) => [styles.button, (isLoading || pressed) && styles.dimmed]}
    >
      <FontAwesome name="refresh" size={18} color={EternityColors.accent} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    marginRight: 16,
    padding: 4,
  },
  dimmed: {
    opacity: 0.4,
  },
});
