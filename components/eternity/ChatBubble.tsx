import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { Message } from '@/lib/eternity/chat';
import { EternityColors } from '@/constants/Colors';

interface ChatBubbleProps {
  message: Message;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <View style={[styles.row, isUser ? styles.rowUser : styles.rowEternity]}>
      <View style={[styles.bubble, isUser ? styles.bubbleUser : styles.bubbleEternity]}>
        <Text style={[styles.text, isUser ? styles.textUser : styles.textEternity]}>
          {message.content}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  rowUser: {
    alignItems: 'flex-end',
  },
  rowEternity: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  bubbleUser: {
    backgroundColor: EternityColors.userBubble,
    borderBottomRightRadius: 3,
  },
  bubbleEternity: {
    backgroundColor: EternityColors.eternityBubble,
    borderBottomLeftRadius: 3,
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
  },
  textUser: {
    color: EternityColors.text,
  },
  textEternity: {
    color: EternityColors.text,
    fontFamily: 'SpaceMono',
    fontSize: 13,
    lineHeight: 20,
  },
});
