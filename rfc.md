## 🎀 RFC: Catch the Cuteness Game

### Sistema de Jogo Interativo Mobile para Aniversário Adiantado

---

## 📋 Overview

**Objetivo**: Criar um mini-game mobile-only onde itens fofos caem da tela e a jogadora precisa clicar/tocar para capturá-los, revelando mensagens personalizadas.

**Tecnologias**: React, CSS Animations, DOM manipulation
**Prazo**: Deploy até quarta (03/12)
**Plataforma**: Mobile-only (touch events)

---

## 🎨 Design System

### Color Tokens

```javascript
const colors = {
  // Primary palette (Rosa base + Kawaii pastels)
  primary: {
    50: "#FFE4F0", // rosa clarinho (background principal)
    100: "#FFB8D9", // rosa pastel
    200: "#FF8CC6", // rosa médio
    300: "#FF5CB3", // rosa vibrante
    400: "#FF2CA0", // rosa forte (acentos)
    500: "#E6008C", // rosa escuro (textos importantes)
  },

  // Secondary palette (Kawaii colors)
  secondary: {
    blue: "#B8E6FF", // azul clarinho
    purple: "#E6CCFF", // roxinho pastel
    yellow: "#FFF4B8", // amarelinho
    mint: "#B8FFE6", // verdinho menta
  },

  // Neutral
  neutral: {
    white: "#FFFFFF",
    light: "#FFF9FC", // branco levemente rosado
    gray: "#E5E5E5",
    dark: "#4A4A4A",
  },

  // Functional
  success: "#B8FFE6", // verde menta (combo/success)
  glow: "rgba(255, 92, 179, 0.4)", // glow effect rosa
};
```

### Typography Tokens

```javascript
const typography = {
  fonts: {
    primary: '"Fredoka", "Comic Sans MS", cursive', // Fofa e arredondada
    display: '"Bubblegum Sans", cursive', // Títulos mega fofos
    fallback: "system-ui, sans-serif",
  },

  sizes: {
    xs: "0.75rem", // 12px - pequenos detalhes
    sm: "0.875rem", // 14px - textos secundários
    base: "1rem", // 16px - texto padrão
    lg: "1.25rem", // 20px - mensagens dos itens
    xl: "1.5rem", // 24px - subtítulos
    "2xl": "2rem", // 32px - títulos
    "3xl": "2.5rem", // 40px - display/score
  },

  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
};
```

### Spacing Tokens

```javascript
const spacing = {
  xs: "0.25rem", // 4px
  sm: "0.5rem", // 8px
  md: "1rem", // 16px
  lg: "1.5rem", // 24px
  xl: "2rem", // 32px
  "2xl": "3rem", // 48px
};
```

### Animation Tokens

```javascript
const animations = {
  durations: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
    fall: "3000ms", // tempo que item leva pra cair
    fallFast: "2000ms", // itens mais rápidos
  },

  easings: {
    smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
    bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    linear: "linear",
  },
};
```

### Shadow/Effects Tokens

```javascript
const effects = {
  shadows: {
    sm: "0 2px 8px rgba(255, 92, 179, 0.15)",
    md: "0 4px 16px rgba(255, 92, 179, 0.2)",
    lg: "0 8px 24px rgba(255, 92, 179, 0.25)",
    glow: "0 0 20px rgba(255, 92, 179, 0.4)",
  },

  blur: {
    sm: "blur(4px)",
    md: "blur(8px)",
    lg: "blur(12px)",
  },
};
```

---

## 🏗️ Arquitetura de Componentes

### Estrutura de Diretórios

