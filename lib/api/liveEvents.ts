// Live event fetching with 15-minute AsyncStorage cache.
// On failure, returns stale cached data if available.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getCommunityMission, getExpedition, getLatestNews, getWeekendMission } from './assistantNMS';
import type { LiveEventsContext } from '../eternity/persona';

const CACHE_KEY = 'liveEvents_cache';
const CACHE_DURATION_MS = 15 * 60 * 1000; // 15 minutes

interface CacheEntry {
  data: LiveEventsContext;
  fetchedAt: number;
}

async function readCache(): Promise<CacheEntry | null> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CacheEntry;
  } catch {
    return null;
  }
}

async function writeCache(data: LiveEventsContext): Promise<void> {
  try {
    const entry: CacheEntry = { data, fetchedAt: Date.now() };
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Cache write failure is non-fatal
  }
}

function isFresh(entry: CacheEntry): boolean {
  return Date.now() - entry.fetchedAt < CACHE_DURATION_MS;
}

function summarizeExpedition(exp: Awaited<ReturnType<typeof getExpedition>>): string {
  const totalMilestones = exp.phases.reduce((acc, p) => acc + p.milestones.length, 0);
  const end = new Date(exp.endDate).toLocaleDateString();
  return `${exp.title} — ${totalMilestones} milestones total, ends ${end}`;
}

function summarizeCommunityMission(cm: Awaited<ReturnType<typeof getCommunityMission>>): string {
  return `${cm.title} — Tier ${cm.currentTier}/${cm.totalTiers} (${cm.percentage}% complete)`;
}

/**
 * Fetch live NMS events, using cache if fresh.
 * Falls back to stale cache or empty context on API failure.
 */
export async function fetchLiveEvents(): Promise<LiveEventsContext> {
  const cached = await readCache();
  if (cached && isFresh(cached)) {
    return cached.data;
  }

  try {
    const [expedition, communityMission, newsItems, weekendMission] = await Promise.allSettled([
      getExpedition(),
      getCommunityMission(),
      getLatestNews(),
      getWeekendMission(),
    ]);

    const context: LiveEventsContext = {};

    if (expedition.status === 'fulfilled') {
      context.expedition = summarizeExpedition(expedition.value);
    }
    if (communityMission.status === 'fulfilled') {
      context.communityMission = summarizeCommunityMission(communityMission.value);
    }
    if (newsItems.status === 'fulfilled' && newsItems.value.length > 0) {
      context.latestNews = newsItems.value[0].title;
    }
    if (weekendMission.status === 'fulfilled') {
      context.weekendMission = weekendMission.value.title;
    }

    await writeCache(context);
    return context;
  } catch {
    // Return stale cache if available, otherwise empty context
    return cached?.data ?? {};
  }
}

export async function clearLiveEventsCache(): Promise<void> {
  await AsyncStorage.removeItem(CACHE_KEY);
}
