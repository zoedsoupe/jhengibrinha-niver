import type { ItemType } from "./gameConfig";
import { MESSAGES } from "./itemTypes";

export function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function weightedRandom<T extends string>(
  weights: Record<T, number>,
): T {
  const items = Object.keys(weights) as T[];
  const totalWeight = (Object.values(weights) as number[]).reduce(
    (a, b) => a + b,
    0,
  );
  let random = Math.random() * totalWeight;

  for (const item of items) {
    random -= weights[item];
    if (random <= 0) {
      return item;
    }
  }

  return items[items.length - 1];
}

export function getRandomMessageForType(type: ItemType): string {
  const messages = MESSAGES[type];
  return messages[randomBetween(0, messages.length - 1)];
}

export function formatTime(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
