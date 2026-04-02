"use client";

import { useBoardState } from "@/hooks/useBoardState";
import Board from "@/components/Board";

export default function Home() {
  const { board, addCard, deleteCard, renameColumn, moveCard } = useBoardState();

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>
          <span>Kan</span>ban
        </h1>
      </header>
      <main className="board-wrapper">
        <Board
          board={board}
          onMoveCard={moveCard}
          onAddCard={addCard}
          onDeleteCard={deleteCard}
          onRenameColumn={renameColumn}
        />
      </main>
    </div>
  );
}