```
src/
├── components/
│   ├── Game/
│   │   ├── GameContainer.jsx       // Container principal
│   │   ├── FallingItem.jsx         // Item individual que cai
│   │   ├── ScoreDisplay.jsx        // Placar/contador
│   │   ├── ComboNotification.jsx   // Notificação de combo
│   │   └── Confetti.jsx            // Partículas de confete
│   ├── Screens/
│   │   ├── StartScreen.jsx         // Tela inicial
│   │   ├── GameScreen.jsx          // Tela do jogo
│   │   └── EndScreen.jsx           // Tela final
│   └── UI/
│       ├── Button.jsx              // Botão customizado
│       └── MessagePopup.jsx        // Popup de mensagem
├── hooks/
│   ├── useGameLoop.js              // Lógica do game loop
│   ├── useComboDetection.js        // Detecta combos
│   └── useAudioPlayer.js           // Controle de áudio
├── utils/
│   ├── gameConfig.js               // Configurações do jogo
│   └── itemTypes.js                // Tipos de itens
├── styles/
│   ├── tokens.js                   // Design tokens
│   └── animations.css              // Animações CSS
└── App.jsx
```

---

## 🎮 Especificação de Componentes

### 1. StartScreen

**Responsabilidade**: Tela inicial com título e botão para começar

**Props**:

```typescript
{
  onStart: () => void,
  onToggleMusic: () => void,
  isMusicPlaying: boolean
}
```

**Layout**:

```
┌─────────────────────┐
│                     │
│    🎀 Título 🎀     │ <- display font, 2xl
│                     │
│   "Jhengibrinha"    │ <- xl, cor secondary
│                     │
│  Mensagem fofa de   │ <- base, texto centralizado
│  boas-vindas sobre  │
│  aniversário        │
│  adiantado          │
│                     │
│  [🎵] Toggle music  │ <- botão pequeno
│                     │
│  [ Começar! ]       │ <- botão primário grande
│                     │
└─────────────────────┘
```

**Estilo**:

- Background: gradient de `primary.50` para `secondary.purple`
- Título com shadow glow
- Botão com bounce animation no hover
- Sparkles/estrelinhas animadas no fundo

---

### 2. GameScreen

**Responsabilidade**: Container do jogo ativo

**Props**:

```typescript
{
  onGameEnd: (stats: GameStats) => void
}
```

**Layout**:

```
┌─────────────────────┐
│ Score: 25  Time: 45s│ <- ScoreDisplay (topo fixo)
│                     │
│        🎵 🎀        │ <- Área de jogo
│                     │
│   💕     🧁         │ <- Itens caindo
│              📸     │
│                     │
│                     │
│          🎀         │
│                     │
│ 💕×5 🧁×3 📸×2 🎀×4 │ <- Contador por tipo (bottom fixo)
└─────────────────────┘

[ComboNotification overlay quando aplicável]
[Confetti particles quando pega item]
```

**Estilo**:

- Background: `primary.50` sólido
- Altura: 100vh (fullscreen)
- Touch-action: none (previne scroll)

---

### 3. FallingItem

**Responsabilidade**: Item individual que cai e pode ser clicado

**Props**:

```typescript
{
  type: 'heart' | 'cupcake' | 'photo' | 'bow',
  emoji: string,
  message: string,
  photoUrl?: string,  // se type === 'photo'
  speed: 'normal' | 'fast',
  onCatch: (type: string, message: string) => void,
  onMiss: (type: string) => void,
  id: string
}
```

**Estados**:

- `falling`: caindo normalmente
- `caught`: foi clicado (animação de "pegar")
- `missed`: saiu da tela (remove do DOM)

**Comportamento**:

1. Spawna no topo (y: -100px) em posição x aleatória
2. Cai linearmente até o fundo (y: 100vh + 100px)
3. Se clicado durante queda:
   - Trigger animação "caught" (scale up + fade out)
   - Spawn confetti na posição
   - Chama `onCatch` com mensagem
   - Remove do DOM após animação
4. Se não clicado e sai da tela:
   - Chama `onMiss`
   - Remove do DOM

**Estilo**:

