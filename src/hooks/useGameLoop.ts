import { useState, useEffect, useCallback, useRef } from "react";
import { GAME_CONFIG, ITEM_CONFIG, type ItemType } from "../utils/gameConfig";
import {
  randomBetween,
  weightedRandom,
  getRandomMessageForType,
} from "../utils/helpers";
import type { GameStats } from "../components/screens/EndScreen";

export interface FallingItem {
  id: string;
  type: ItemType;
  emoji: string;
  message: string;
  speed: "normal" | "fast";
  startX: number;
}

type GameStatus = "idle" | "playing" | "ended";

interface GameState {
  gameStatus: GameStatus;
  activeItems: FallingItem[];
  score: number;
  itemsCaught: number;
  itemsMissed: number;
  startTime: number | null;
  timeElapsed: number;
  itemCountsByType: Record<ItemType, number>;
  currentMessage: string | null;
}

export function useGameLoop(onGameEnd: (stats: GameStats) => void) {
  const [gameState, setGameState] = useState<GameState>({
    gameStatus: "idle",
    activeItems: [],
    score: 0,
    itemsCaught: 0,
    itemsMissed: 0,
    startTime: null,
    timeElapsed: 0,
    itemCountsByType: {
      heart: 0,
      cupcake: 0,
      flower: 0,
      bow: 0,
    },
    currentMessage: null,
  });

  const messageTimeoutRef = useRef<number | null>(null);

  // Generate random item
  const generateRandomItem = useCallback((): FallingItem => {
    const type = weightedRandom(GAME_CONFIG.itemWeights);
    const message = getRandomMessageForType(type);
    const x = randomBetween(10, window.innerWidth - 60);

    return {
      id: `item-${Date.now()}-${Math.random()}`,
      type,
      emoji: ITEM_CONFIG[type].emoji,
      message,
      speed: ITEM_CONFIG[type].speed,
      startX: x,
    };
  }, []);

  // Start game
  const startGame = useCallback(() => {
    setGameState({
      gameStatus: "playing",
      activeItems: [],
      score: 0,
      itemsCaught: 0,
      itemsMissed: 0,
      startTime: Date.now(),
      timeElapsed: 0,
      itemCountsByType: {
        heart: 0,
        cupcake: 0,
        flower: 0,
        bow: 0,
      },
      currentMessage: null,
    });
  }, []);

  // Dismiss message
  const dismissMessage = useCallback(() => {
    setGameState((prev) => ({
      ...prev,
      currentMessage: null,
    }));
    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = null;
    }
  }, []);

  // Handle catch
  const handleCatch = useCallback(
    (id: string, type: ItemType, message: string) => {
      setGameState((prev) => {
        const points = GAME_CONFIG.points[type];
        const newItemsCaught = prev.itemsCaught + 1;
        const hasWon = newItemsCaught >= GAME_CONFIG.targetItems;

        return {
          ...prev,
          activeItems: prev.activeItems.filter((item) => item.id !== id),
          score: prev.score + points,
          itemsCaught: newItemsCaught,
          itemCountsByType: {
            ...prev.itemCountsByType,
            [type]: prev.itemCountsByType[type] + 1,
          },
          currentMessage: message,
          gameStatus: hasWon ? "ended" : prev.gameStatus,
        };
      });

      // Auto-dismiss message
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
      messageTimeoutRef.current = window.setTimeout(() => {
        dismissMessage();
      }, GAME_CONFIG.messageDuration);
    },
    [dismissMessage],
  );

  // Handle miss
  const handleMiss = useCallback((id: string) => {
    setGameState((prev) => ({
      ...prev,
      activeItems: prev.activeItems.filter((item) => item.id !== id),
      itemsMissed: prev.itemsMissed + 1,
    }));
  }, []);

  // Spawn loop
  useEffect(() => {
    if (gameState.gameStatus !== "playing") return;

    const scheduleNext = (): number => {
      const delay = randomBetween(
        GAME_CONFIG.spawnInterval.min,
        GAME_CONFIG.spawnInterval.max,
      );
      return window.setTimeout(() => {
        setGameState((prev) => {
          // Safety limit: max 6 items on screen
          if (prev.activeItems.length >= 6) {
            scheduleNext();
            return prev;
          }

          const newItem = generateRandomItem();
          return {
            ...prev,
            activeItems: [...prev.activeItems, newItem],
          };
        });

        scheduleNext();
      }, delay);
    };

    const timeoutId = scheduleNext();

    return () => {
      clearTimeout(timeoutId);
    };
  }, [gameState.gameStatus, generateRandomItem]);

  // Time tracker
  useEffect(() => {
    if (gameState.gameStatus !== "playing" || !gameState.startTime) return;

    const timer = setInterval(() => {
      setGameState((prev) => ({
        ...prev,
        timeElapsed: Date.now() - prev.startTime!,
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState.gameStatus, gameState.startTime]);

  // Call onGameEnd when game status changes to "ended"
  useEffect(() => {
    if (gameState.gameStatus === "ended") {
      const stats: GameStats = {
        score: gameState.score,
        itemsCaught: gameState.itemsCaught,
        itemsMissed: gameState.itemsMissed,
        timeElapsed: gameState.timeElapsed,
        itemCountsByType: gameState.itemCountsByType,
      };

      onGameEnd(stats);
    }
  }, [
    gameState.gameStatus,
    gameState.score,
    gameState.itemsCaught,
    gameState.itemsMissed,
    gameState.timeElapsed,
    gameState.itemCountsByType,
    onGameEnd,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []);

  return {
    gameState,
    startGame,
    handleCatch,
    handleMiss,
    dismissMessage,
  };
}
