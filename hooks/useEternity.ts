// Main hook for Eternity AI chat.
// Handles context assembly, message sending, and streaming.

import { useCallback, useEffect } from 'react';
import { useEternityStore } from '../store/eternityStore';
import { useSaveStore } from '../store/saveStore';
import { usePreflightStore } from '../store/preflightStore';
import { assembleContext } from '../lib/eternity/contextAssembler';
import { sendMessage } from '../lib/eternity/chat';
import { buildPreflightGameKB } from '../lib/preflight/contextBuilder';

export function useEternity() {
  const {
    messages,
    isStreaming,
    context,
    contextError,
    addMessage,
    appendToLastMessage,
    setStreaming,
    setContext,
    setContextError,
  } = useEternityStore();

  const { saveContext } = useSaveStore();
  const { lastResult: preflightResult } = usePreflightStore();

  // Assemble context on mount
  useEffect(() => {
    refreshContext();
  }, []);

  const refreshContext = useCallback(async () => {
    try {
      const gameKB = buildPreflightGameKB(preflightResult, saveContext ?? null);
      const assembled = await assembleContext(saveContext, gameKB);
      setContext(assembled);
    } catch {
      setContextError(true);
    }
  }, [saveContext, preflightResult]);

  const sendUserMessage = useCallback(
    async (text: string) => {
      if (!context || isStreaming) return;

      addMessage({ role: 'user', content: text });
      addMessage({ role: 'assistant', content: '' });
      setStreaming(true);

      try {
        await sendMessage(
          context.systemPrompt,
          messages,
          text,
          (chunk) => appendToLastMessage(chunk)
        );
      } catch {
        appendToLastMessage(
          "\n\n*Something's interfering with my systems. Try again in a moment.*"
        );
      } finally {
        setStreaming(false);
      }
    },
    [context, messages, isStreaming]
  );

  return {
    messages,
    isStreaming,
    contextError,
    isContextReady: context !== null,
    sendMessage: sendUserMessage,
    refreshContext,
  };
}
