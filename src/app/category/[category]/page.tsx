import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, CATEGORY_MAP, CategoryId } from "@/data/categories";
import { getQuestionsByCategory } from "@/data/questions";
import PlayClient from "@/components/PlayClient";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORY_MAP[category as CategoryId];
  if (!cat) return {};

  const title = `${cat.emoji} ${cat.name} Would You Rather Questions`;
  const description = `Play ${getQuestionsByCategory(cat.id).length}+ ${cat.name.toLowerCase()} would you rather questions. ${cat.description}`;

  return {
    title,
    description,
    alternates: { canonical: `/category/${cat.id}` },
    openGraph: { title, description, url: `/category/${cat.id}` },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const cat = CATEGORY_MAP[category as CategoryId];
  if (!cat) notFound();

  const questions = getQuestionsByCategory(cat.id);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wouldyourather.game";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} Would You Rather Questions`,
    description: cat.description,
    url: `${siteUrl}/category/${cat.id}`,
    hasPart: questions.slice(0, 30).map((q) => ({
      "@type": "Question",
      name: `Would you rather ${q.optionA} or ${q.optionB}?`,
      url: `${siteUrl}/would-you-rather/${q.slug}`,
    })),
  };

  return (
    <div className="px-4 pb-20 pt-8 md:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="mx-auto max-w-3xl text-center">
        <p className="text-5xl">{cat.emoji}</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight sm:text-5xl">
          {cat.name} <span className="gradient-text">Would You Rather</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base text-muted sm:text-lg">{cat.description}</p>
        <p className="mt-2 text-sm text-muted">{questions.length} questions in this category</p>
      </section>

      <section className="mt-10">
        <PlayClient initialCategory={cat.id} />
      </section>

      {/* Browse all questions in this category — internal links for SEO */}
      <section className="mx-auto mt-24 max-w-5xl">
        <h2 className="font-display text-center text-3xl font-extrabold sm:text-4xl">
          Browse all {cat.name} <span className="gradient-text">dilemmas</span>
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {questions.map((q) => (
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

      {/* Other categories */}
      <section className="mx-auto mt-24 max-w-5xl">
        <h2 className="font-display text-center text-2xl font-extrabold sm:text-3xl">
          More <span className="gradient-text">categories</span>
        </h2>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {CATEGORIES.filter((c) => c.id !== cat.id).map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}`}
              className="rounded-full border border-border bg-surface/60 px-4 py-2 text-sm font-semibold transition-colors hover:bg-surface"
            >
              {c.emoji} {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
