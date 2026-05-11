// Claude API wrapper for Eternity.
// Always uses streaming — Eternity's responses appear progressively.

import Anthropic from '@anthropic-ai/sdk';

const MODEL = 'claude-sonnet-4-20250514';
const MAX_TOKENS = 1000;
// Trim conversation when total estimated tokens exceed this
const CONTEXT_TOKEN_BUDGET = 6000;
const APPROX_CHARS_PER_TOKEN = 4;

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

let client: Anthropic | null = null;

function getClient(): Anthropic {
  if (!client) {
    const apiKey = process.env.EXPO_PUBLIC_ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error('EXPO_PUBLIC_ANTHROPIC_API_KEY is not set');
    }
    client = new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
  }
  return client;
}

/**
 * Trim oldest messages from history to stay within context budget.
 * Always preserves at least the most recent user message.
 */
function trimHistory(messages: Message[]): Message[] {
  const estimatedTokens = (msgs: Message[]) =>
    msgs.reduce((acc, m) => acc + m.content.length / APPROX_CHARS_PER_TOKEN, 0);

  let trimmed = [...messages];
  while (trimmed.length > 1 && estimatedTokens(trimmed) > CONTEXT_TOKEN_BUDGET) {
    trimmed = trimmed.slice(1);
  }
  return trimmed;
}

/**
 * Send a message to Eternity and stream the response.
 * Calls onChunk with each text delta as it arrives.
 * Returns the full response string when complete.
 */
export async function sendMessage(
  systemPrompt: string,
  history: Message[],
  userMessage: string,
  onChunk: (chunk: string) => void
): Promise<string> {
  const messages: Message[] = trimHistory([
    ...history,
    { role: 'user', content: userMessage },
  ]);

  const stream = await getClient().messages.stream({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: systemPrompt,
    messages,
  });

  let fullResponse = '';

  for await (const chunk of stream) {
    if (
      chunk.type === 'content_block_delta' &&
      chunk.delta.type === 'text_delta'
    ) {
      const text = chunk.delta.text;
      fullResponse += text;
      onChunk(text);
    }
  }

  return fullResponse;
}
