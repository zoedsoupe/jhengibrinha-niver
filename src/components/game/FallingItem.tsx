import { useState, useEffect } from "react";
import { GAME_CONFIG, type ItemType } from "../../utils/gameConfig";
import type { FallingItem as FallingItemType } from "../../hooks/useGameLoop";
import "./FallingItem.css";

interface FallingItemProps extends FallingItemType {
  onCatch: (
    id: string,
    type: ItemType,
    message: string,
    x: number,
    y: number,
  ) => void;
  onMiss: (id: string) => void;
}

type ItemState = "falling" | "caught" | "missed";

export function FallingItem({
  id,
  type,
  emoji,
  message,
  speed,
  startX,
  onCatch,
  onMiss,
}: FallingItemProps) {
  const [state, setState] = useState<ItemState>("falling");

  const handleTouch = (e: React.TouchEvent | React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (state === "falling") {
      setState("caught");

      // Haptic feedback
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }

      // Get position for confetti
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;

      onCatch(id, type, message, x, y);
    }
  };

  const handleAnimationEnd = (e: React.AnimationEvent) => {
    if (e.animationName === "fall" && state === "falling") {
      // Item reached bottom without being caught
      setState("missed");
      onMiss(id);
    }
  };

  // Remove from DOM after caught animation
  useEffect(() => {
    if (state === "caught") {
      const timeout = setTimeout(() => {
        // Component will be removed by parent
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [state]);

  const fallDuration =
    speed === "fast"
      ? GAME_CONFIG.fallDuration.fast
      : GAME_CONFIG.fallDuration.normal;

  return (
    <div
      className={`falling-item falling-item--${state} falling-item--${type}`}
      style={{
        left: `${startX}px`,
        animationDuration: `${fallDuration}ms`,
      }}
      onTouchStart={handleTouch}
      onClick={handleTouch}
      onAnimationEnd={handleAnimationEnd}
    >
      {emoji}
    </div>
  );
}
