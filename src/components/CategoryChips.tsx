"use client";

import Link from "next/link";
import { CATEGORIES, CategoryId } from "@/data/categories";

interface CategoryChipsProps {
  active?: CategoryId | "all";
  onSelect?: (id: CategoryId | "all") => void;
  hrefFor?: (id: CategoryId | "all") => string;
  showAll?: boolean;
}

export default function CategoryChips({
  active = "all",
  onSelect,
  hrefFor,
  showAll = true,
}: CategoryChipsProps) {
  const items: { id: CategoryId | "all"; name: string; emoji: string }[] = [
    ...(showAll ? [{ id: "all" as const, name: "All", emoji: "🔀" }] : []),
    ...CATEGORIES.map((c) => ({ id: c.id, name: c.name, emoji: c.emoji })),
  ];

  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
      {items.map((item) => {
        const isActive = active === item.id;
        const className = `flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
          isActive
            ? "border-transparent bg-gradient-to-r from-accent-2 to-accent-1 text-white shadow-lg shadow-accent-2/30"
            : "border-border bg-surface/60 hover:bg-surface"
        }`;

        if (hrefFor) {
          return (
            <Link key={item.id} href={hrefFor(item.id)} className={className}>
              <span>{item.emoji}</span>
              <span>{item.name}</span>
            </Link>
          );
        }

        return (
          <button key={item.id} type="button" onClick={() => onSelect?.(item.id)} className={className + " cursor-pointer"}>
            <span>{item.emoji}</span>
            <span>{item.name}</span>
          </button>
        );
      })}
    </div>
  );
}
