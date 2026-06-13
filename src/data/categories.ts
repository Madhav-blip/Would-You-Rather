export type CategoryId =
  | "funny"
  | "dark"
  | "deep"
  | "superpowers"
  | "gross"
  | "money"
  | "love"
  | "horror"
  | "food"
  | "travel"
  | "scifi"
  | "random";

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  /** Tailwind gradient classes for option A */
  gradientA: string;
  /** Tailwind gradient classes for option B */
  gradientB: string;
  /** Accent color used for chips / highlights */
  accent: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "funny",
    name: "Funny",
    emoji: "😂",
    tagline: "Hilarious dilemmas",
    description:
      "Ridiculous, laugh-out-loud scenarios with no right answer — just pure comedic chaos.",
    gradientA: "from-amber-400 via-orange-400 to-pink-500",
    gradientB: "from-fuchsia-500 via-pink-500 to-rose-500",
    accent: "amber",
  },
  {
    id: "dark",
    name: "Dark",
    emoji: "🖤",
    tagline: "Twisted & morally tough",
    description:
      "Heavy, thought-provoking questions that dig into morality, loss, and the choices no one wants to make.",
    gradientA: "from-slate-800 via-slate-900 to-purple-950",
    gradientB: "from-purple-950 via-violet-900 to-slate-900",
    accent: "violet",
  },
  {
    id: "deep",
    name: "Deep",
    emoji: "🌌",
    tagline: "Philosophical & life-changing",
    description:
      "Big questions about purpose, time, knowledge, and the life you want to live.",
    gradientA: "from-indigo-600 via-blue-700 to-slate-900",
    gradientB: "from-blue-900 via-indigo-800 to-violet-900",
    accent: "indigo",
  },
  {
    id: "superpowers",
    name: "Superpowers",
    emoji: "🦸",
    tagline: "Fantasy abilities",
    description:
      "Flight, telekinesis, time control and more — but every power comes with a catch.",
    gradientA: "from-red-500 via-orange-500 to-amber-400",
    gradientB: "from-sky-500 via-blue-500 to-indigo-500",
    accent: "red",
  },
  {
    id: "gross",
    name: "Gross",
    emoji: "🤢",
    tagline: "Disgustingly good",
    description:
      "Stomach-churning scenarios for the strong-willed. Not for the easily squeamish.",
    gradientA: "from-lime-500 via-green-600 to-emerald-700",
    gradientB: "from-emerald-700 via-teal-700 to-green-800",
    accent: "lime",
  },
  {
    id: "money",
    name: "Money",
    emoji: "💰",
    tagline: "Wealth, fame & career",
    description:
      "Riches, risk, and reward — how would you play the financial game of life?",
    gradientA: "from-emerald-500 via-teal-500 to-cyan-600",
    gradientB: "from-yellow-500 via-amber-500 to-orange-500",
    accent: "emerald",
  },
  {
    id: "love",
    name: "Love",
    emoji: "💞",
    tagline: "Romance & relationships",
    description:
      "Dating, soulmates, and the messy beautiful chaos of matters of the heart.",
    gradientA: "from-pink-500 via-rose-500 to-red-500",
    gradientB: "from-fuchsia-500 via-purple-500 to-indigo-500",
    accent: "pink",
  },
  {
    id: "horror",
    name: "Horror",
    emoji: "👻",
    tagline: "Scary & spine-chilling",
    description:
      "Haunted houses, things that go bump in the night, and survival scenarios for the brave.",
    gradientA: "from-gray-900 via-slate-800 to-red-950",
    gradientB: "from-red-950 via-gray-900 to-black",
    accent: "red",
  },
  {
    id: "food",
    name: "Food",
    emoji: "🍔",
    tagline: "Culinary chaos",
    description:
      "Snacks, feasts, and food fails — every foodie's ultimate dilemma collection.",
    gradientA: "from-orange-500 via-red-500 to-rose-500",
    gradientB: "from-yellow-400 via-orange-400 to-red-400",
    accent: "orange",
  },
  {
    id: "travel",
    name: "Travel",
    emoji: "✈️",
    tagline: "Adventure & wanderlust",
    description:
      "Pack your bags — these dilemmas will test your inner explorer.",
    gradientA: "from-cyan-500 via-sky-500 to-blue-600",
    gradientB: "from-teal-500 via-emerald-500 to-green-500",
    accent: "cyan",
  },
  {
    id: "scifi",
    name: "Sci-Fi",
    emoji: "🚀",
    tagline: "Future, space & beyond",
    description:
      "Aliens, AI, time travel, and technology that hasn't been invented yet (probably).",
    gradientA: "from-violet-600 via-purple-600 to-fuchsia-600",
    gradientB: "from-blue-700 via-indigo-700 to-violet-700",
    accent: "violet",
  },
  {
    id: "random",
    name: "Random",
    emoji: "🎲",
    tagline: "Totally unpredictable",
    description:
      "A wild mixed bag of everyday dilemmas you never knew you needed to think about.",
    gradientA: "from-fuchsia-500 via-violet-500 to-indigo-500",
    gradientB: "from-teal-400 via-cyan-500 to-blue-500",
    accent: "fuchsia",
  },
];

export const CATEGORY_MAP: Record<CategoryId, Category> = CATEGORIES.reduce(
  (acc, cat) => {
    acc[cat.id] = cat;
    return acc;
  },
  {} as Record<CategoryId, Category>,
);

export function getCategory(id: string): Category | undefined {
  return CATEGORY_MAP[id as CategoryId];
}
