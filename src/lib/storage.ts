"use client";

import { CategoryId } from "@/data/categories";

const STORAGE_KEY = "wyr:stats:v1";

export interface GameStats {
  totalVotes: number;
  streak: number;
  longestStreak: number;
  lastPlayedDate: string | null; // YYYY-MM-DD
  categoryCounts: Partial<Record<CategoryId, number>>;
  unlockedAchievements: string[];
  spicyMode: boolean;
  dailyCompletedDates: string[];
  agreeCount: number; // times the user agreed with the majority
  rareCount: number; // times the user picked the minority option
}

const DEFAULT_STATS: GameStats = {
  totalVotes: 0,
  streak: 0,
  longestStreak: 0,
  lastPlayedDate: null,
  categoryCounts: {},
  unlockedAchievements: [],
  spicyMode: false,
  dailyCompletedDates: [],
  agreeCount: 0,
  rareCount: 0,
};

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr(from: string): string {
  const d = new Date(from);
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function loadStats(): GameStats {
  if (typeof window === "undefined") return { ...DEFAULT_STATS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_STATS, ...parsed };
  } catch {
    return { ...DEFAULT_STATS };
  }
}

export function saveStats(stats: GameStats): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // localStorage unavailable (private mode, etc.) — fail silently
  }
}

/** Updates the daily streak based on today's date. Returns the updated stats. */
export function touchStreak(stats: GameStats): GameStats {
  const today = todayStr();
  if (stats.lastPlayedDate === today) {
    return stats;
  }
  const wasYesterday = stats.lastPlayedDate === yesterdayStr(today);
  const streak = wasYesterday ? stats.streak + 1 : 1;
  return {
    ...stats,
    streak,
    longestStreak: Math.max(stats.longestStreak, streak),
    lastPlayedDate: today,
  };
}

export function recordVote(
  stats: GameStats,
  category: CategoryId,
  isMajority: boolean,
): GameStats {
  const updated = touchStreak(stats);
  return {
    ...updated,
    totalVotes: updated.totalVotes + 1,
    categoryCounts: {
      ...updated.categoryCounts,
      [category]: (updated.categoryCounts[category] ?? 0) + 1,
    },
    agreeCount: updated.agreeCount + (isMajority ? 1 : 0),
    rareCount: updated.rareCount + (isMajority ? 0 : 1),
  };
}

export function markDailyComplete(stats: GameStats, dateStr: string): GameStats {
  if (stats.dailyCompletedDates.includes(dateStr)) return stats;
  return {
    ...stats,
    dailyCompletedDates: [...stats.dailyCompletedDates, dateStr],
  };
}

export function setSpicyMode(stats: GameStats, enabled: boolean): GameStats {
  return { ...stats, spicyMode: enabled };
}
