import { GameStats } from "./storage";
import { CATEGORIES } from "@/data/categories";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  emoji: string;
  check: (stats: GameStats) => boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first-choice",
    name: "First Choice",
    description: "Made your very first decision",
    emoji: "🎯",
    check: (s) => s.totalVotes >= 1,
  },
  {
    id: "ten-votes",
    name: "Getting Started",
    description: "Answered 10 dilemmas",
    emoji: "🔥",
    check: (s) => s.totalVotes >= 10,
  },
  {
    id: "fifty-votes",
    name: "Decision Maker",
    description: "Answered 50 dilemmas",
    emoji: "🧠",
    check: (s) => s.totalVotes >= 50,
  },
  {
    id: "hundred-votes",
    name: "Dilemma Master",
    description: "Answered 100 dilemmas",
    emoji: "🏆",
    check: (s) => s.totalVotes >= 100,
  },
  {
    id: "five-hundred-votes",
    name: "Unstoppable",
    description: "Answered 500 dilemmas",
    emoji: "⚡",
    check: (s) => s.totalVotes >= 500,
  },
  {
    id: "streak-3",
    name: "On a Roll",
    description: "3-day playing streak",
    emoji: "📅",
    check: (s) => s.streak >= 3,
  },
  {
    id: "streak-7",
    name: "Week Warrior",
    description: "7-day playing streak",
    emoji: "🗓️",
    check: (s) => s.streak >= 7,
  },
  {
    id: "streak-30",
    name: "Monthly Master",
    description: "30-day playing streak",
    emoji: "🌟",
    check: (s) => s.streak >= 30,
  },
  {
    id: "explorer",
    name: "Category Explorer",
    description: "Voted in every category",
    emoji: "🗺️",
    check: (s) => CATEGORIES.every((c) => (s.categoryCounts[c.id] ?? 0) > 0),
  },
  {
    id: "rebel",
    name: "Rebel Thinker",
    description: "Picked the unpopular choice 25 times",
    emoji: "😈",
    check: (s) => s.rareCount >= 25,
  },
  {
    id: "conformist",
    name: "Crowd Pleaser",
    description: "Agreed with the majority 50 times",
    emoji: "🤝",
    check: (s) => s.agreeCount >= 50,
  },
  {
    id: "daily-5",
    name: "Daily Devotee",
    description: "Completed 5 daily challenges",
    emoji: "🎖️",
    check: (s) => s.dailyCompletedDates.length >= 5,
  },
];

export function getNewlyUnlocked(
  previous: GameStats,
  current: GameStats,
): Achievement[] {
  return ACHIEVEMENTS.filter((a) => {
    const wasUnlocked = previous.unlockedAchievements.includes(a.id);
    return !wasUnlocked && a.check(current);
  });
}