```css
.falling-item {
  position: absolute;
  font-size: 3rem; /* emoji grande */
  cursor: pointer;
  user-select: none;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
  transition: transform 150ms ease;
  z-index: 10;
}

.falling-item:active {
  transform: scale(1.2);
}

/* Animação de queda */
@keyframes fall {
  from {
    transform: translateY(-100px) rotate(0deg);
  }
  to {
    transform: translateY(calc(100vh + 100px)) rotate(360deg);
  }
}

.falling-item.falling {
  animation: fall var(--fall-duration) linear forwards;
}

/* Animação de captura */
@keyframes caught {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.5);
    opacity: 1;
  }
  100% {
    transform: scale(0);
    opacity: 0;
  }
}

.falling-item.caught {
  animation: caught 300ms ease-out forwards;
}
```

**Variações por tipo**:

- `heart`: 💕, cor `primary.300`, mensagem romântica
- `cupcake`: 🧁, cor `secondary.yellow`, mensagem fofa/engraçada
- `photo`: 📸 (ou img), cor `secondary.blue`, mostra foto
- `bow`: 🎀, cor `secondary.purple`, piada interna/cheer

---

### 4. ScoreDisplay

**Responsabilidade**: Mostra pontuação e tempo

**Props**:

```typescript
{
  score: number,
  timeElapsed: number,
  itemCounts: Record<string, number>
}
```

**Layout**:

```
Top bar (fixed):
┌─────────────────────────────┐
│ 💖 25  ⏱️ 0:45             │
└─────────────────────────────┘

Bottom bar (fixed):
┌─────────────────────────────┐
│ 💕×5  🧁×3  📸×2  🎀×4      │
└─────────────────────────────┘
```

**Estilo**:

- Background: semi-transparente `rgba(255, 255, 255, 0.9)`
- Blur backdrop: `backdrop-filter: blur(8px)`
- Padding: `spacing.md`
- Shadow: `effects.shadows.sm`
- Font: `typography.sizes.lg`, `weights.bold`

---

### 5. ComboNotification

**Responsabilidade**: Mostra notificação de combo

**Props**:

```typescript
{
  comboCount: number,
  isVisible: boolean
}
```

**Layout** (center overlay):

```
┌─────────────────┐
│                 │
│   COMBO! 🔥     │ <- animação bounce + fade
│      x3         │
│                 │
└─────────────────┘
```

**Comportamento**:

- Aparece no centro quando combo >= 3
- Fica visível por 1s
- Fade out
- Animação de entrada: scale(0) → scale(1.2) → scale(1)

**Estilo**:

```css
.combo-notification {
  position: fixed;
  top: 40%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 3rem;
  font-weight: bold;
  color: var(--color-primary-400);
  text-shadow: 0 0 20px var(--color-glow);
  z-index: 100;
  pointer-events: none;
}

@keyframes comboAppear {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}
```

---

### 6. Confetti

**Responsabilidade**: Partículas de confete quando pega item

**Props**:

```typescript
{
  x: number,  // posição do item pego
  y: number,
  color: string
}
```

**Comportamento**:

- Spawna 8-12 partículas na posição (x, y)
- Cada partícula:
  - Tamanho: 4-8px
  - Forma: círculo ou quadrado aleatório
  - Direção: aleatória (360deg)
  - Velocidade: aleatória
  - Gravity: cai depois de subir
- Duração: 800ms
- Auto-remove após animação

**Estilo**:

```css
.confetti-particle {
  position: absolute;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  pointer-events: none;
  z-index: 50;
}

@keyframes confettiPop {
  0% {
    transform: translate(0, 0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(var(--tx), var(--ty)) scale(0);
    opacity: 0;
  }
}
```

---

### 7. EndScreen

**Responsabilidade**: Tela final com estatísticas e mensagem especial

**Props**:

```typescript
{
  stats: {
    score: number,
    itemsCaught: number,
    itemsMissed: number,
    bestCombo: number,
    timeElapsed: number,
    itemCountsByType: Record<string, number>
  },
  onRestart: () => void
}
```

**Layout**:

