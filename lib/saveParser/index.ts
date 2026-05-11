// NMS save file parser entry point (Phase 2).
// See docs/SAVE_FILE_FORMAT.md for format documentation.

// TODO (Phase 2): Implement full save parsing
// 1. Read file from NMS_SAVE_PATH or auto-detected AppData location
// 2. Decode obfuscated keys via keyMap.ts
// 3. Extract fields into SaveContext
// 4. Return SaveStateContext for use in contextAssembler

import type { SaveStateContext } from '../eternity/persona';

export async function parseSaveFile(_filePath: string): Promise<SaveStateContext> {
  throw new Error('Save file parsing not yet implemented (Phase 2)');
}
