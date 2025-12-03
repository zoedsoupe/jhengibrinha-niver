import { useEffect, useCallback, useState } from "react";
import { useGameLoop } from "../../hooks/useGameLoop";
import { FallingItem } from "./FallingItem";
import { ScoreDisplay } from "./ScoreDisplay";
import { MessagePopup } from "../ui/MessagePopup";
import { Confetti } from "../effects/Confetti";
import { BackgroundSparkles } from "../effects/BackgroundSparkles";
import type { GameStats } from "../screens/EndScreen";
import { ITEM_CONFIG, type ItemType } from "../../utils/gameConfig";
import "./GameContainer.css";

interface ConfettiInstance {
  id: string;
  x: number;
  y: number;
  color: string;
}

interface GameContainerProps {
  onGameEnd: (stats: GameStats) => void;
  playItemCatchSound: () => void;
}

export function GameContainer({
  onGameEnd,
  playItemCatchSound,
}: GameContainerProps) {
  const { gameState, startGame, handleCatch, handleMiss, dismissMessage } =
    useGameLoop(onGameEnd);
  const [confettiList, setConfettiList] = useState<ConfettiInstance[]>([]);

  // Spawn confetti
  const spawnConfetti = useCallback((x: number, y: number, type: ItemType) => {
    const confettiId = `confetti-${Date.now()}-${Math.random()}`;
    const color = ITEM_CONFIG[type].color;

    setConfettiList((prev) => [...prev, { id: confettiId, x, y, color }]);
  }, []);

  // Remove confetti after animation
  const removeConfetti = useCallback((id: string) => {
    setConfettiList((prev) => prev.filter((c) => c.id !== id));
  }, []);

  // Wrapper to play sound and spawn confetti when catching items
  const handleCatchWithEffects = useCallback(
    (id: string, type: ItemType, message: string, x: number, y: number) => {
      playItemCatchSound();
      spawnConfetti(x, y, type);
      handleCatch(id, type, message, x, y);
    },
    [playItemCatchSound, spawnConfetti, handleCatch],
  );

  // Auto-start game when component mounts
  useEffect(() => {
    startGame();
  }, [startGame]);

  return (
    <div className="game-container">
      <BackgroundSparkles />
      <ScoreDisplay
        score={gameState.score}
        timeElapsed={gameState.timeElapsed}
        itemCountsByType={gameState.itemCountsByType}
        itemsCaught={gameState.itemsCaught}
      />

      <div className="game-container__play-area">
        {gameState.activeItems.map((item) => (
          <FallingItem
            key={item.id}
            {...item}
            onCatch={handleCatchWithEffects}
            onMiss={handleMiss}
          />
        ))}
      </div>

      {/* Confetti effects */}
      {confettiList.map((confetti) => (
        <Confetti
          key={confetti.id}
          x={confetti.x}
          y={confetti.y}
          color={confetti.color}
          onComplete={() => removeConfetti(confetti.id)}
        />
      ))}

      <MessagePopup
        message={gameState.currentMessage || ""}
        isVisible={!!gameState.currentMessage}
        onClose={dismissMessage}
      />
    </div>
  );
}
