"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

interface ShareButtonProps {
  title: string;
  text: string;
  url: string;
  className?: string;
}

export default function ShareButton({ title, text, url, className = "" }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // user cancelled or share failed — fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <button
      onClick={handleShare}
      className={`flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-2 text-sm font-semibold transition-colors hover:bg-surface cursor-pointer ${className}`}
    >
      {copied ? <Check size={16} className="text-emerald-400" /> : <Share2 size={16} />}
      {copied ? "Link copied!" : "Share"}
    </button>
  );
}
