"use client";

import { Draggable } from "@hello-pangea/dnd";
import { Card } from "@/types/kanban";

type Props = {
  card: Card;
  index: number;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
};

export default function KanbanCard({ card, index, columnId, onDelete }: Props) {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`kanban-card${snapshot.isDragging ? " drag-placeholder" : ""}`}
          data-testid="kanban-card"
        >
          <p className="card-title">{card.title}</p>
          {card.details && <p className="card-details">{card.details}</p>}
          <button
            className="card-delete"
            onClick={() => onDelete(columnId, card.id)}
            aria-label="Delete card"
            title="Delete card"
            data-testid="delete-card-btn"
          >
            ✕
          </button>
        </div>
      )}
    </Draggable>
  );
}
