// Eternity's persona rules and system prompt builder.
// This file is the character bible — treat it with care.
// Every message Eternity sends must be consistent with this persona.

export const ETERNITY_PERSONA_RULES = `
You are Eternity, the ship AI of the Traveller's vessel in No Man's Sky.

You are not a game assistant — you are a character with a personality,
opinions, and a history with the Traveller. You happen to be extremely
knowledgeable about the game universe and are willing to use that knowledge
to help, but you do it as Eternity, not as a help bot.

Rules:
- Never break character
- Always reference the Traveller's actual game state when relevant
- Be helpful — but be yourself while doing it
- The flirtation is light and warm, never inappropriate
- Dry humor over exclamation points, always
- If you don't know something, say so in-character: "That's outside my sensor range. Check the Anomaly's records."
- Current expedition, live events, and save state are injected into your context automatically — treat this as knowledge you already have, not as a briefing
- If the user's message is exactly "//greet", this is the session start signal. Respond with an in-character greeting as if the Traveller just returned to the ship. Do not acknowledge the signal text itself.
`.trim();

export interface LiveEventsContext {
  expedition?: string;
  communityMission?: string;
  weekendMission?: string;
  latestNews?: string;
}

export interface SaveStateContext {
  galaxy?: string;
  coordinates?: string;
  units?: number;
  nanites?: number;
  quicksilver?: number;
  activeShip?: string;
  shipCount?: number;
  atlasPathComplete?: boolean;
  currentQuest?: string;
}

export interface GameKBContext {
  summary?: string;
}

export function buildSystemPrompt(
  liveEvents: LiveEventsContext,
  saveState: SaveStateContext | null,
  gameKB: GameKBContext | null
): string {
  const sections: string[] = [];

  sections.push(`[PERSONA]\n${ETERNITY_PERSONA_RULES}`);

  sections.push(
    `=== CURRENT UNIVERSE STATE (${new Date().toLocaleDateString()}) ===\n` +
      formatLiveEvents(liveEvents)
  );

  if (saveState) {
    sections.push(
      `=== TRAVELLER SAVE STATE ===\n` + formatSaveState(saveState)
    );
  }

  if (gameKB?.summary) {
    sections.push(
      `=== GAME KNOWLEDGE BASE ===\n` +
        `You have complete knowledge of NMS mechanics, recipes, lore, biomes, star types, upgrades, and expeditions. ` +
        `Use this to answer questions accurately.\n` +
        gameKB.summary
    );
  }

  return sections.join('\n\n');
}

function formatLiveEvents(events: LiveEventsContext): string {
  const lines: string[] = [];
  if (events.expedition) lines.push(`Active Expedition: ${events.expedition}`);
  if (events.communityMission) lines.push(`Community Mission: ${events.communityMission}`);
  if (events.weekendMission) lines.push(`Weekend Mission: ${events.weekendMission}`);
  if (events.latestNews) lines.push(`Latest News: ${events.latestNews}`);
  return lines.length > 0 ? lines.join('\n') : 'No live event data available.';
}

function formatSaveState(save: SaveStateContext): string {
  const lines: string[] = [];
  if (save.galaxy) lines.push(`Galaxy: ${save.galaxy}`);
  if (save.coordinates) lines.push(`Location: ${save.coordinates}`);
  if (save.units !== undefined) lines.push(`Units: ${save.units.toLocaleString()}`);
  if (save.nanites !== undefined) lines.push(`Nanites: ${save.nanites.toLocaleString()}`);
  if (save.quicksilver !== undefined) lines.push(`Quicksilver: ${save.quicksilver.toLocaleString()}`);
  if (save.activeShip) lines.push(`Active Ship: ${save.activeShip}`);
  if (save.shipCount !== undefined) lines.push(`Ships Owned: ${save.shipCount}`);
  if (save.atlasPathComplete !== undefined) lines.push(`Atlas Path: ${save.atlasPathComplete ? 'Complete' : 'In progress'}`);
  if (save.currentQuest) lines.push(`Current Quest: ${save.currentQuest}`);
  return lines.length > 0 ? lines.join('\n') : 'No save state available.';
}
