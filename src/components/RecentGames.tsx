import { Clock, Medal } from "lucide-react";

interface RecentGame {
  score: number;
  date: string;
}

interface RecentGamesProps {
  games: RecentGame[];
}

export function RecentGames({ games }: RecentGamesProps) {
  if (games.length === 0) return null;

  return (
    <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/40 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-4 h-4 text-slate-400" />
        <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
          Recent Games
        </h3>
      </div>
      <div className="space-y-1.5">
        {games.slice(0, 5).map((game, i) => (
          <div
            key={i}
            className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-slate-800/30"
          >
            <div className="flex items-center gap-2">
              {i === 0 && <Medal className="w-3.5 h-3.5 text-yellow-400" />}
              {i === 1 && <Medal className="w-3.5 h-3.5 text-slate-400" />}
              {i === 2 && <Medal className="w-3.5 h-3.5 text-amber-600" />}
              <span className="text-sm text-slate-300">{game.date}</span>
            </div>
            <span className="text-sm font-bold text-white tabular-nums">
              {game.score.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
