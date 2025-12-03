import { useEffect } from "react";
import { Button } from "../ui/Button";
import { BackgroundSparkles } from "../effects/BackgroundSparkles";
import { ITEM_CONFIG, type ItemType } from "../../utils/gameConfig";
import { formatTime } from "../../utils/helpers";
import { FINAL_MESSAGE } from "../../utils/itemTypes";
import "./EndScreen.css";

export interface GameStats {
  score: number;
  itemsCaught: number;
  itemsMissed: number;
  timeElapsed: number;
  itemCountsByType: Record<ItemType, number>;
}

interface EndScreenProps {
  stats: GameStats;
  onRestart: () => void;
  playVictorySound: () => void;
}

export function EndScreen({
  stats,
  onRestart,
  playVictorySound,
}: EndScreenProps) {
  // Play victory sound when screen mounts
  useEffect(() => {
    playVictorySound();
  }, [playVictorySound]);

  return (
    <div className="end-screen">
      <BackgroundSparkles />
      <div className="end-screen__content">
        <h1 className="end-screen__title">Parabéns! 🎉</h1>

        <div className="end-screen__stats">
          <p className="end-screen__stat">
            <span className="end-screen__stat-label">Pontuação:</span>
            <span className="end-screen__stat-value">{stats.score}</span>
          </p>
          <p className="end-screen__stat">
            <span className="end-screen__stat-label">Tempo:</span>
            <span className="end-screen__stat-value">
              {formatTime(stats.timeElapsed)}
            </span>
          </p>
        </div>

        <div className="end-screen__items">
          <p className="end-screen__items-title">Você pegou:</p>
          <div className="end-screen__items-grid">
            {(Object.keys(ITEM_CONFIG) as ItemType[]).map((type) => (
              <div key={type} className="end-screen__item">
                <span className="end-screen__item-emoji">
                  {ITEM_CONFIG[type].emoji}
                </span>
                <span className="end-screen__item-count">
                  ×{stats.itemCountsByType[type] || 0}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="end-screen__message-card">
          <p className="end-screen__message">{FINAL_MESSAGE}</p>
        </div>

        <Button onClick={onRestart} size="medium">
          Jogar de novo 🎀
        </Button>
      </div>
    </div>
  );
}
