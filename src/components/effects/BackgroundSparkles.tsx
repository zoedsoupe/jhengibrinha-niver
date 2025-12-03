import { useEffect, useState } from "react";
import "./BackgroundSparkles.css";

interface Sparkle {
  id: string;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

export function BackgroundSparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    // Generate 15-20 sparkles randomly positioned
    const sparkleCount = Math.floor(Math.random() * 6) + 15;
    const newSparkles: Sparkle[] = [];

    for (let i = 0; i < sparkleCount; i++) {
      newSparkles.push({
        id: `sparkle-${i}`,
        x: Math.random() * 100, // 0-100%
        y: Math.random() * 100, // 0-100%
        size: Math.random() * 8 + 4, // 4-12px
        delay: Math.random() * 3, // 0-3s delay
        duration: Math.random() * 2 + 2, // 2-4s duration
      });
    }

    setSparkles(newSparkles);
  }, []);

  return (
    <div className="background-sparkles">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            left: `${sparkle.x}%`,
            top: `${sparkle.y}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            animationDelay: `${sparkle.delay}s`,
            animationDuration: `${sparkle.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
