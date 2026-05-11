# AssistantNMS API Reference

Base URL: `https://api.nmsassistant.com`

All endpoints are public — no authentication required.
Cache all responses for **15 minutes** using AsyncStorage.

## Endpoints Used

### GET /CommunityMission
Active community mission and current progress.

```typescript
interface CommunityMission {
  missionId: number;
  title: string;
  description: string;
  currentTier: number;
  totalTiers: number;
  percentage: number;        // 0–100 community completion
  endDate: string;           // ISO date
}
```

### GET /Expedition
Current expedition details and milestone list.

```typescript
interface Expedition {
  expeditionId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  phases: ExpeditionPhase[];
}

interface ExpeditionPhase {
  phaseId: number;
  title: string;
  milestones: Milestone[];
}

interface Milestone {
  milestoneId: string;
  title: string;
  description: string;
  reward: string;
}
```

### GET /HelloGamesNews
Latest Hello Games news / patch notes.

```typescript
interface NewsItem {
  title: string;
  url: string;
  date: string;
  summary: string;
}
```

### GET /WeekendMission
Current weekend mission details.

```typescript
interface WeekendMission {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  reward: string;
}
```

## Error Handling

If the API is unavailable, Eternity should say in-character:

> *"My long-range sensors are having a moment. I can't pull current expedition data right now. Let's work with what we have."*

Use stale cached data if available. Never surface a raw error to the user.

## Source

Open source API — see https://github.com/AssistantNMS/WebApi for the full spec.
Interactive docs: https://api.nmsassistant.com/index.html