```
┌─────────────────────┐
│   Parabéns! 🎉      │ <- 2xl
│                     │
│   Você pegou:       │
│   💕 5  🧁 3        │ <- lg, grid 2x2
│   📸 2  🎀 4        │
│                     │
│   Score: 25         │ <- xl
│   Melhor combo: 5x  │
│                     │
│  ┌───────────────┐  │
│  │  Mensagem     │  │ <- Card com mensagem
│  │  especial     │  │    especial de aniversário
│  │  fofa de      │  │    background gradient
│  │  aniversário   │  │    shadow glow
│  └───────────────┘  │
│                     │
│  [ Jogar de novo ]  │ <- botão secundário
│                     │
└─────────────────────┘
```

**Estilo**:

- Background: gradient animado `primary.50` → `secondary.purple` → `secondary.blue`
- Card de mensagem: glass effect (backdrop blur + semi-transparent)
- Sparkles animadas ao redor do card
- Botão com hover effect

---

## 🎯 Game Logic Flow

### useGameLoop Hook

**Responsabilidade**: Gerencia spawning de itens e game state

```javascript
const useGameLoop = () => {
  const [gameState, setGameState] = useState('idle'); // idle | playing | ended
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [stats, setStats] = useState({...});

  // Spawn item a cada X segundos (variável)
  useEffect(() => {
    if (gameState !== 'playing') return;

    const spawnInterval = setInterval(() => {
      const newItem = generateRandomItem();
      setItems(prev => [...prev, newItem]);
    }, randomBetween(1000, 2000)); // 1-2s entre spawns

    return () => clearInterval(spawnInterval);
  }, [gameState]);

  // Game timer (opcional: limitar tempo)
  // ou jogar até pegar X itens

  return {
    gameState,
    items,
    score,
    stats,
    startGame,
    catchItem,
    missItem,
    endGame
  };
};
```

**Item Generation Logic**:

```javascript
const itemTypes = [
  { type: "heart", emoji: "💕", weight: 3, speed: "normal" },
  { type: "cupcake", emoji: "🧁", weight: 3, speed: "normal" },
  { type: "photo", emoji: "📸", weight: 2, speed: "fast" },
  { type: "bow", emoji: "🎀", weight: 2, speed: "normal" },
];

function generateRandomItem() {
  const type = weightedRandom(itemTypes);
  const message = getRandomMessageForType(type);
  const x = randomBetween(10, window.innerWidth - 60); // margem

  return {
    id: `item-${Date.now()}-${Math.random()}`,
    type: type.type,
    emoji: type.emoji,
    message,
    speed: type.speed,
    x,
    y: -100,
  };
}
```

---

### useComboDetection Hook

**Responsabilidade**: Detecta quando jogadora pega múltiplos itens em sequência rápida

```javascript
const useComboDetection = () => {
  const [combo, setCombo] = useState(0);
  const [lastCatchTime, setLastCatchTime] = useState(null);
  const [showComboNotif, setShowComboNotif] = useState(false);

  const COMBO_WINDOW = 1500; // 1.5s entre catches pra manter combo

  const registerCatch = () => {
    const now = Date.now();

    if (lastCatchTime && now - lastCatchTime < COMBO_WINDOW) {
      // Dentro da janela de combo
      const newCombo = combo + 1;
      setCombo(newCombo);

      if (newCombo >= 3) {
        setShowComboNotif(true);
        setTimeout(() => setShowComboNotif(false), 1000);
      }
    } else {
      // Reset combo
      setCombo(1);
    }

    setLastCatchTime(now);
  };

  const resetCombo = () => {
    setCombo(0);
    setLastCatchTime(null);
  };

  return {
    combo,
    showComboNotif,
    registerCatch,
    resetCombo,
  };
};
```

---

## 🎵 Audio System

### useAudioPlayer Hook

