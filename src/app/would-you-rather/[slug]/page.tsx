import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  QUESTIONS,
  QUESTION_BY_SLUG,
  getRelatedQuestions,
} from "@/data/questions";
import { CATEGORY_MAP } from "@/data/categories";
import SingleQuestionCard from "@/components/SingleQuestionCard";
import ShareButton from "@/components/ShareButton";

interface QuestionPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return QUESTIONS.map((q) => ({ slug: q.slug }));
}

export async function generateMetadata({ params }: QuestionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const question = QUESTION_BY_SLUG[slug];
  if (!question) return {};

  const title = `Would You Rather ${question.optionA} or ${question.optionB}?`;
  const description = `${title} Vote now and see how thousands of other players answered this ${CATEGORY_MAP[question.category].name.toLowerCase()} would-you-rather question.`;

  return {
    title,
    description,
    alternates: { canonical: `/would-you-rather/${question.slug}` },
    openGraph: { title, description, url: `/would-you-rather/${question.slug}` },
  };
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { slug } = await params;
  const question = QUESTION_BY_SLUG[slug];
  if (!question) notFound();

  const cat = CATEGORY_MAP[question.category];
  const related = getRelatedQuestions(question, 6);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wouldyourather.game";
  const pageUrl = `${siteUrl}/would-you-rather/${question.slug}`;
  const title = `Would you rather ${question.optionA} or ${question.optionB}?`;

  const total = question.votesA + question.votesB;
  const pctA = Math.round((question.votesA / total) * 100);
  const pctB = 100 - pctA;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Question",
    name: title,
    text: title,
    url: pageUrl,
    answerCount: 2,
    about: cat.name,
    suggestedAnswer: [
      {
        "@type": "Answer",
        text: question.optionA,
        upvoteCount: question.votesA,
      },
      {
        "@type": "Answer",
        text: question.optionB,
        upvoteCount: question.votesB,
      },
    ],
  };

  return (
    <div className="px-4 pb-20 pt-8 md:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mx-auto max-w-3xl text-sm text-muted">
        <Link href="/" className="hover:text-accent-1">Home</Link>
        {" / "}
        <Link href={`/category/${cat.id}`} className="hover:text-accent-1">{cat.emoji} {cat.name}</Link>
      </nav>

      <section className="mx-auto mt-4 max-w-3xl text-center">
        <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
          Would you rather{" "}
          <span className="gradient-text">{question.optionA}</span>{" "}
          <span className="text-muted">or</span>{" "}
          <span className="gradient-text">{question.optionB}</span>?
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          So far, <strong>{pctA}%</strong> of players chose the first option and{" "}
          <strong>{pctB}%</strong> chose the second, out of{" "}
          <strong>{total.toLocaleString()}</strong> votes. Make your pick below to add yours
          and reveal the live results.
        </p>
      </section>

      <section className="mt-8">
        <SingleQuestionCard question={question} />
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <ShareButton title="Would You Rather?" text={`${title} 🤔`} url={pageUrl} />
        <Link
          href={`/category/${cat.id}`}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-2 to-accent-1 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-accent-2/30"
        >
          Play more {cat.name} questions →
        </Link>
      </div>

      {/* Related questions */}
      <section className="mx-auto mt-20 max-w-4xl">
        <h2 className="font-display text-center text-2xl font-extrabold sm:text-3xl">
          More <span className="gradient-text">{cat.name}</span> dilemmas
        </h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {related.map((q) => (
            <Link
              key={q.id}
              href={`/would-you-rather/${q.slug}`}
              className="rounded-xl border border-border bg-surface/60 p-4 text-sm transition-colors hover:bg-surface"
            >
              <span className="font-semibold">{q.optionA}</span>{" "}
              <span className="text-muted">or</span>{" "}
              <span className="font-semibold">{q.optionB}</span>
              <span className="text-muted">?</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
