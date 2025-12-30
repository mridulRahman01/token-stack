
export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  WIN = 'WIN',
  GAME_OVER = 'GAME_OVER',
  TUTORIAL = 'TUTORIAL'
}

export type TokenColor = 'USDC' | 'ETH' | 'MEME';

export interface Block {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  dir: 1 | -1;
  speed: number;
  colorType: TokenColor;
}

export interface FallingBlock {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  colorType: TokenColor;
  vy: number;
  opacity: number;
}

export interface FeedbackMessage {
  id: string;
  text: string;
  x: number;
  y: number;
  opacity: number;
}
