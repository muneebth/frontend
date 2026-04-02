"use client";

import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Board } from "@/types/kanban";
import { seedBoard } from "@/data/seed";

export function useBoardState() {
  const [board, setBoard] = useState<Board>(() => ({
    columns: seedBoard.columns.map((col) => ({
      ...col,
      cards: col.cards.map((card) => ({ ...card })),
    })),
  }));

  function addCard(columnId: string, title: string, details: string, dueDate = "") {
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId
          ? {
              ...col,
              cards: [
                ...col.cards,
                { id: uuidv4(), title, details, ...(dueDate ? { dueDate } : {}) },
              ],
            }
          : col
      ),
    }));
  }

  function deleteCard(columnId: string, cardId: string) {
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId
          ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) }
          : col
      ),
    }));
  }

  function renameColumn(columnId: string, newName: string) {
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, name: newName } : col
      ),
    }));
  }

  function moveCard(
    sourceColumnId: string,
    sourceIndex: number,
    destColumnId: string,
    destIndex: number
  ) {
    setBoard((prev) => {
      const columns = prev.columns.map((col) => ({ ...col, cards: [...col.cards] }));
      const sourceCol = columns.find((c) => c.id === sourceColumnId)!;
      const destCol = columns.find((c) => c.id === destColumnId)!;
      const [moved] = sourceCol.cards.splice(sourceIndex, 1);
      destCol.cards.splice(destIndex, 0, moved);
      return { columns };
    });
  }

  return { board, addCard, deleteCard, renameColumn, moveCard };
}
