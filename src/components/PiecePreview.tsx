import { type BlockShape, BOARD_SIZE } from "@/types/game";
import { getBlockColor, getBlockGlow } from "@/lib/gameLogic";
import { cn } from "@/lib/utils";

interface PiecePreviewProps {
  piece: BlockShape;
  index: number;
  isSelected: boolean;
  onSelect: (index: number) => void;
}

export function PiecePreview({
  piece,
  index,
  isSelected,
  onSelect,
}: PiecePreviewProps) {
  const maxRow = Math.max(...piece.cells.map((c) => c.row));
  const maxCol = Math.max(...piece.cells.map((c) => c.col));
  const gridRows = maxRow + 1;
  const gridCols = maxCol + 1;

  return (
    <button
      onClick={() => onSelect(index)}
      className={cn(
        "relative p-3 rounded-xl transition-all duration-200",
        "border-2",
        isSelected
          ? "border-indigo-400 bg-indigo-500/20 scale-110 shadow-lg shadow-indigo-500/30"
          : "border-slate-600/50 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-700/50 hover:scale-105"
      )}
    >
      <div
        className="grid gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${gridCols}, 1.25rem)`,
          gridTemplateRows: `repeat(${gridRows}, 1.25rem)`,
        }}
      >
        {Array.from({ length: gridRows }).map((_, r) =>
          Array.from({ length: gridCols }).map((_, c) => {
            const cell = piece.cells.find(
              (cell) => cell.row === r && cell.col === c
            );
            const isFilled = !!cell;

            return (
              <div
                key={`${r}-${c}`}
                className={cn(
                  "w-5 h-5 rounded-sm",
                  isFilled && getBlockColor(piece.color),
                  isFilled && getBlockGlow(piece.color),
                  isFilled && "shadow-md",
                  !isFilled && "bg-transparent"
                )}
              >
                {isFilled && (
                  <div className="w-full h-full rounded-sm bg-gradient-to-br from-white/25 to-transparent" />
                )}
              </div>
            );
          })
        )}
      </div>
    </button>
  );
}
