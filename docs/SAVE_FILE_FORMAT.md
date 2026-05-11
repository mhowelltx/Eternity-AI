# NMS Save File Format

## Location (PC)

```
C:\Users\[username]\AppData\Roaming\HelloGames\NMS\[slot]\
```

Files: `save.hg`, `save1.hg`, `save2.hg` (slot 0–2), plus `storage.hg` for shared data.

## Key Obfuscation

NMS save files use short obfuscated keys instead of human-readable names.
The community has reverse-engineered most of these. Full mapping in `lib/saveParser/keyMap.ts`.

**Primary references:**
- https://github.com/zencq/NomNom — most complete key mapping
- https://github.com/goatfungus/NMSSaveEditor — secondary reference
- https://github.com/NMSCD — community developer tools

## Key Mapping Examples

| Obfuscated Key | Human-readable | Type |
|---|---|---|
| `F2P` | Units | number |
| `R1Y` | Nanites | number |
| `E5W` | Quicksilver | number |
| `GalaxyIndex` | GalaxyIndex | number |
| `VoxelX` | VoxelX | number (signed short) |
| `VoxelY` | VoxelY | number (signed short) |
| `VoxelZ` | VoxelZ | number (signed short) |
| `SolarSystemIndex` | SolarSystemIndex | number |

> Note: Keys change with major NMS patches. After each update, verify mappings against NomNom.

## Fields Extracted for Eternity Context

See `lib/saveParser/index.ts` for the full `extractSaveContext()` implementation.

```typescript
interface SaveContext {
  galaxy: string;             // e.g. "Euclid"
  coordinates: {
    voxel: { x: number; y: number; z: number };
    system: number;
  };
  units: number;
  nanites: number;
  quicksilver: number;
  ships: Ship[];
  activeShip: Ship;
  multitools: Multitool[];
  exosuitTech: Inventory;
  currentInventory: Inventory;
  completedMilestones: string[];
  bases: Base[];
  frigates: Frigate[];
  companions: Companion[];
  atlasPathComplete: boolean;
  currentQuest: string;
}
```

## Parsing Strategy

1. Read file as UTF-8 JSON
2. Decode keys using `keyMap.ts`
3. Extract only the fields above — do not pass raw save to context
4. Summarize for context window (target: ~600 tokens)

## Mobile / Console Fallback

For console players or when save parsing fails, show the manual input fallback UI.
Eternity acknowledges: *"No telemetry link detected. Old fashioned way it is. Tell me what I've missed."*

## Phase 2 Implementation Notes

- PC: Read directly from AppData path using Expo FileSystem (desktop/web target only)
- Mobile: Provide a "Share save file" import flow (copy file from PC, share to app)
- Console: Manual context input only (galaxy, ship, active expedition)
