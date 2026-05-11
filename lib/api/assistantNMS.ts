// AssistantNMS API client.
// Base URL: https://api.nmsassistant.com
// All endpoints are public — no auth required.
// See docs/API_REFERENCE.md for full endpoint documentation.

import axios from 'axios';

const BASE_URL =
  process.env.EXPO_PUBLIC_ASSISTANT_NMS_API_BASE ?? 'https://api.nmsassistant.com';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

export interface CommunityMission {
  missionId: number;
  title: string;
  description: string;
  currentTier: number;
  totalTiers: number;
  percentage: number;
  endDate: string;
}

export interface ExpeditionMilestone {
  milestoneId: string;
  title: string;
  description: string;
  reward: string;
}

export interface ExpeditionPhase {
  phaseId: number;
  title: string;
  milestones: ExpeditionMilestone[];
}

export interface Expedition {
  expeditionId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  phases: ExpeditionPhase[];
}

export interface NewsItem {
  title: string;
  url: string;
  date: string;
  summary?: string;
}

export interface WeekendMission {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  reward?: string;
}

export async function getCommunityMission(): Promise<CommunityMission> {
  const res = await api.get<CommunityMission>('/CommunityMission');
  return res.data;
}

export async function getExpedition(): Promise<Expedition> {
  const res = await api.get<Expedition>('/Expedition');
  return res.data;
}

export async function getLatestNews(): Promise<NewsItem[]> {
  const res = await api.get<NewsItem[]>('/HelloGamesNews');
  return res.data;
}

export async function getWeekendMission(): Promise<WeekendMission> {
  const res = await api.get<WeekendMission>('/WeekendMission');
  return res.data;
}
