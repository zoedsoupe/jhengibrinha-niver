export type ItemType = "heart" | "cupcake" | "flower" | "bow";
export type ItemSpeed = "normal" | "fast";

export const GAME_CONFIG = {
  // Spawning
  spawnInterval: {
    min: 1000,
    max: 2000,
  },

  // Fall durations
  fallDuration: {
    normal: 4000,
    fast: 3000,
  },

  // Scoring
  points: {
    heart: 2,
    cupcake: 2,
    flower: 3,
    bow: 3,
  },

  // Win condition
  targetItems: 30,

  // Item weights (for weighted random)
  itemWeights: {
    heart: 30,
    cupcake: 30,
    flower: 20,
    bow: 20,
  },

  // Message display
  messageDuration: 2000, // 2s
} as const;

export const ITEM_CONFIG: Record<
  ItemType,
  { emoji: string; color: string; speed: ItemSpeed }
> = {
  heart: {
    emoji: "💕",
    color: "#FF5CB3", // primary.300
    speed: "normal",
  },
  cupcake: {
    emoji: "🧁",
    color: "#FFF4B8", // secondary.yellow
    speed: "normal",
  },
  flower: {
    emoji: "🌸",
    color: "#FFB8D9", // primary.100 - rosa pastel
    speed: "fast",
  },
  bow: {
    emoji: "🎀",
    color: "#E6CCFF", // secondary.purple
    speed: "normal",
  },
};
