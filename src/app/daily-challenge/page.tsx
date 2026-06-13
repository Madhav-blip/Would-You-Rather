import type { Metadata } from "next";
import { getDailyQuestion } from "@/data/questions";
import { CATEGORY_MAP } from "@/data/categories";
import DailyChallengeClient from "@/components/DailyChallengeClient";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Daily Challenge — Today's Would You Rather Question",
  description:
    "Everyone gets the same Would You Rather question today. Vote, keep your streak alive, and see how your choice compares to players worldwide.",
  alternates: { canonical: "/daily-challenge" },
};

export default function DailyChallengePage() {
  const dateStr = new Date().toISOString().slice(0, 10);
  const question = getDailyQuestion(dateStr);
  const cat = CATEGORY_MAP[question.category];

  const prettyDate = new Date(`${dateStr}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <div className="px-4 pb-20 pt-8 md:px-6">
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-muted">
          📅 {prettyDate}
        </p>
        <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          Today&apos;s <span className="gradient-text">Daily Challenge</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
          One {cat.emoji} {cat.name.toLowerCase()} dilemma, the same for every player in the
          world today. Vote to keep your streak alive.
        </p>
      </section>

      <section className="mt-10">
        <DailyChallengeClient question={question} dateStr={dateStr} />
      </section>
    </div>
  );
}
