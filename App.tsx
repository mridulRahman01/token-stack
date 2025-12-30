import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  GameState,
  Block,
  FallingBlock,
  FeedbackMessage,
  TokenColor,
} from "./types";
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  BLOCK_HEIGHT,
  WIN_SCORE,
  PERFECT_RANGE,
  INITIAL_BLOCK_WIDTH,
  INITIAL_SPEED,
  TOKEN_COLORS,
  MIN_WIDTH_STANDARD,
  MIN_WIDTH_STRICT,
} from "./constants";
import Overlay from "./components/Overlay";
import HUD from "./components/HUD";

declare global {
  interface Window {
    Scrolly: any;
  }
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [score, setScore] = useState(0);
  const [perfectStreak, setPerfectStreak] = useState(0);
  const [level, setLevel] = useState(1);
  const [cameraY, setCameraY] = useState(0);
  const [isStrict, setIsStrict] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>();
  const scrollLock = useRef(false);

  const stateRef = useRef({
    gameState: GameState.MENU,
    score: 0,
    perfectStreak: 0,
    level: 1,
    currentBlock: null as Block | null,
    stack: [] as Block[],
    fallingBlocks: [] as FallingBlock[],
    feedback: [] as FeedbackMessage[],
    shake: 0,
    cameraOffset: 0,
    targetCameraOffset: 0,
    minWidth: MIN_WIDTH_STANDARD,
    tutorialStep: 0,
  });

  const getNextTokenColor = (h: number): TokenColor => {
    const types: TokenColor[] = ["USDC", "ETH", "MEME"];
    return types[Math.floor(h / 5) % types.length];
  };

  const createInitialStack = () => [
    {
      id: "base",
      x: (CANVAS_WIDTH - INITIAL_BLOCK_WIDTH) / 2,
      y: CANVAS_HEIGHT - BLOCK_HEIGHT - 20,
      width: INITIAL_BLOCK_WIDTH,
      height: BLOCK_HEIGHT,
      dir: 1,
      speed: 0,
      colorType: "USDC",
    },
  ];

  const initGame = useCallback(
    (mode: GameState = GameState.PLAYING) => {
      window.Scrolly?.track("game_start");

      const base = createInitialStack();
      const nextY = base[0].y - BLOCK_HEIGHT;

      stateRef.current = {
        gameState: mode,
        score: 0,
        perfectStreak: 0,
        level: 1,
        stack: base,
        currentBlock: {
          id: "block-1",
          x: 0,
          y: nextY,
          width: INITIAL_BLOCK_WIDTH,
          height: BLOCK_HEIGHT,
          dir: 1,
          speed: INITIAL_SPEED,
          colorType: getNextTokenColor(1),
        },
        fallingBlocks: [],
        feedback: [],
        shake: 0,
        cameraOffset: 0,
        targetCameraOffset: 0,
        minWidth: isStrict ? MIN_WIDTH_STRICT : MIN_WIDTH_STANDARD,
        tutorialStep: 0,
      };

      setGameState(mode);
      setScore(0);
      setPerfectStreak(0);
      setLevel(1);
      setCameraY(0);
      setTutorialStep(0);
    },
    [isStrict]
  );

  const handleDrop = useCallback(() => {
    const s = stateRef.current;
    if (
      (s.gameState !== GameState.PLAYING &&
        s.gameState !== GameState.TUTORIAL) ||
      !s.currentBlock
    )
      return;

    const current = s.currentBlock;
    const prev = s.stack[s.stack.length - 1];
    const left = Math.max(current.x, prev.x);
    const right = Math.min(current.x + current.width, prev.x + prev.width);
    const overlap = right - left;

    if (overlap <= 0 || overlap < s.minWidth) {
      window.Scrolly?.track("game_end", {
        result: "lose",
        finalScore: s.score,
      });
      s.gameState = GameState.GAME_OVER;
      setGameState(GameState.GAME_OVER);
      return;
    }

    const isPerfect = Math.abs(current.x - prev.x) <= PERFECT_RANGE;
    const placedWidth = isPerfect ? prev.width : overlap;
    const placedX = isPerfect ? prev.x : left;

    s.stack.push({
      ...current,
      x: placedX,
      width: placedWidth,
      id: `placed-${s.stack.length}`,
    });
    s.score += 1;
    s.level = Math.floor(s.score / 5) + 1;

    window.Scrolly?.track("score_update", { score: s.score });

    setScore(s.score);
    setLevel(s.level);

    if (s.score >= WIN_SCORE) {
      window.Scrolly?.track("game_end", { result: "win", finalScore: s.score });
      s.gameState = GameState.WIN;
      setGameState(GameState.WIN);
      return;
    }

    s.currentBlock = {
      id: `block-${s.stack.length}`,
      x: Math.random() > 0.5 ? 0 : CANVAS_WIDTH - placedWidth,
      y: placedX - BLOCK_HEIGHT,
      width: placedWidth,
      height: BLOCK_HEIGHT,
      dir: Math.random() > 0.5 ? 1 : -1,
      speed: INITIAL_SPEED + s.level * 0.5,
      colorType: getNextTokenColor(s.stack.length),
    };
  }, []);

  // 🔥 SCROLL = PRIMARY GAME INPUT
  useEffect(() => {
    if (gameState !== GameState.PLAYING && gameState !== GameState.TUTORIAL)
      return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (scrollLock.current) return;

      scrollLock.current = true;
      handleDrop();
      setTimeout(() => (scrollLock.current = false), 150);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [handleDrop, gameState]);

  useEffect(() => {
    const loop = () => {
      requestRef.current = requestAnimationFrame(loop);
    };
    requestRef.current = requestAnimationFrame(loop);
    return () => requestRef.current && cancelAnimationFrame(requestRef.current);
  }, []);

  return (
    <div
      className="relative w-screen h-screen flex flex-col items-center justify-center bg-slate-950"
      onMouseDown={handleDrop}
      onTouchStart={handleDrop}
    >
      <canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
      <HUD
        score={score}
        streak={perfectStreak}
        level={level}
        gameState={gameState}
      />
      <Overlay
        gameState={gameState}
        score={score}
        streak={perfectStreak}
        isStrict={isStrict}
        onToggleStrict={() => setIsStrict(!isStrict)}
        onStart={() => initGame(GameState.PLAYING)}
        onStartTutorial={() => initGame(GameState.TUTORIAL)}
      />
    </div>
  );
};

export default App;
