import { Trophy, RotateCcw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface GameOverModalProps {
  score: number;
  highScore: number;
  isNewRecord: boolean;
  onReset: () => void;
}

export function GameOverModal({
  score,
  highScore,
  isNewRecord,
  onReset,
}: GameOverModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className={cn(
          "relative w-full max-w-sm bg-gradient-to-b from-slate-800 to-slate-900",
          "rounded-3xl border border-slate-700/50 shadow-2xl p-8",
          "animate-in fade-in zoom-in-95 duration-300"
        )}
      >
        {isNewRecord && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1 bg-gradient-to-r from-yellow-500 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-amber-500/30">
              <Sparkles className="w-3 h-3" />
              NEW RECORD
              <Sparkles className="w-3 h-3" />
            </div>
          </div>
        )}

        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Game Over</h2>
          <p className="text-slate-400 text-sm">Great effort! Try again?</p>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Score</div>
            <div className="text-2xl font-bold text-white tabular-nums">
              {score.toLocaleString()}
            </div>
          </div>
          <div className="text-center p-3 bg-slate-700/30 rounded-xl">
            <div className="text-xs text-slate-400 uppercase tracking-wider mb-1">Best</div>
            <div className="text-2xl font-bold text-amber-400 tabular-nums">
              {highScore.toLocaleString()}
            </div>
          </div>
        </div>

        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-500/25"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </button>
      </div>
    </div>
  );
}
