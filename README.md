# Eternity — NMS AI Companion

> *"Back again. I've been running diagnostics for six hours. It's fine. Everything is fine. Where are we going?"*

A React Native companion app for No Man's Sky, powered by an AI ship intelligence named **Eternity**. She knows your current game state, knows what's happening live in the NMS universe, and converses with you about your playthrough — entirely in character.

## Features

- **Eternity Chat** — conversational AI with live event context and your save file state
- **Crafting & Refiner Lookup** — full ingredient trees and refiner path optimizer *(Phase 3)*
- **Journey Journal** — session logs, portal vault, planet notes *(Phase 4)*
- **Fleet Manager** — ship and multitool catalog *(Phase 4)*
- **Live Events Dashboard** — expedition tracker, community missions *(Phase 4)*

## Setup

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com)

### Install

```bash
git clone https://github.com/mhowelltx/Eternity-AI.git
cd Eternity-AI
npm install
```

### Configure

```bash
cp .env.example .env
# Edit .env and add your EXPO_PUBLIC_ANTHROPIC_API_KEY
```

### Run

```bash
npm run start   # Expo Go (iOS/Android)
npm run web     # Web browser
```

## Build Phases

| Phase | Status | Goal |
|---|---|---|
| Phase 1 | In progress | Core Eternity Chat with live events |
| Phase 2 | Planned | NMS save file integration |
| Phase 3 | Planned | Crafting & game data |
| Phase 4 | Planned | Journal, fleet, events dashboard |
| Phase 5 | Planned | Polish & App Store release |

## Tech Stack

- **Expo** (React Native) + **Expo Router**
- **TypeScript** (strict)
- **Zustand** — state management
- **Anthropic Claude API** — powers Eternity (`claude-sonnet-4-20250514`)
- **AssistantNMS API** — live game events (public, no auth)

## Documentation

- [CLAUDE.md](./CLAUDE.md) — architecture guide and coding conventions for Claude Code
- [ETERNITY_PROJECT_SPEC.md](./ETERNITY_PROJECT_SPEC.md) — full project specification
- [docs/API_REFERENCE.md](./docs/API_REFERENCE.md) — AssistantNMS API endpoints
- [docs/SAVE_FILE_FORMAT.md](./docs/SAVE_FILE_FORMAT.md) — NMS save file structure notes

## License

Personal project. Not affiliated with Hello Games or No Man's Sky.
