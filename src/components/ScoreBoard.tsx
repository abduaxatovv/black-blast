import { Trophy, Zap, Target, RotateCcw } from "lucide-react";

interface ScoreBoardProps {
  score: number;
  highScore: number;
  level: number;
  onReset: () => void;
}

export function ScoreBoard({
  score,
  highScore,
  level,
  onReset,
}: ScoreBoardProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-slate-800/60 px-4 py-2 rounded-xl border border-slate-700/50">
          <Zap className="w-5 h-5 text-amber-400" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Score</div>
            <div className="text-xl font-bold text-white tabular-nums">
              {score.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/60 px-4 py-2 rounded-xl border border-slate-700/50">
          <Trophy className="w-5 h-5 text-yellow-400" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Best</div>
            <div className="text-xl font-bold text-white tabular-nums">
              {highScore.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-slate-800/60 px-4 py-2 rounded-xl border border-slate-700/50">
          <Target className="w-5 h-5 text-emerald-400" />
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-400">Level</div>
            <div className="text-xl font-bold text-white tabular-nums">{level}</div>
          </div>
        </div>
      </div>

      <button
        onClick={onReset}
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-2.5 px-4 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/25"
      >
        <RotateCcw className="w-4 h-4" />
        New Game
      </button>
    </div>
  );
}
