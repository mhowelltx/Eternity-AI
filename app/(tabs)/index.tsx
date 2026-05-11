import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { useEternity } from '@/hooks/useEternity';
import { ChatBubble } from '@/components/eternity/ChatBubble';
import { TypingIndicator } from '@/components/eternity/TypingIndicator';
import { LoadingState } from '@/components/shared/LoadingState';
import { ErrorState } from '@/components/shared/ErrorState';
import { EternityColors } from '@/constants/Colors';
import { ETERNITY_STRINGS } from '@/constants/eternity';

export default function ChatScreen() {
  const { messages, isStreaming, contextError, isContextReady, sendMessage, refreshContext } =
    useEternity();

  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const hasGreeted = useRef(false);

  // Send a greeting once context is ready and there are no messages yet
  useEffect(() => {
    if (isContextReady && messages.length === 0 && !hasGreeted.current) {
      hasGreeted.current = true;
      sendMessage('//greet');
    }
  }, [isContextReady]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isStreaming || !isContextReady) return;
    setInput('');
    sendMessage(text);
  };

  if (!isContextReady && !contextError) {
    return <LoadingState />;
  }

  if (contextError) {
    return (
      <ErrorState
        message={ETERNITY_STRINGS.SENSORS_DOWN}
        onRetry={refreshContext}
      />
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) =>
          item.content.length > 0 && !item.content.startsWith('//') ? (
            <ChatBubble message={item} />
          ) : null
        }
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: false })}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={isStreaming ? <TypingIndicator /> : null}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Say something..."
          placeholderTextColor={EternityColors.textMuted}
          multiline
          onSubmitEditing={handleSend}
          editable={!isStreaming && isContextReady}
          returnKeyType="send"
          blurOnSubmit
        />
        <Pressable
          onPress={handleSend}
          disabled={isStreaming || !input.trim()}
          style={({ pressed }) => [
            styles.sendButton,
            (isStreaming || !input.trim() || pressed) && styles.sendButtonDim,
          ]}
        >
          <FontAwesome name="send" size={18} color={EternityColors.accent} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: EternityColors.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingTop: 12,
    paddingBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: EternityColors.inputBorder,
    backgroundColor: EternityColors.surface,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: EternityColors.inputBackground,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: EternityColors.inputBorder,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: EternityColors.text,
    fontSize: 15,
    maxHeight: 100,
  },
  sendButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: EternityColors.accentDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDim: {
    opacity: 0.4,
  },
});
