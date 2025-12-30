
import React from 'react';
import { GameState } from '../types';

interface HUDProps {
  score: number;
  streak: number;
  level: number;
  gameState: GameState;
}

const HUD: React.FC<HUDProps> = ({ score, streak, level, gameState }) => {
  if (gameState === GameState.MENU) return null;

  return (
    <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start pointer-events-none z-10">
      <div className="space-y-1">
        <div className="bg-slate-950/80 border border-slate-800 px-3 py-1 rounded backdrop-blur-sm">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">TVL Locked</div>
          <div className="text-xl text-blue-400 font-extrabold flex items-baseline">
            {score.toLocaleString()} <span className="text-[10px] ml-1">STACKS</span>
          </div>
        </div>
        
        {streak > 0 && (
          <div className="bg-yellow-500/10 border border-yellow-500/50 px-2 py-0.5 rounded animate-pulse">
            <div className="text-[10px] text-yellow-500 font-bold uppercase">Yield Streak</div>
            <div className="text-sm text-yellow-400 font-extrabold">x{streak}</div>
          </div>
        )}
      </div>

      <div className="bg-slate-950/80 border border-slate-800 px-3 py-1 rounded text-right backdrop-blur-sm">
        <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">Volatility</div>
        <div className="text-sm text-red-400 font-extrabold">Level {level}</div>
      </div>
    </div>
  );
};

export default HUD;
