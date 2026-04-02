"use client";

import { Draggable } from "@hello-pangea/dnd";
import { Card } from "@/types/kanban";

type Props = {
  card: Card;
  index: number;
  columnId: string;
  onDelete: (columnId: string, cardId: string) => void;
};

function formatDueDate(iso: string): { label: string; status: "overdue" | "today" | "upcoming" } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(iso + "T00:00:00");
  const diffDays = Math.round((due.getTime() - today.getTime()) / 86_400_000);

  const label = due.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

  if (diffDays < 0) return { label, status: "overdue" };
  if (diffDays === 0) return { label: "Today", status: "today" };
  return { label, status: "upcoming" };
}

export default function KanbanCard({ card, index, columnId, onDelete }: Props) {
  const due = card.dueDate ? formatDueDate(card.dueDate) : null;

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
          {due && (
            <p className={`card-due card-due--${due.status}`} title="Completion date">
              <span className="card-due-icon">&#128197;</span>
              {due.label}
            </p>
          )}
          <button
            className="card-delete"
            onClick={() => onDelete(columnId, card.id)}
            aria-label="Delete card"
            title="Delete card"
            data-testid="delete-card-btn"
          >
            &#x2715;
          </button>
        </div>
      )}
    </Draggable>
  );
}
