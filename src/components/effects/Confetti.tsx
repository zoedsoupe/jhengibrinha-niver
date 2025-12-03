import { useEffect, useState } from "react";
import "./Confetti.css";

interface ConfettiParticle {
  id: string;
  x: number;
  y: number;
  color: string;
  angle: number;
  velocity: number;
  rotation: number;
}

interface ConfettiProps {
  x: number;
  y: number;
  color: string;
  onComplete?: () => void;
}

export function Confetti({ x, y, color, onComplete }: ConfettiProps) {
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);

  useEffect(() => {
    // Generate 8-12 particles in a burst
    const particleCount = Math.floor(Math.random() * 5) + 8;
    const newParticles: ConfettiParticle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = Math.random() * 100 + 50; // 50-150px

      newParticles.push({
        id: `particle-${Date.now()}-${i}`,
        x,
        y,
        color,
        angle,
        velocity,
        rotation: Math.random() * 360,
      });
    }

    setParticles(newParticles);

    // Clean up after animation completes
    const timer = setTimeout(() => {
      onComplete?.();
    }, 600); // Match animation duration

    return () => clearTimeout(timer);
  }, [x, y, color, onComplete]);

  return (
    <div className="confetti-container">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="confetti-particle"
          style={
            {
              left: `${particle.x}px`,
              top: `${particle.y}px`,
              backgroundColor: particle.color,
              "--angle": `${particle.angle}rad`,
              "--velocity": `${particle.velocity}px`,
              "--rotation": `${particle.rotation}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
