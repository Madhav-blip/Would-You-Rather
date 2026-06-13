import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { QUESTIONS } from "@/data/questions";
import PlayClient from "@/components/PlayClient";

export const metadata: Metadata = {
  title: "Would You Rather? Play the Ultimate Would You Rather Game",
  description:
    "Play the most addictive Would You Rather game online. 300+ hilarious, dark, deep, and spicy questions across 12 categories, daily challenges, streaks, and achievements. Free, fast, and endlessly replayable.",
  alternates: { canonical: "/" },
};

const FAQ = [
  {
    q: "How do you play Would You Rather?",
    a: "Simple: read the two options on the card, tap the one you'd choose, and instantly see what percentage of players picked each option. Then hit 'Next Question' to keep going — forever.",
  },
  {
    q: "How many would you rather questions are there?",
    a: "Over 300 hand-crafted questions across 12 categories including Funny, Dark, Deep, Superpowers, Gross, Money, Love, Horror, Food, Travel, Sci-Fi, and Random — with new ones added regularly.",
  },
  {
    q: "What is Spicy Mode?",
    a: "Spicy Mode unlocks more intense, mature, and gross-out questions that are hidden by default. Toggle it on if you're ready for the wild stuff (18+).",
  },
  {
    q: "What is the Daily Challenge?",
    a: "Every day, everyone in the world gets the same featured dilemma. Answer it to keep your streak alive and compare notes with friends.",
  },
  {
    q: "Is Would You Rather free to play?",
    a: "Yes, completely free, with no sign-up required. Your streaks and achievements are saved right in your browser.",
  },
];

export default function Home() {
  const totalVotes = QUESTIONS.reduce((sum, q) => sum + q.votesA + q.votesB, 0);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wouldyourather.game";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Would You Rather Game",
        url: siteUrl,
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/would-you-rather/{search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="px-4 pb-20 pt-8 md:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-muted">
          🔥 {totalVotes.toLocaleString()}+ votes cast and counting
        </p>
        <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
          Would You <span className="gradient-text">Rather...?</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">
          The internet&apos;s most addictive decision game. Hundreds of impossible
          dilemmas, instant results, daily challenges, streaks, and badges.
          No sign-up. No limits. Just pick a side.
        </p>
      </section>

      {/* Game */}
      <section className="mt-10">
        <PlayClient />
      </section>

      {/* Why it's addictive */}
      <section className="mx-auto mt-24 max-w-5xl">
        <h2 className="font-display text-center text-3xl font-extrabold sm:text-4xl">
          Why you won&apos;t want to <span className="gradient-text">stop</span>
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            emoji="🗳️"
            title="Instant Live Results"
            desc="See exactly how the crowd voted the second you choose — satisfying, every time."
          />
          <FeatureCard
            emoji="🔥"
            title="Daily Streaks"
            desc="Come back every day to keep your streak alive and unlock new badges."
          />
          <FeatureCard
            emoji="🏆"
            title="Achievements"
            desc="Earn titles like Rebel Thinker and Dilemma Master as you rack up votes."
          />
          <FeatureCard
            emoji="🌶️"
            title="Spicy Mode"
            desc="Unlock darker, gross, and more intense questions when you're ready."
          />
          <FeatureCard
            emoji="📅"
            title="Daily Challenge"
            desc="One featured dilemma a day — the same for everyone, worldwide."
          />
          <FeatureCard
            emoji="🔀"
            title="12 Categories"
            desc="Funny, Dark, Deep, Superpowers, Love, Horror, Sci-Fi, and more."
          />
          <FeatureCard
            emoji="📤"
            title="Share & Debate"
            desc="Send any dilemma straight to your group chat and settle it."
          />
          <FeatureCard
            emoji="⚡"
            title="Endless & Free"
            desc="No sign-up, no limits, no ads in your way. Just tap and go."
          />
        </div>
      </section>

      {/* Category showcase */}
      <section className="mx-auto mt-24 max-w-5xl">
        <h2 className="font-display text-center text-3xl font-extrabold sm:text-4xl">
          Explore every <span className="gradient-text">category</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
          From wholesome and silly to deep and downright dark — pick a lane or play them all.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.id}`}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${cat.gradientA} p-6 transition-transform hover:-translate-y-1`}
            >
              <div className="text-3xl">{cat.emoji}</div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">{cat.name}</h3>
              <p className="mt-1 text-sm text-white/85">{cat.tagline}</p>
              <span className="mt-4 inline-block text-sm font-bold text-white/90 underline-offset-4 group-hover:underline">
                Play {cat.name} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Daily challenge CTA */}
      <section className="mx-auto mt-24 max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-accent-2 via-accent-1 to-accent-3 p-8 text-center text-white sm:p-12">
        <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
          🎯 One dilemma. Everyone. Every day.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/90">
          Take on today&apos;s Daily Challenge, keep your streak alive, and see how your
          choice stacks up against players around the world.
        </p>
        <Link
          href="/daily-challenge"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-display font-bold text-slate-900 shadow-lg transition-transform hover:-translate-y-0.5"
        >
          Play Today&apos;s Challenge →
        </Link>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-24 max-w-3xl">
        <h2 className="font-display text-center text-3xl font-extrabold sm:text-4xl">
          Frequently Asked <span className="gradient-text">Questions</span>
        </h2>
        <div className="mt-8 space-y-4">
          {FAQ.map((item) => (
            <details key={item.q} className="group rounded-2xl border border-border bg-surface/60 p-5">
              <summary className="cursor-pointer list-none font-display font-bold">
                {item.q}
              </summary>
              <p className="mt-2 text-sm text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ emoji, title, desc }: { emoji: string; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface/60 p-5 transition-colors hover:bg-surface">
      <div className="text-3xl">{emoji}</div>
      <h3 className="mt-2 font-display font-bold">{title}</h3>
      <p className="mt-1 text-sm text-muted">{desc}</p>
    </div>
  );
}
