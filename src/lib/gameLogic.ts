import {
  type Board,
  type BlockShape,
  type Position,
  type CellValue,
  BOARD_SIZE,
  EMPTY,
} from "@/types/game";

const BLOCK_COLORS = [
  "bg-rose-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-cyan-500",
  "bg-violet-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-teal-500",
];

const BLOCK_GLOW = [
  "shadow-rose-500/50",
  "shadow-amber-500/50",
  "shadow-emerald-500/50",
  "shadow-cyan-500/50",
  "shadow-violet-500/50",
  "shadow-pink-500/50",
  "shadow-orange-500/50",
  "shadow-teal-500/50",
];

export const getBlockColor = (colorIndex: number) =>
  BLOCK_COLORS[(colorIndex - 1) % BLOCK_COLORS.length];

export const getBlockGlow = (colorIndex: number) =>
  BLOCK_GLOW[(colorIndex - 1) % BLOCK_GLOW.length];

const BLOCK_SHAPES: Position[][] = [
  // Single
  [{ row: 0, col: 0 }],
  // Line horizontal 2
  [{ row: 0, col: 0 }, { row: 0, col: 1 }],
  // Line horizontal 3
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }],
  // Line horizontal 4
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 }],
  // Line horizontal 5
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 0, col: 3 }, { row: 0, col: 4 }],
  // Line vertical 2
  [{ row: 0, col: 0 }, { row: 1, col: 0 }],
  // Line vertical 3
  [{ row: 0, col: 0 }, { row: 1, col: 0 }, { row: 2, col: 0 }],
  // Line vertical 4
  [{ row: 0, col: 0 }, { row: 1, col: 0 }, { row: 2, col: 0 }, { row: 3, col: 0 }],
  // Line vertical 5
  [{ row: 0, col: 0 }, { row: 1, col: 0 }, { row: 2, col: 0 }, { row: 3, col: 0 }, { row: 4, col: 0 }],
  // Square 2x2
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 1, col: 0 }, { row: 1, col: 1 }],
  // L shape
  [{ row: 0, col: 0 }, { row: 1, col: 0 }, { row: 2, col: 0 }, { row: 2, col: 1 }],
  // L mirrored
  [{ row: 0, col: 1 }, { row: 1, col: 1 }, { row: 2, col: 0 }, { row: 2, col: 1 }],
  // T shape
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 0, col: 2 }, { row: 1, col: 1 }],
  // S shape
  [{ row: 0, col: 1 }, { row: 0, col: 2 }, { row: 1, col: 0 }, { row: 1, col: 1 }],
  // Z shape
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 1, col: 1 }, { row: 1, col: 2 }],
  // Corner
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 1, col: 0 }],
  // Corner mirrored
  [{ row: 0, col: 0 }, { row: 0, col: 1 }, { row: 1, col: 1 }],
  // Plus
  [{ row: 0, col: 1 }, { row: 1, col: 0 }, { row: 1, col: 1 }, { row: 1, col: 2 }, { row: 2, col: 1 }],
];

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => EMPTY)
  );
}

export function generateRandomPiece(): BlockShape {
  const shapeIndex = Math.floor(Math.random() * BLOCK_SHAPES.length);
  const colorIndex = Math.floor(Math.random() * 8) + 1;
  const cells = BLOCK_SHAPES[shapeIndex].map((c) => ({ ...c }));
  return { cells, color: colorIndex as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 };
}

export function generatePieces(count: number = 3): BlockShape[] {
  return Array.from({ length: count }, () => generateRandomPiece());
}

export function canPlacePiece(
  board: Board,
  piece: BlockShape,
  position: Position
): boolean {
  return piece.cells.every((cell) => {
    const newRow = position.row + cell.row;
    const newCol = position.col + cell.col;
    return (
      newRow >= 0 &&
      newRow < BOARD_SIZE &&
      newCol >= 0 &&
      newCol < BOARD_SIZE &&
      board[newRow][newCol] === EMPTY
    );
  });
}

export function placePiece(
  board: Board,
  piece: BlockShape,
  position: Position
): Board {
  const newBoard = board.map((row) => [...row]);
  piece.cells.forEach((cell) => {
    const newRow = position.row + cell.row;
    const newCol = position.col + cell.col;
    newBoard[newRow][newCol] = piece.color as CellValue;
  });
  return newBoard;
}

export function clearLines(board: Board): {
  board: Board;
  clearedCount: number;
} {
  const rowsToClear: number[] = [];
  const colsToClear: number[] = [];

  // Check rows
  for (let r = 0; r < BOARD_SIZE; r++) {
    if (board[r].every((cell) => cell !== EMPTY)) {
      rowsToClear.push(r);
    }
  }

  // Check columns
  for (let c = 0; c < BOARD_SIZE; c++) {
    let full = true;
    for (let r = 0; r < BOARD_SIZE; r++) {
      if (board[r][c] === EMPTY) {
        full = false;
        break;
      }
    }
    if (full) colsToClear.push(c);
  }

  if (rowsToClear.length === 0 && colsToClear.length === 0) {
    return { board, clearedCount: 0 };
  }

  const newBoard = board.map((row) => [...row]);

  rowsToClear.forEach((r) => {
    for (let c = 0; c < BOARD_SIZE; c++) {
      newBoard[r][c] = EMPTY;
    }
  });

  colsToClear.forEach((c) => {
    for (let r = 0; r < BOARD_SIZE; r++) {
      newBoard[r][c] = EMPTY;
    }
  });

  return {
    board: newBoard,
    clearedCount: rowsToClear.length + colsToClear.length,
  };
}

export function isGameOver(board: Board, pieces: BlockShape[]): boolean {
  return pieces.every((piece) => {
    for (let r = 0; r < BOARD_SIZE; r++) {
      for (let c = 0; c < BOARD_SIZE; c++) {
        if (canPlacePiece(board, piece, { row: r, col: c })) {
          return false;
        }
      }
    }
    return true;
  });
}

export function calculateScore(
  linesCleared: number,
  level: number
): number {
  const basePoints = [0, 100, 300, 600, 1000];
  return (basePoints[Math.min(linesCleared, 4)] || 100) * level;
}

export function getHighScore(): number {
  try {
    const saved = localStorage.getItem("block-blast-highscore");
    return saved ? parseInt(saved, 10) : 0;
  } catch {
    return 0;
  }
}

export function saveHighScore(score: number): void {
  try {
    const current = getHighScore();
    if (score > current) {
      localStorage.setItem("block-blast-highscore", score.toString());
    }
  } catch {
    // localStorage not available
  }
}

export function getRecentGames(): { score: number; date: string }[] {
  try {
    const saved = localStorage.getItem("block-blast-recent");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveRecentGame(score: number): void {
  try {
    const recent = getRecentGames();
    recent.unshift({
      score,
      date: new Date().toLocaleDateString("uz-UZ"),
    });
    if (recent.length > 10) recent.pop();
    localStorage.setItem("block-blast-recent", JSON.stringify(recent));
  } catch {
    // localStorage not available
  }
}
