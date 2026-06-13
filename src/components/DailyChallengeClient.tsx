"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flame } from "lucide-react";
import { getCategory } from "@/data/categories";
import { Question } from "@/data/questions";
import { useGameStats } from "@/hooks/useGameStats";
import { recordVote, markDailyComplete } from "@/lib/storage";
import DuelCard from "./DuelCard";
import ShareButton from "./ShareButton";

function useCountdownToMidnight() {
  const [label, setLabel] = useState("");

  useEffect(() => {
    function tick() {
      const now = new Date();
      const next = new Date(now);
      next.setHours(24, 0, 0, 0);
      const diff = next.getTime() - now.getTime();
      const h = Math.floor(diff / 3_600_000);
      const m = Math.floor((diff % 3_600_000) / 60_000);
      const s = Math.floor((diff % 60_000) / 1_000);
      setLabel(`${h}h ${m}m ${s}s`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return label;
}

export default function DailyChallengeClient({
  question,
  dateStr,
}: {
  question: Question;
  dateStr: string;
}) {
  const { stats, update, hydrated } = useGameStats();
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const countdown = useCountdownToMidnight();
  const cat = getCategory(question.category)!;
  const alreadyDone = hydrated && stats.dailyCompletedDates.includes(dateStr);

  function handleVote(option: "A" | "B") {
    if (voted) return;
    setVoted(option);
    const isMajority =
      option === "A"
        ? question.votesA >= question.votesB
        : question.votesB >= question.votesA;
    update((prev) => markDailyComplete(recordVote(prev, question.category, isMajority), dateStr));
  }

  const pageUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/daily-challenge`
      : "/daily-challenge";

  if (!hydrated) {
    return (
      <div className="mx-auto h-[420px] w-full max-w-3xl animate-pulse overflow-hidden rounded-3xl border border-white/10">
        <div className="shimmer absolute inset-0 bg-surface" />
      </div>
    );
  }

  if (alreadyDone) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-3xl border border-border bg-surface/60 p-10 text-center">
        <p className="text-5xl">✅</p>
        <h2 className="font-display text-2xl font-extrabold">You completed today&apos;s challenge!</h2>
        <p className="flex items-center gap-2 text-muted">
          <Flame size={18} className="text-orange-400" /> Streak: <strong>{stats.streak} days</strong>
        </p>
        <p className="text-sm text-muted">A new challenge unlocks in {countdown}</p>
        <Link
          href="/"
          className="mt-2 flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-2 to-accent-1 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent-2/30"
        >
          Keep playing random dilemmas →
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <DuelCard question={question} category={cat} voted={voted} onVote={handleVote} />
      {voted ? (
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="flex items-center gap-2 text-muted">
            <Flame size={18} className="text-orange-400" /> Streak: <strong>{stats.streak} days</strong> ·
            New challenge in {countdown}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <ShareButton
              title="Would You Rather — Daily Challenge"
              text={`Today's Would You Rather challenge: ${question.optionA} OR ${question.optionB}? 🤔`}
              url={pageUrl}
            />
            <Link
              href="/"
              className="flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-2 to-accent-1 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent-2/30"
            >
              Keep playing →
            </Link>
          </div>
        </div>
      ) : (
        <p className="text-center text-xs text-muted">
          Everyone gets this exact question today. New challenge in {countdown}.
        </p>
      )}
    </div>
  );
}
