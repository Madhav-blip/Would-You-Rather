"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Flame, BarChart3, Users, ArrowRight, Shuffle } from "lucide-react";
import { CategoryId, getCategory } from "@/data/categories";
import { getRandomQuestion, Question } from "@/data/questions";
import { useGameStats } from "@/hooks/useGameStats";
import { recordVote, setSpicyMode, GameStats } from "@/lib/storage";
import { getNewlyUnlocked, Achievement } from "@/lib/achievements";
import DuelCard from "./DuelCard";
import CategoryChips from "./CategoryChips";
import SpicyToggle from "./SpicyToggle";
import AchievementToast from "./AchievementToast";
import ShareButton from "./ShareButton";

const HISTORY_LIMIT = 20;

interface PlayClientProps {
  initialCategory?: CategoryId;
}

export default function PlayClient({ initialCategory }: PlayClientProps) {
  const { stats, update, hydrated } = useGameStats();
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory ?? "all");
  const [question, setQuestion] = useState<Question | null>(null);
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [achievementQueue, setAchievementQueue] = useState<Achievement[]>([]);
  const [currentAchievement, setCurrentAchievement] = useState<Achievement | null>(null);

  // Pick the first question once, on mount.
  useEffect(() => {
    const q = getRandomQuestion({
      category: initialCategory,
      spicyAllowed: false,
    });
    setQuestion(q);
    setHistory([q.id]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Drain the achievement queue one toast at a time.
  useEffect(() => {
    if (currentAchievement || achievementQueue.length === 0) return;
    const [next, ...rest] = achievementQueue;
    setCurrentAchievement(next);
    setAchievementQueue(rest);
    const timer = setTimeout(() => setCurrentAchievement(null), 3200);
    return () => clearTimeout(timer);
  }, [achievementQueue, currentAchievement]);

  function pickQuestion(cat: CategoryId | "all", excludeIds: string[] = []) {
    const q = getRandomQuestion({
      category: cat === "all" ? undefined : cat,
      spicyAllowed: stats.spicyMode,
      excludeIds,
    });
    setQuestion(q);
    setVoted(null);
    return q;
  }

  function nextQuestion() {
    const q = pickQuestion(category, history);
    setHistory((h) => [...h.slice(-(HISTORY_LIMIT - 1)), q.id]);
  }

  function handleSelectCategory(cat: CategoryId | "all") {
    setCategory(cat);
    const q = pickQuestion(cat);
    setHistory([q.id]);
  }

  function handleSurpriseMe() {
    setCategory("all");
    const q = pickQuestion("all", history);
    setHistory((h) => [...h.slice(-(HISTORY_LIMIT - 1)), q.id]);
  }

  function handleVote(option: "A" | "B") {
    if (!question || voted) return;
    setVoted(option);
    const isMajority =
      option === "A"
        ? question.votesA >= question.votesB
        : question.votesB >= question.votesA;

    update((prev) => {
      const next: GameStats = recordVote(prev, question.category, isMajority);
      const newly = getNewlyUnlocked(prev, next);
      if (newly.length > 0) {
        setAchievementQueue((q) => [...q, ...newly]);
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.3 },
          colors: ["#ff5fa2", "#7c5cff", "#34e0ff"],
        });
      }
      return {
        ...next,
        unlockedAchievements: Array.from(
          new Set([...next.unlockedAchievements, ...newly.map((a) => a.id)]),
        ),
      };
    });
  }

  function handleSpicyToggle(enabled: boolean) {
    update((prev) => setSpicyMode(prev, enabled));
  }

  // Keyboard shortcuts: arrows / 1-2 to vote, space/enter for next.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!question) return;
      if (!voted) {
        if (["ArrowLeft", "ArrowUp", "1"].includes(e.key)) handleVote("A");
        if (["ArrowRight", "ArrowDown", "2"].includes(e.key)) handleVote("B");
      } else if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        nextQuestion();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question, voted, category, stats.spicyMode, history]);

  if (!question) {
    return <LoadingCard />;
  }

  const cat = getCategory(question.category)!;
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/would-you-rather/${question.slug}`
      : `/would-you-rather/${question.slug}`;

  return (
    <div className="flex flex-col items-center gap-6">
      <AchievementToast achievement={currentAchievement} />

      <StatsStrip stats={stats} hydrated={hydrated} />

      <div className="flex w-full max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CategoryChips active={category} onSelect={handleSelectCategory} />
        <div className="flex shrink-0 items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleSurpriseMe}
            className="flex items-center gap-1.5 rounded-full border border-border bg-surface/60 px-4 py-2 text-sm font-semibold transition-colors hover:bg-surface cursor-pointer"
            title="Surprise me with any question"
          >
            <Shuffle size={16} /> Surprise Me
          </button>
          <SpicyToggle enabled={stats.spicyMode} onToggle={handleSpicyToggle} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <DuelCard key={question.id} question={question} category={cat} voted={voted} onVote={handleVote} />
      </AnimatePresence>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <ShareButton
          title="Would You Rather?"
          text={`Would you rather ${question.optionA} OR ${question.optionB}? 🤔`}
          url={shareUrl}
        />
        <motion.button
          type="button"
          onClick={nextQuestion}
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-2 to-accent-1 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent-2/30 transition-transform cursor-pointer"
        >
          {voted ? "Next Question" : "Skip Question"} <ArrowRight size={16} />
        </motion.button>
      </div>

      <p className="text-center text-xs text-muted">
        Tip: use <kbd className="rounded border border-border px-1">←</kbd> /{" "}
        <kbd className="rounded border border-border px-1">→</kbd> to choose and{" "}
        <kbd className="rounded border border-border px-1">Space</kbd> for the next dilemma.
      </p>
    </div>
  );
}

function StatsStrip({ stats, hydrated }: { stats: GameStats; hydrated: boolean }) {
  const agreePct =
    stats.agreeCount + stats.rareCount > 0
      ? Math.round((stats.agreeCount / (stats.agreeCount + stats.rareCount)) * 100)
      : null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
      <Stat icon={<Flame size={16} className="text-orange-400" />} label="Day streak" value={hydrated ? stats.streak : 0} />
      <Stat icon={<BarChart3 size={16} className="text-accent-3" />} label="Total votes" value={hydrated ? stats.totalVotes : 0} />
      {hydrated && agreePct !== null && (
        <Stat icon={<Users size={16} className="text-accent-1" />} label="Agree with crowd" value={`${agreePct}%`} />
      )}
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1.5">
      {icon}
      <span className="font-bold">{value}</span>
      <span className="text-muted">{label}</span>
    </div>
  );
}

function LoadingCard() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="h-8 w-64 animate-pulse rounded-full bg-surface" />
      <div className="h-10 w-full max-w-3xl animate-pulse rounded-full bg-surface" />
      <div className="relative mx-auto h-[420px] w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10">
        <div className="shimmer absolute inset-0 bg-surface" />
      </div>
    </div>
  );
}
