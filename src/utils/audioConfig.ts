export const AUDIO_CONFIG = {
  music: {
    volume: 0.3, // 30% - background apenas
    loop: true,
    fadeInDuration: 1000,
    fadeOutDuration: 500,
  },

  sfx: {
    itemCatch: {
      volume: 0.7, // 70% - audível mas não alto
      playbackRate: 1.0,
    },
    victory: {
      volume: 0.8, // 80% - celebração
      playbackRate: 1.0,
    },
  },

  // Paths dos assets de áudio
  paths: {
    backgroundMusic: "/audio/background-music.mp3",
    itemCatch: "/audio/item-catch.mp3",
    victory: "/audio/victory.mp3",
  },

  // Mobile best practices
  format: "mp3", // Melhor suporte mobile
  bitrate: 128, // Balanço qualidade/tamanho
  normalize: -3, // dB - previne clipping
} as const;
