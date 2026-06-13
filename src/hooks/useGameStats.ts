"use client";

import { useState, useEffect, useCallback } from "react";
import { GameStats, loadStats, saveStats } from "@/lib/storage";

const EVENT = "wyr:stats-changed";

export function useGameStats() {
  const [stats, setStatsState] = useState<GameStats>(() => loadStats());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStatsState(loadStats());
    setHydrated(true);
    const handler = () => setStatsState(loadStats());
    window.addEventListener(EVENT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(EVENT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const update = useCallback((updater: (s: GameStats) => GameStats) => {
    setStatsState((prev) => {
      const next = updater(prev);
      saveStats(next);
      return next;
    });
    // Defer so this doesn't trigger a setState in other components
    // synchronously while React is still rendering this one.
    queueMicrotask(() => window.dispatchEvent(new Event(EVENT)));
  }, []);

  return { stats, update, hydrated };
}
