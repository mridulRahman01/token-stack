
import React from 'react';
import { GameState } from '../types';
import { WIN_SCORE, MIN_WIDTH_STANDARD, MIN_WIDTH_STRICT } from '../constants';

interface OverlayProps {
  gameState: GameState;
  score: number;
  streak: number;
  isStrict: boolean;
  onToggleStrict: () => void;
  onStart: () => void;
  onStartTutorial: () => void;
}

const Overlay: React.FC<OverlayProps> = ({ gameState, score, streak, isStrict, onToggleStrict, onStart, onStartTutorial }) => {
  if (gameState === GameState.PLAYING || gameState === GameState.TUTORIAL) return null;

  return (
    <div className="absolute inset-0 bg-slate-950/90 flex flex-col items-center justify-center p-8 text-center z-20 backdrop-blur-md">
      {gameState === GameState.MENU && (
        <div className="space-y-6 animate-in fade-in zoom-in duration-500 flex flex-col items-center">
          <div className="space-y-1">
            <h1 className="text-4xl font-black text-white tracking-tighter leading-none italic">
              TOKEN STACK<br/>
              <span className="text-blue-500 not-italic">PROTOCOL</span>
            </h1>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em]">Liquidate or Accumulate</p>
          </div>
          
          <div className="w-full py-4 px-6 bg-slate-900 border border-slate-800 rounded-xl space-y-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              <p className="text-[10px] text-slate-300 font-bold uppercase">Stack exactly for Yield Boost</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500"></div>
              <p className="text-[10px] text-slate-300 font-bold uppercase">Misalignment leads to Liquidation</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <p className="text-[10px] text-slate-300 font-bold uppercase">Target: {WIN_SCORE} TVL</p>
            </div>
          </div>

          <div className="w-full space-y-2">
            <button 
              onClick={(e) => { e.stopPropagation(); onStart(); }}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black text-lg uppercase tracking-widest rounded-lg border-b-4 border-blue-800 active:border-b-0 active:translate-y-1 transition-all"
            >
              Launch Mainnet
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); onStartTutorial(); }}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase tracking-[0.2em] rounded-lg border-b-2 border-slate-950 active:border-b-0 active:translate-y-0.5 transition-all"
            >
              Protocol Training
            </button>
          </div>

          {/* Toggle for Precision Mode */}
          <div className="w-full bg-slate-900/50 border border-slate-800 p-3 rounded-lg flex items-center justify-between">
            <div className="text-left">
              <div className="text-[10px] text-blue-400 font-black uppercase">Precision Protocol</div>
              <div className="text-[9px] text-slate-500 uppercase font-bold">Limit: {isStrict ? MIN_WIDTH_STRICT : MIN_WIDTH_STANDARD}px</div>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleStrict(); }}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${isStrict ? 'bg-blue-600' : 'bg-slate-700'}`}
            >
              <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isStrict ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>
      )}

      {gameState === GameState.GAME_OVER && (
        <div className="space-y-6 animate-in zoom-in duration-300 flex flex-col items-center">
          <div className="space-y-2">
            <h2 className="text-5xl font-black text-red-500 italic tracking-tighter">LIQUIDATED</h2>
            <p className="text-slate-400 text-xs font-bold uppercase">Protocol failure: Liquidity lost</p>
          </div>

          <div className="grid grid-cols-2 gap-4 w-full">
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Total TVL</div>
              <div className="text-2xl text-white font-black">{score}</div>
            </div>
            <div className="p-4 bg-slate-900 border border-slate-800 rounded-lg">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Max Streak</div>
              <div className="text-2xl text-yellow-500 font-black">x{streak}</div>
            </div>
          </div>

          <button 
            onClick={(e) => { e.stopPropagation(); onStart(); }}
            className="w-full py-4 bg-slate-100 hover:bg-white text-slate-950 font-black text-lg uppercase tracking-widest rounded-lg border-b-4 border-slate-400 active:border-b-0 active:translate-y-1 transition-all"
          >
            Reconnect Wallet
          </button>
        </div>
      )}

      {gameState === GameState.WIN && (
        <div className="space-y-6 animate-in bounce-in duration-500 flex flex-col items-center">
          <div className="space-y-2">
            <div className="inline-block px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-[10px] font-black uppercase mb-2">Success</div>
            <h2 className="text-4xl font-black text-white italic tracking-tighter">TVL ATH REACHED</h2>
            <p className="text-slate-400 text-xs font-bold uppercase">Protocol secured at {score} blocks</p>
          </div>

          <div className="relative p-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl overflow-hidden shadow-2xl w-full">
            <div className="relative z-10">
              <div className="text-sm text-white/70 font-bold uppercase mb-1">Yield Achieved</div>
              <div className="text-5xl text-white font-black tracking-tighter">{score}</div>
              <div className="text-[10px] text-white/80 font-bold uppercase mt-2">Maximum Efficiency Protocol</div>
            </div>
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          </div>

          <button 
            onClick={(e) => { e.stopPropagation(); onStart(); }}
            className="w-full py-4 bg-green-500 hover:bg-green-400 text-slate-950 font-black text-lg uppercase tracking-widest rounded-lg border-b-4 border-green-700 active:border-b-0 active:translate-y-1 transition-all"
          >
            Start New Cycle
          </button>
        </div>
      )}
    </div>
  );
};

export default Overlay;
