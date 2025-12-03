import { GameContainer } from "../game/GameContainer";
import type { GameStats } from "./EndScreen";

interface GameScreenProps {
  onGameEnd: (stats: GameStats) => void;
  playItemCatchSound: () => void;
}

export function GameScreen({ onGameEnd, playItemCatchSound }: GameScreenProps) {
  return (
    <GameContainer
      onGameEnd={onGameEnd}
      playItemCatchSound={playItemCatchSound}
    />
  );
}
