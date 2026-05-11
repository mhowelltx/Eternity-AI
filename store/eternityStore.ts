// Eternity chat state — conversation history and session context.

import { create } from 'zustand';
import type { Message } from '../lib/eternity/chat';
import type { AssembledContext } from '../lib/eternity/contextAssembler';

interface EternityState {
  messages: Message[];
  isStreaming: boolean;
  context: AssembledContext | null;
  contextError: boolean;

  addMessage: (message: Message) => void;
  appendToLastMessage: (chunk: string) => void;
  setStreaming: (streaming: boolean) => void;
  setContext: (context: AssembledContext) => void;
  setContextError: (error: boolean) => void;
  clearHistory: () => void;
}

export const useEternityStore = create<EternityState>((set) => ({
  messages: [],
  isStreaming: false,
  context: null,
  contextError: false,

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  appendToLastMessage: (chunk) =>
    set((state) => {
      const messages = [...state.messages];
      const last = messages[messages.length - 1];
      if (last && last.role === 'assistant') {
        messages[messages.length - 1] = {
          ...last,
          content: last.content + chunk,
        };
      }
      return { messages };
    }),

  setStreaming: (isStreaming) => set({ isStreaming }),

  setContext: (context) => set({ context, contextError: false }),

  setContextError: (contextError) => set({ contextError }),

  clearHistory: () => set({ messages: [] }),
}));
