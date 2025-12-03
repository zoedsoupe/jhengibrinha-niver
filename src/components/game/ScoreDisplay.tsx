import {
  ITEM_CONFIG,
  GAME_CONFIG,
  type ItemType,
} from "../../utils/gameConfig";
import { formatTime } from "../../utils/helpers";
import "./ScoreDisplay.css";

interface ScoreDisplayProps {
  score: number;
  timeElapsed: number;
  itemCountsByType: Record<ItemType, number>;
  itemsCaught?: number;
}

export function ScoreDisplay({
  score,
  timeElapsed,
  itemCountsByType,
  itemsCaught = 0,
}: ScoreDisplayProps) {
  const totalCaught =
    itemsCaught || Object.values(itemCountsByType).reduce((a, b) => a + b, 0);

  return (
    <>
      <div className="score-display score-display--top">
        <span key={score} className="score-display__item score-display__score">
          💖 {score}
        </span>
        <span className="score-display__item score-display__progress">
          {totalCaught}/{GAME_CONFIG.targetItems}
        </span>
        <span className="score-display__item">
          ⏱️ {formatTime(timeElapsed)}
        </span>
      </div>

      <div className="score-display score-display--bottom">
        {(Object.keys(ITEM_CONFIG) as ItemType[]).map((type) => (
          <span key={type} className="score-display__item">
            {ITEM_CONFIG[type].emoji}×{itemCountsByType[type]}
          </span>
        ))}
      </div>
    </>
  );
}