```javascript
const useAudioPlayer = () => {
  const [audioContext] = useState(() => new Audio());
  const [isPlaying, setIsPlaying] = useState(false);

  const playBackgroundMusic = (url) => {
    audioContext.src = url;
    audioContext.loop = true;
    audioContext.volume = 0.3; // baixinho
    audioContext.play();
    setIsPlaying(true);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioContext.pause();
    } else {
      audioContext.play();
    }
    setIsPlaying(!isPlaying);
  };

  return {
    playBackgroundMusic,
    toggleMusic,
    isPlaying,
  };
};
```

**Música de fundo**:

- Começa mutada por padrão (UX mobile)
- Toggle na tela inicial
- Volume baixo (30%) pra não atrapalhar
- Loop infinito

---

## 📱 Mobile Optimizations

### Touch Events

```javascript
// No FallingItem
const handleTouch = (e) => {
  e.preventDefault(); // previne scroll
  e.stopPropagation();

  if (state === "falling") {
    setState("caught");
    onCatch(type, message);

    // Haptic feedback (se suportado)
    if (navigator.vibrate) {
      navigator.vibrate(50); // vibração curta
    }
  }
};

return (
  <div
    onTouchStart={handleTouch}
    onClick={handleTouch} // fallback pra desktop testing
  >
    {emoji}
  </div>
);
```

### Viewport Setup

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no"
/>
```

### Performance

```css
/* Hardware acceleration */
.falling-item {
  will-change: transform;
  transform: translateZ(0);
}

/* Prevent text selection */
body {
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
}

/* Prevent pull-to-refresh */
body {
  overscroll-behavior: none;
}
```

---

## 📊 Game Configuration

```javascript
// src/utils/gameConfig.js
export const GAME_CONFIG = {
  // Spawning
  spawnInterval: {
    min: 1000, // mínimo 1s entre spawns
    max: 2000, // máximo 2s entre spawns
  },

  // Dificuldade
  fallDuration: {
    normal: 3000, // 3s pra cair
    fast: 2000, // 2s pra cair (mais difícil)
  },

  // Scoring
  points: {
    heart: 2,
    cupcake: 2,
    photo: 3, // mais raro/difícil = mais pontos
    bow: 3,
  },

  // Combo
  comboWindow: 1500, // 1.5s entre catches
  comboThreshold: 3, // mínimo 3 pra mostrar notificação
  comboMultiplier: 1.5, // pontos extras em combo

  // Game end conditions (escolha uma)
  gameMode: "time", // 'time' | 'items' | 'infinite'
  timeLimitSeconds: 60, // se mode = 'time'
  targetItems: 30, // se mode = 'items'

  // Item weights (chance de spawnar)
  itemWeights: {
    heart: 30, // 30%
    cupcake: 30, // 30%
    photo: 20, // 20%
    bow: 20, // 20%
  },
};
```

---

## 🎨 Animation Details

### Background Animations

```css
/* Gradient animado no fundo */
@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.start-screen,
.end-screen {
  background: linear-gradient(
    135deg,
    var(--color-primary-50),
    var(--color-secondary-purple),
    var(--color-secondary-blue)
  );
  background-size: 200% 200%;
  animation: gradientShift 8s ease infinite;
}
```

### Sparkles/Stars

```css
/* Estrelinhas flutuantes no fundo */
.sparkle {
  position: absolute;
  font-size: 1rem;
  animation: float 3s ease-in-out infinite;
  opacity: 0.6;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
}

/* Spawnar ~10 sparkles em posições aleatórias */
```

### Button Hover Effects

```css
.button {
  background: var(--color-primary-300);
  color: white;
  border: none;
  border-radius: 2rem;
  padding: 1rem 2rem;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(255, 92, 179, 0.3);
  transition: all 200ms ease;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 92, 179, 0.4);
}

.button:active {
  transform: translateY(0);
}

