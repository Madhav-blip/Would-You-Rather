import Link from "next/link";
import { CATEGORIES } from "@/data/categories";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
              <span className="text-2xl">🤔</span>
              <span>
                Would You <span className="gradient-text">Rather</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted">
              The most addictive Would You Rather game on the internet.
              Thousands of dilemmas, daily challenges, streaks, and
              achievements — all free, forever.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-muted">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/" className="hover:text-accent-1">Play Now</Link></li>
              <li><Link href="/daily-challenge" className="hover:text-accent-1">Daily Challenge</Link></li>
              <li><Link href="/about" className="hover:text-accent-1">About</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-muted">
              Categories
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link href={`/category/${cat.id}`} className="hover:text-accent-1">
                    {cat.emoji} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Would You Rather. All dilemmas, no regrets.</p>
          <p>Made for people who can&apos;t decide anything 🤷</p>
        </div>
      </div>
    </footer>
  );
}
