"use client";

import { Flame } from "lucide-react";
import { useGameStats } from "@/hooks/useGameStats";

export default function StreakBadge() {
  const { stats, hydrated } = useGameStats();

  if (!hydrated || stats.streak < 1) return null;

  return (
    <div
      className="flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 py-1.5 text-sm font-bold"
      title={`${stats.streak} day streak`}
    >
      <Flame size={16} className="text-orange-400" />
      <span>{stats.streak}</span>
    </div>
  );
}