/* Animação de pulso no botão inicial */
@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.button-start {
  animation: pulse 2s ease-in-out infinite;
}
```

---

## 📦 Content Structure

### Mensagens por Tipo

```javascript
// src/utils/itemTypes.js
export const MESSAGES = {
  heart: [
    "Você é incrível, jhengibrinha! 💕",
    "Meu coração é todo seu 💖",
    "Te amo muito! ❤️",
    "Você me faz tão feliz 💗",
    "Cada dia com você é especial 💝",
    // ... mais 10-15 mensagens
  ],

  cupcake: [
    "Doce igual você! 🧁",
    "Você é a cereja do meu bolo 🍰",
    "Meu docinho favorito 🍭",
    "Tão gostosa quanto um cupcake 🧁",
    // ... mais 10-15 mensagens
  ],

  photo: [
    // Referências a fotos específicas dela
    "Essa foto sua é tão linda! 📸",
    "Lembro quando tiramos essa foto 💕",
    "Você arrasa nessa foto! ✨",
    // ... mais mensagens relacionadas
  ],

  bow: [
    // Piadas internas sobre cheer + piadas de vocês
    "Vai que cola, jhengibrinha! 🎀",
    "Tá na base! 💪",
    "[piada interna 1] 😂",
    "[piada interna 2] 🤭",
    // ... mais piadas/referências
  ],
};
```

### Mensagem Final (EndScreen)

```javascript
const FINAL_MESSAGE = `
Feliz pré-aniversário, meu amor! 🎉

Mesmo sendo só 2 meses juntas, cada momento 
com você é especial demais. Você é a pessoa 
mais incrível, engraçada e fofa que eu conheço.

Obrigada por existir e por fazer meus dias 
tão mais felizes! 💕

Te amo muito, jhengibrinha! 
Seu aniversário de verdade vem aí, 
mas não podia deixar passar essa data 
sem te fazer sorrir 😊

Com todo meu amor,
Zoey 💖

P.S.: Ainda tem milho e allstat te esperando! 🌽😂
`;
```

---

## 🚀 Implementation Checklist

### Fase 1: Setup (2-3h)

- [ ] Criar projeto React (Vite)
- [ ] Configurar design tokens
- [ ] Importar fontes (Google Fonts: Fredoka, Bubblegum Sans)
- [ ] Setup de animações CSS base
- [ ] Estrutura de pastas

### Fase 2: Componentes Base (3-4h)

- [ ] StartScreen
- [ ] EndScreen
- [ ] Button component
- [ ] MessagePopup component

### Fase 3: Game Logic (4-5h)

- [ ] FallingItem component + animações
- [ ] GameContainer + game loop
- [ ] useGameLoop hook
- [ ] Spawning logic
- [ ] Touch events + catch detection

### Fase 4: Polish (2-3h)

- [ ] ScoreDisplay
- [ ] ComboNotification + useComboDetection
- [ ] Confetti particles
- [ ] Background sparkles
- [ ] Audio player + toggle

### Fase 5: Content & Testing (1-2h)

- [ ] Adicionar todas as mensagens
- [ ] Adicionar fotos
- [ ] Testar em mobile real
- [ ] Ajustar timing/dificuldade
- [ ] Mensagem final personalizada

### Fase 6: Deploy (30min)

- [ ] Build otimizado
- [ ] Deploy no servidor
- [ ] Testar URL final
- [ ] Compartilhar com Jhene! 🎉

---

## 🎯 Success Metrics

**O jogo está pronto quando:**

- ✅ Funciona perfeitamente em mobile (touch)
- ✅ Todos os itens tem mensagens fofas
- ✅ Animações são suaves (60fps)
- ✅ Visual é kawaii e colorido
- ✅ Jhene sorri jogando! 💕

---

## 📝 Notas Finais

**Pontos de atenção**:

- Testar em mobile REAL (não só DevTools)
- Performance: não spawnar itens demais ao mesmo tempo (máx 5-6 na tela)
- Haptic feedback se disponível
- Música default mutada (UX mobile)

\*\*Nice to
