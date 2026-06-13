"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Achievement } from "@/lib/achievements";

interface AchievementToastProps {
  achievement: Achievement | null;
}

export default function AchievementToast({ achievement }: AchievementToastProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
      <AnimatePresence mode="wait">
        {achievement && (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="glass-strong flex max-w-sm items-center gap-3 rounded-2xl px-5 py-3 shadow-2xl"
          >
            <span className="text-3xl">{achievement.emoji}</span>
            <div className="text-left">
              <p className="font-display text-xs font-bold uppercase tracking-wide text-accent-1">
                Achievement Unlocked!
              </p>
              <p className="font-display text-sm font-bold">{achievement.name}</p>
              <p className="text-xs text-muted">{achievement.description}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
