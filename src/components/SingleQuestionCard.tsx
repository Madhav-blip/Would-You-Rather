"use client";

import { useState } from "react";
import { getCategory } from "@/data/categories";
import { Question } from "@/data/questions";
import { useGameStats } from "@/hooks/useGameStats";
import { recordVote } from "@/lib/storage";
import DuelCard from "./DuelCard";

export default function SingleQuestionCard({ question }: { question: Question }) {
  const { update } = useGameStats();
  const [voted, setVoted] = useState<"A" | "B" | null>(null);
  const cat = getCategory(question.category)!;

  function handleVote(option: "A" | "B") {
    if (voted) return;
    setVoted(option);
    const isMajority =
      option === "A"
        ? question.votesA >= question.votesB
        : question.votesB >= question.votesA;
    update((prev) => recordVote(prev, question.category, isMajority));
  }

  return <DuelCard question={question} category={cat} voted={voted} onVote={handleVote} />;
}
