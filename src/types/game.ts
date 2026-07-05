export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type Board = CellValue[][];

export interface Position {
  row: number;
  col: number;
}

export interface BlockShape {
  cells: Position[];
  color: number;
}

export interface GameState {
  board: Board;
  currentPieces: BlockShape[];
  score: number;
  highScore: number;
  gameOver: boolean;
  level: number;
  linesCleared: number;
}

export const BOARD_SIZE = 8;
export const EMPTY: CellValue = 0;
