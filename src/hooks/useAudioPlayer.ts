import { useState, useRef, useEffect, useCallback } from "react";
import { AUDIO_CONFIG } from "../utils/audioConfig";

export interface UseAudioPlayerReturn {
  isMusicPlaying: boolean;
  toggleMusic: () => void;
  playItemCatchSound: () => void;
  playVictorySound: () => void;
  preloadAudio: () => Promise<void>;
}

export function useAudioPlayer(): UseAudioPlayerReturn {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);

  // Audio refs
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const catchSoundRef = useRef<HTMLAudioElement | null>(null);
  const victorySoundRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio elements
  useEffect(() => {
    // Background music
    musicRef.current = new Audio(AUDIO_CONFIG.paths.backgroundMusic);
    musicRef.current.loop = AUDIO_CONFIG.music.loop;
    musicRef.current.volume = AUDIO_CONFIG.music.volume;

    // Item catch sound
    catchSoundRef.current = new Audio(AUDIO_CONFIG.paths.itemCatch);
    catchSoundRef.current.volume = AUDIO_CONFIG.sfx.itemCatch.volume;

    // Victory sound
    victorySoundRef.current = new Audio(AUDIO_CONFIG.paths.victory);
    victorySoundRef.current.volume = AUDIO_CONFIG.sfx.victory.volume;

    return () => {
      // Cleanup
      if (musicRef.current) {
        musicRef.current.pause();
        musicRef.current = null;
      }
      if (catchSoundRef.current) {
        catchSoundRef.current = null;
      }
      if (victorySoundRef.current) {
        victorySoundRef.current = null;
      }
    };
  }, []);

  // Preload audio
  const preloadAudio = useCallback(async () => {
    if (isAudioLoaded) return;

    try {
      const loadPromises = [];

      const createLoadPromise = (audio: HTMLAudioElement) => {
        return Promise.race([
          new Promise<void>((resolve) => {
            audio.addEventListener("canplaythrough", () => resolve(), {
              once: true,
            });
            audio.load();
          }),
          // Timeout after 5 seconds
          new Promise<void>((resolve) => setTimeout(resolve, 5000)),
        ]);
      };

      if (musicRef.current) {
        loadPromises.push(createLoadPromise(musicRef.current));
      }

      if (catchSoundRef.current) {
        loadPromises.push(createLoadPromise(catchSoundRef.current));
      }

      if (victorySoundRef.current) {
        loadPromises.push(createLoadPromise(victorySoundRef.current));
      }

      await Promise.all(loadPromises);
      setIsAudioLoaded(true);
    } catch (error) {
      console.warn("Failed to preload audio:", error);
      // Mark as loaded anyway to not block the app
      setIsAudioLoaded(true);
    }
  }, [isAudioLoaded]);

  // Toggle background music
  const toggleMusic = useCallback(() => {
    if (!musicRef.current) return;

    if (isMusicPlaying) {
      // Fade out
      const fadeOut = setInterval(() => {
        if (musicRef.current && musicRef.current.volume > 0.05) {
          musicRef.current.volume = Math.max(0, musicRef.current.volume - 0.05);
        } else {
          clearInterval(fadeOut);
          if (musicRef.current) {
            musicRef.current.pause();
            musicRef.current.volume = AUDIO_CONFIG.music.volume;
          }
        }
      }, 50);

      setIsMusicPlaying(false);
    } else {
      // Fade in
      if (musicRef.current) {
        musicRef.current.volume = 0;
        musicRef.current.play().catch((error) => {
          console.warn("Failed to play music:", error);
        });

        const fadeIn = setInterval(() => {
          if (
            musicRef.current &&
            musicRef.current.volume < AUDIO_CONFIG.music.volume - 0.05
          ) {
            musicRef.current.volume = Math.min(
              AUDIO_CONFIG.music.volume,
              musicRef.current.volume + 0.05,
            );
          } else {
            clearInterval(fadeIn);
            if (musicRef.current) {
              musicRef.current.volume = AUDIO_CONFIG.music.volume;
            }
          }
        }, 50);

        setIsMusicPlaying(true);
      }
    }
  }, [isMusicPlaying]);

  // Play item catch sound
  const playItemCatchSound = useCallback(() => {
    if (!catchSoundRef.current) return;

    // Clone the audio to allow overlapping sounds
    const sound = catchSoundRef.current.cloneNode() as HTMLAudioElement;
    sound.volume = AUDIO_CONFIG.sfx.itemCatch.volume;
    sound.play().catch((error) => {
      console.warn("Failed to play catch sound:", error);
    });
  }, []);

  // Play victory sound
  const playVictorySound = useCallback(() => {
    if (!victorySoundRef.current) return;

    victorySoundRef.current.currentTime = 0;
    victorySoundRef.current.play().catch((error) => {
      console.warn("Failed to play victory sound:", error);
    });
  }, []);

  return {
    isMusicPlaying,
    toggleMusic,
    playItemCatchSound,
    playVictorySound,
    preloadAudio,
  };
}
