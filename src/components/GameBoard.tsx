import { type Board as BoardType, type Position, type BlockShape, BOARD_SIZE, EMPTY } from "@/types/game";
import { getBlockColor, getBlockGlow } from "@/lib/gameLogic";
import { cn } from "@/lib/utils";

interface GameBoardProps {
  board: BoardType;
  hoverCell: Position | null;
  selectedPiece: BlockShape | null;
  placementValid: boolean;
  onCellClick: (position: Position) => void;
  onCellHover: (position: Position | null) => void;
}

export function GameBoard({
  board,
  hoverCell,
  selectedPiece,
  placementValid,
  onCellClick,
  onCellHover,
}: GameBoardProps) {
  const getHighlightCells = (): Set<string> => {
    if (!hoverCell || !selectedPiece) return new Set();
    const cells = new Set<string>();
    selectedPiece.cells.forEach((cell: Position) => {
      const r = hoverCell.row + cell.row;
      const c = hoverCell.col + cell.col;
      if (r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE) {
        cells.add(`${r}-${c}`);
      }
    });
    return cells;
  };

  const highlightCells = getHighlightCells();

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-pink-500/20 rounded-2xl blur-xl" />
      <div
        className="relative grid gap-[3px] p-3 bg-slate-900/80 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-2xl"
        style={{
          gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => {
            const isHighlight = highlightCells.has(`${r}-${c}`);
            const isEmpty = cell === EMPTY;

            return (
              <button
                key={`${r}-${c}`}
                className={cn(
                  "w-10 h-10 sm:w-12 sm:h-12 rounded-lg transition-all duration-150 relative",
                  "border border-slate-700/30",
                  isEmpty && !isHighlight && "bg-slate-800/60 hover:bg-slate-700/60",
                  isEmpty && isHighlight && placementValid && "bg-emerald-500/30 border-emerald-400/50 scale-105",
                  isEmpty && isHighlight && !placementValid && "bg-red-500/30 border-red-400/50",
                  !isEmpty && getBlockColor(cell),
                  !isEmpty && "shadow-lg",
                  !isEmpty && getBlockGlow(cell)
                )}
                onClick={() => onCellClick({ row: r, col: c })}
                onMouseEnter={() => onCellHover({ row: r, col: c })}
                onMouseLeave={() => onCellHover(null)}
              >
                {!isEmpty && (
                  <div className="absolute inset-[2px] rounded-md bg-gradient-to-br from-white/20 to-transparent" />
                )}
                {isHighlight && isEmpty && placementValid && (
                  <div className="absolute inset-[2px] rounded-md border-2 border-dashed border-emerald-400/60 animate-pulse" />
                )}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
