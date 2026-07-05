import { useState, useCallback } from "react";
import {
  type Board,
  type BlockShape,
  type Position,
  type GameState,
  BOARD_SIZE,
  EMPTY,
} from "@/types/game";
import {
  createEmptyBoard,
  generatePieces,
  canPlacePiece,
  placePiece,
  clearLines,
  isGameOver,
  calculateScore,
  getHighScore,
  saveHighScore,
  getRecentGames,
  saveRecentGame,
} from "@/lib/gameLogic";

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(() => ({
    board: createEmptyBoard(),
    currentPieces: generatePieces(3),
    score: 0,
    highScore: getHighScore(),
    gameOver: false,
    level: 1,
    linesCleared: 0,
  }));

  const [recentGames] = useState(getRecentGames);

  const [hoverCell, setHoverCell] = useState<Position | null>(null);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [placementValid, setPlacementValid] = useState(false);

  const checkPlacement = useCallback(
    (piece: BlockShape | null, pos: Position | null) => {
      if (!piece || !pos) {
        setPlacementValid(false);
        return false;
      }
      const valid = canPlacePiece(gameState.board, piece, pos);
      setPlacementValid(valid);
      return valid;
    },
    [gameState.board]
  );

  const placePieceAt = useCallback(
    (pieceIndex: number, position: Position) => {
      setGameState((prev) => {
        const piece = prev.currentPieces[pieceIndex];
        if (!piece) return prev;

        if (!canPlacePiece(prev.board, piece, position)) return prev;

        const newBoard = placePiece(prev.board, piece, position);
        const { board: clearedBoard, clearedCount } = clearLines(newBoard);

        const newLinesCleared = prev.linesCleared + clearedCount;
        const newLevel = Math.floor(newLinesCleared / 10) + 1;
        const points = calculateScore(clearedCount, newLevel);
        const newScore = prev.score + points;

        const newPieces = prev.currentPieces.filter((_, i) => i !== pieceIndex);

        const allPlaced = newPieces.length === 0;
        const newHighScore = Math.max(newScore, prev.highScore);

        if (newHighScore > prev.highScore) {
          saveHighScore(newHighScore);
        }

        let gameOver = false;
        if (allPlaced) {
          const freshPieces = generatePieces(3);
          gameOver = isGameOver(clearedBoard, freshPieces);
          if (!gameOver) {
            return {
              ...prev,
              board: clearedBoard,
              currentPieces: freshPieces,
              score: newScore,
              highScore: newHighScore,
              level: newLevel,
              linesCleared: newLinesCleared,
            };
          }
        } else {
          gameOver = isGameOver(clearedBoard, newPieces);
        }

        if (gameOver) {
          saveRecentGame(newScore);
        }

        return {
          ...prev,
          board: clearedBoard,
          currentPieces: allPlaced ? generatePieces(3) : newPieces,
          score: newScore,
          highScore: newHighScore,
          gameOver,
          level: newLevel,
          linesCleared: newLinesCleared,
        };
      });

      setSelectedPiece(null);
      setHoverCell(null);
    },
    []
  );

  const resetGame = useCallback(() => {
    setGameState({
      board: createEmptyBoard(),
      currentPieces: generatePieces(3),
      score: 0,
      highScore: getHighScore(),
      gameOver: false,
      level: 1,
      linesCleared: 0,
    });
    setSelectedPiece(null);
    setHoverCell(null);
  }, []);

  return {
    gameState,
    recentGames,
    hoverCell,
    setHoverCell,
    selectedPiece,
    setSelectedPiece,
    placementValid,
    checkPlacement,
    placePieceAt,
    resetGame,
  };
}
