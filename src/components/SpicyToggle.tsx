"use client";

interface SpicyToggleProps {
  enabled: boolean;
  onToggle: (next: boolean) => void;
}

export default function SpicyToggle({ enabled, onToggle }: SpicyToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onToggle(!enabled)}
      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${
        enabled
          ? "border-transparent bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg shadow-red-500/30"
          : "border-border bg-surface/60 hover:bg-surface"
      }`}
      aria-pressed={enabled}
    >
      <span>🌶️</span>
      <span>Spicy Mode</span>
      <span className="rounded-full bg-black/20 px-1.5 text-[10px] font-bold">18+</span>
    </button>
  );
}
