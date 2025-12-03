import { useState, useEffect } from "react";
import { StartScreen } from "./components/screens/StartScreen";
import { GameScreen } from "./components/screens/GameScreen";
import { EndScreen, type GameStats } from "./components/screens/EndScreen";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import "./App.css";

type Screen = "start" | "game" | "end";

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("start");
  const [gameStats, setGameStats] = useState<GameStats | null>(null);
  const { toggleMusic, playItemCatchSound, playVictorySound, preloadAudio } =
    useAudioPlayer();

  // Preload audio silently (no autoplay to avoid browser blocks)
  useEffect(() => {
    preloadAudio().catch((error) => {
      console.warn("Audio preload failed:", error);
    });
  }, [preloadAudio]);

  const handleStart = () => {
    // Start music when user interacts (avoids autoplay block)
    toggleMusic();
    setCurrentScreen("game");
  };

  const handleGameEnd = (stats: GameStats) => {
    setGameStats(stats);
    setCurrentScreen("end");
  };

  const handleRestart = () => {
    setGameStats(null);
    setCurrentScreen("start");
  };

  return (
    <div className="app">
      {currentScreen === "start" && <StartScreen onStart={handleStart} />}
      {currentScreen === "game" && (
        <GameScreen
          onGameEnd={handleGameEnd}
          playItemCatchSound={playItemCatchSound}
        />
      )}
      {currentScreen === "end" && gameStats && (
        <EndScreen
          stats={gameStats}
          onRestart={handleRestart}
          playVictorySound={playVictorySound}
        />
      )}
    </div>
  );
}

export default App;
