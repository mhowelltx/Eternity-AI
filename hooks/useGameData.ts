// Hook for accessing bundled NMS game data (Phase 3).
// Loads items, recipes, and cooking data from assets/gameData/.

// TODO (Phase 3): Implement game data loading via lib/gameData/loader.ts

export function useGameData() {
  return {
    isLoaded: false,
    itemCount: 0,
    recipeCount: 0,
    searchItems: (_query: string) => [],
    getRecipe: (_itemId: string) => null,
  };
}
