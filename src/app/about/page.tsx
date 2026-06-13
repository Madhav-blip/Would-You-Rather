import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { QUESTIONS } from "@/data/questions";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Would You Rather — a free, addictive decision game with 300+ questions, daily challenges, streaks, and achievements.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="px-4 pb-20 pt-8 md:px-6">
      <section className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          About <span className="gradient-text">Would You Rather</span>
        </h1>
        <p className="mx-auto mt-4 text-base text-muted sm:text-lg">
          We believe the best games are simple, social, and a little bit chaotic.
          Would You Rather takes the classic icebreaker game everyone knows and
          turns it into an endless, scroll-stopping experience — built for the
          web, free for everyone, forever.
        </p>
      </section>

      <section className="mx-auto mt-14 max-w-3xl space-y-6">
        <div className="rounded-2xl border border-border bg-surface/60 p-6">
          <h2 className="font-display text-xl font-bold">🎯 Our Mission</h2>
          <p className="mt-2 text-sm text-muted">
            Give people an instant, no-login way to kill five minutes (or five
            hours) making impossible choices, comparing notes with friends, and
            discovering a little bit about themselves and each other along the way.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface/60 p-6">
          <h2 className="font-display text-xl font-bold">📚 What&apos;s inside</h2>
          <p className="mt-2 text-sm text-muted">
            {QUESTIONS.length}+ would-you-rather questions across {CATEGORIES.length}{" "}
            categories — from silly and wholesome to dark, deep, and downright
            gross. Every question shows live community results the instant you vote.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.id}`}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold hover:bg-white/10"
              >
                {cat.emoji} {cat.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-surface/60 p-6">
          <h2 className="font-display text-xl font-bold">🏆 Streaks &amp; Achievements</h2>
          <p className="mt-2 text-sm text-muted">
            Your progress — streaks, total votes, and unlocked badges — is saved
            right in your browser. No account needed. Come back daily for the
            Daily Challenge to build your streak and earn exclusive titles.
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-surface/60 p-6">
          <h2 className="font-display text-xl font-bold">🌶️ Spicy Mode</h2>
          <p className="mt-2 text-sm text-muted">
            Some questions are intense, gross, or dark by design. They&apos;re hidden
            by default — flip on Spicy Mode from the play screen if you&apos;re ready
            for it. Player discretion advised (18+).
          </p>
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-2xl text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-2 to-accent-1 px-6 py-3 font-display font-bold text-white shadow-lg shadow-accent-2/30"
        >
          Start Playing →
        </Link>
      </section>
    </div>
  );
}
