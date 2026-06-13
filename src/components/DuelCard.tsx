"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { Category } from "@/data/categories";
import { Question } from "@/data/questions";

interface DuelCardProps {
  question: Question;
  category: Category;
  voted: "A" | "B" | null;
  onVote: (option: "A" | "B") => void;
}

export default function DuelCard({ question, category, voted, onVote }: DuelCardProps) {
  const totalA = question.votesA + (voted === "A" ? 1 : 0);
  const totalB = question.votesB + (voted === "B" ? 1 : 0);
  const total = totalA + totalB;
  const pctA = Math.round((totalA / total) * 100);
  const pctB = 100 - pctA;

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16, scale: 0.98 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
    >
      {question.spicy && (
        <div className="absolute left-3 top-3 z-30 rounded-full bg-black/50 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
          🌶️ Spicy
        </div>
      )}
      <div className="flex min-h-[480px] flex-col md:min-h-[420px] md:flex-row">
        <OptionPanel
          option="A"
          text={question.optionA}
          gradient={category.gradientA}
          selected={voted === "A"}
          disabled={voted !== null}
          percent={pctA}
          votes={totalA}
          showResult={voted !== null}
          onClick={() => onVote("A")}
        />
        <div className="relative flex items-center justify-center md:w-0">
          <div className="pointer-events-none absolute z-20 flex h-14 w-14 items-center justify-center rounded-full border-2 border-white/30 bg-black/40 font-display text-sm font-extrabold text-white shadow-xl backdrop-blur-md">
            OR
          </div>
        </div>
        <OptionPanel
          option="B"
          text={question.optionB}
          gradient={category.gradientB}
          selected={voted === "B"}
          disabled={voted !== null}
          percent={pctB}
          votes={totalB}
          showResult={voted !== null}
          onClick={() => onVote("B")}
        />
      </div>
    </motion.div>
  );
}

interface OptionPanelProps {
  option: "A" | "B";
  text: string;
  gradient: string;
  selected: boolean;
  disabled: boolean;
  percent: number;
  votes: number;
  showResult: boolean;
  onClick: () => void;
}

function OptionPanel({
  text,
  gradient,
  selected,
  disabled,
  percent,
  votes,
  showResult,
  onClick,
}: OptionPanelProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileTap={!disabled ? { scale: 0.98 } : undefined}
      className={`relative flex flex-1 flex-col items-center justify-center gap-5 bg-gradient-to-br p-6 text-center sm:p-10 ${gradient} ${
        disabled && !selected ? "opacity-55" : ""
      } ${!disabled ? "cursor-pointer" : ""} transition-opacity duration-300`}
    >
      <p className="font-display text-xl font-bold leading-snug text-white drop-shadow-md sm:text-2xl lg:text-[1.7rem]">
        {text}
      </p>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-lg"
          >
            <Check size={18} strokeWidth={3} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.35 }}
            className="w-full max-w-xs"
          >
            <div className="mb-1.5 flex items-center justify-between text-sm font-bold text-white/90">
              <span>{percent}%</span>
              <span className="font-medium">{votes.toLocaleString()} votes</span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/25">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percent}%` }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="h-full rounded-full bg-white"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!disabled && (
        <span className="absolute bottom-3 rounded-full bg-black/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white/80">
          Tap to choose
        </span>
      )}
    </motion.button>
  );
}
