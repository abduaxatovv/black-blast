import { Blocks } from "lucide-react";
import { useGameState } from "@/hooks/useGameState";
import { GameBoard } from "@/components/GameBoard";
import { PiecePreview } from "@/components/PiecePreview";
import { ScoreBoard } from "@/components/ScoreBoard";
import { GameOverModal } from "@/components/GameOverModal";
import { RecentGames } from "@/components/RecentGames";

function App() {
  const {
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
  } = useGameState();

  const handleCellClick = (position: { row: number; col: number }) => {
    if (selectedPiece === null) return;
    placePieceAt(selectedPiece, position);
  };

  const handleCellHover = (position: { row: number; col: number } | null) => {
    setHoverCell(position);
    if (selectedPiece !== null) {
      checkPlacement(gameState.currentPieces[selectedPiece], position);
    }
  };

  const handleSelectPiece = (index: number) => {
    setSelectedPiece(selectedPiece === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="py-4 px-6">
          <div className="max-w-4xl mx-auto flex items-center justify-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
              <Blocks className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Block Blast
            </h1>
          </div>
        </header>

        {/* Main Game */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-6 p-4 sm:p-6 max-w-6xl mx-auto w-full">
          {/* Left Panel */}
          <div className="w-full lg:w-48 flex flex-row lg:flex-col gap-4 justify-center">
            <div className="flex-1 lg:flex-none">
              <ScoreBoard
                score={gameState.score}
                highScore={gameState.highScore}
                level={gameState.level}
                onReset={resetGame}
              />
            </div>
          </div>

          {/* Board */}
          <div className="flex-shrink-0">
            <GameBoard
              board={gameState.board}
              hoverCell={hoverCell}
              selectedPiece={
                selectedPiece !== null
                  ? gameState.currentPieces[selectedPiece]
                  : null
              }
              placementValid={placementValid}
              onCellClick={handleCellClick}
              onCellHover={handleCellHover}
            />
          </div>

          {/* Right Panel - Pieces */}
          <div className="w-full lg:w-56 flex flex-col items-center gap-4">
            <div className="text-center">
              <div className="text-xs uppercase tracking-wider text-slate-400 mb-2">
                Your Blocks
              </div>
              <div className="text-[10px] text-slate-500">
                Select a block, then click the board
              </div>
            </div>
            <div className="flex lg:flex-col gap-3">
              {gameState.currentPieces.map((piece, index) => (
                <PiecePreview
                  key={`${index}-${piece.color}`}
                  piece={piece}
                  index={index}
                  isSelected={selectedPiece === index}
                  onSelect={handleSelectPiece}
                />
              ))}
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-3 px-6 text-center">
          <RecentGames games={recentGames} />
        </footer>
      </div>

      {/* Game Over Modal */}
      {gameState.gameOver && (
        <GameOverModal
          score={gameState.score}
          highScore={gameState.highScore}
          isNewRecord={gameState.score >= gameState.highScore && gameState.score > 0}
          onReset={resetGame}
        />
      )}
    </div>
  );
}

export default App;
