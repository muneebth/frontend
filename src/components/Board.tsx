"use client";

import { useState } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { Board as BoardType } from "@/types/kanban";
import BoardColumn from "./BoardColumn";
import AddCardModal from "./AddCardModal";
import StrictModeDroppable from "./StrictModeDroppable";

type Props = {
  board: BoardType;
  onMoveCard: (srcColId: string, srcIdx: number, dstColId: string, dstIdx: number) => void;
  onAddCard: (columnId: string, title: string, details: string, dueDate: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onRenameColumn: (columnId: string, newName: string) => void;
};

export default function Board({
  board,
  onMoveCard,
  onAddCard,
  onDeleteCard,
  onRenameColumn,
}: Props) {
  const [addingToColumnId, setAddingToColumnId] = useState<string | null>(null);

  function handleDragEnd(result: DropResult) {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    )
      return;
    onMoveCard(
      source.droppableId,
      source.index,
      destination.droppableId,
      destination.index
    );
  }

  return (
    <>
      <StrictModeDroppable>
        {() => (
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className="board" data-testid="board">
              {board.columns.map((col) => (
                <BoardColumn
                  key={col.id}
                  column={col}
                  onRename={onRenameColumn}
                  onAddCard={(colId) => setAddingToColumnId(colId)}
                  onDeleteCard={onDeleteCard}
                />
              ))}
            </div>
          </DragDropContext>
        )}
      </StrictModeDroppable>

      {addingToColumnId && (
        <AddCardModal
          onSubmit={(title, details, dueDate) => onAddCard(addingToColumnId, title, details, dueDate)}
          onClose={() => setAddingToColumnId(null)}
        />
      )}
    </>
  );
}
