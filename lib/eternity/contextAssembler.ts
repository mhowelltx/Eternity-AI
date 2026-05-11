// Assembles all context layers into Eternity's system prompt.
// Called at session start and on manual refresh.

import { buildSystemPrompt, LiveEventsContext, SaveStateContext, GameKBContext } from './persona';
import { fetchLiveEvents } from '../api/liveEvents';

export interface AssembledContext {
  systemPrompt: string;
  liveEvents: LiveEventsContext;
  saveState: SaveStateContext | null;
  assembledAt: Date;
}

/**
 * Builds Eternity's full system prompt from all context sources.
 * Fetches live events; save state and game KB are optional (later phases).
 */
export async function assembleContext(
  saveState: SaveStateContext | null = null,
  gameKB: GameKBContext | null = null
): Promise<AssembledContext> {
  const liveEvents = await fetchLiveEvents();

  const systemPrompt = buildSystemPrompt(liveEvents, saveState, gameKB);

  return {
    systemPrompt,
    liveEvents,
    saveState,
    assembledAt: new Date(),
  };
}
