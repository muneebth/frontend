"use client";

import { useState, useRef, useEffect } from "react";
import { Droppable } from "@hello-pangea/dnd";
import { Column } from "@/types/kanban";
import KanbanCard from "./KanbanCard";

type Props = {
  column: Column;
  onRename: (columnId: string, newName: string) => void;
  onAddCard: (columnId: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
};

export default function BoardColumn({ column, onRename, onAddCard, onDeleteCard }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(column.name);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  function commitRename() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== column.name) onRename(column.id, trimmed);
    else setDraft(column.name);
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") commitRename();
    if (e.key === "Escape") {
      setDraft(column.name);
      setEditing(false);
    }
  }

  return (
    <div className="column" data-testid="board-column">
      <div className="column-header">
        <div className="column-title-wrap">
          {editing ? (
            <input
              ref={inputRef}
              className="column-title-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onBlur={commitRename}
              onKeyDown={handleKeyDown}
              data-testid="column-title-input"
            />
          ) : (
            <span
              className="column-title"
              onClick={() => setEditing(true)}
              title="Click to rename"
              data-testid="column-title"
            >
              {column.name}
            </span>
          )}
        </div>
        <span className="column-count">{column.cards.length}</span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`cards-list${snapshot.isDraggingOver ? " column-dragging-over" : ""}`}
            data-testid="cards-list"
          >
            {column.cards.map((card, index) => (
              <KanbanCard
                key={card.id}
                card={card}
                index={index}
                columnId={column.id}
                onDelete={onDeleteCard}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>

      <button
        className="add-card-btn"
        onClick={() => onAddCard(column.id)}
        data-testid="add-card-btn"
      >
        + Add Card
      </button>
    </div>
  );
}
