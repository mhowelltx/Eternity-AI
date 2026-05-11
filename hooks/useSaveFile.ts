// Hook for reading and parsing the NMS save file (Phase 2).
// PC only in Phase 1/2; mobile uses manual input fallback.

// TODO (Phase 2): Implement save file reading via Expo FileSystem
// Reference: docs/SAVE_FILE_FORMAT.md

export function useSaveFile() {
  return {
    isSupported: false,
    isLoaded: false,
    error: 'Save file integration coming in Phase 2.',
    load: async () => {},
  };
}
