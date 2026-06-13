"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import ThemeToggle from "./ThemeToggle";
import StreakBadge from "./StreakBadge";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="glass border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
          <Link href="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
            <span className="text-2xl">🤔</span>
            <span>
              Would You <span className="gradient-text">Rather</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/" className="text-sm font-semibold opacity-80 transition-opacity hover:opacity-100">
              Play
            </Link>
            <Link href="/daily-challenge" className="text-sm font-semibold opacity-80 transition-opacity hover:opacity-100">
              Daily Challenge
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button className="flex items-center gap-1 text-sm font-semibold opacity-80 transition-opacity hover:opacity-100 cursor-pointer">
                Categories <ChevronDown size={14} />
              </button>
              {categoriesOpen && (
                <div className="absolute right-0 top-full grid w-72 grid-cols-2 gap-1 rounded-2xl border border-border bg-surface p-3 shadow-2xl">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.id}`}
                      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-white/10"
                    >
                      <span>{cat.emoji}</span>
                      <span>{cat.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link href="/about" className="text-sm font-semibold opacity-80 transition-opacity hover:opacity-100">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <StreakBadge />
            <ThemeToggle />
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/60 md:hidden cursor-pointer"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
            <Link href="/" className="rounded-lg px-2 py-2 text-sm font-semibold hover:bg-white/10" onClick={() => setMenuOpen(false)}>
              Play
            </Link>
            <Link href="/daily-challenge" className="rounded-lg px-2 py-2 text-sm font-semibold hover:bg-white/10" onClick={() => setMenuOpen(false)}>
              Daily Challenge
            </Link>
            <Link href="/about" className="rounded-lg px-2 py-2 text-sm font-semibold hover:bg-white/10" onClick={() => setMenuOpen(false)}>
              About
            </Link>
            <p className="mt-2 px-2 text-xs font-bold uppercase tracking-wide text-muted">Categories</p>
            <div className="grid grid-cols-2 gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-white/10"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
