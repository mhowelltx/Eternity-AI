# Game Data Sync

Eternity bundles NMS game data (items, recipes) as static JSON snapshots in `assets/gameData/`.
These are sourced from the AssistantNMS App repository, which extracts data from game files via MBinCompiler.

## Bundled Files

| File | Contents |
|---|---|
| `assets/gameData/items.json` | All game items: IDs, names, descriptions, obtain methods |
| `assets/gameData/refinerRecipes.json` | All refiner input/output combinations |
| `assets/gameData/craftingRecipes.json` | All crafting recipes with ingredient trees |
| `assets/gameData/cookingRecipes.json` | All cooking combinations |

## Source

**AssistantNMS App repository:** https://github.com/AssistantNMS/App

The JSON files live in the app's `assets/` folder. Download the latest versions when NMS receives a major update.

## Update Process

1. Check NMS patch notes — if new items/recipes added, update the bundles
2. Download latest JSON files from the AssistantNMS App repo
3. Replace files in `assets/gameData/`
4. Test `lib/gameData/loader.ts` indexes successfully
5. Verify Eternity can reference new items correctly in chat

## Loading Strategy (Phase 3)

- Load all JSON files once at app start in `lib/gameData/loader.ts`
- Index items by ID and name for fast lookup
- Build in-memory search index for the crafting UI
- Inject a **summary** (not raw dump) into Eternity's context (~800 tokens max)
  - Item count, recipe count, notable categories
  - Eternity knows she has this knowledge — she doesn't need it all in the prompt

## Why Bundle Instead of Fetching Live

- Game data changes infrequently (major patches only)
- Avoids latency and dependency on external service for core lookup functionality
- AssistantNMS API is for live events only; static data is better bundled
