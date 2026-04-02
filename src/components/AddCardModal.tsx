"use client";

import { useState } from "react";

type Props = {
  onSubmit: (title: string, details: string, dueDate: string) => void;
  onClose: () => void;
};

export default function AddCardModal({ onSubmit, onClose }: Props) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [dueDate, setDueDate] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit(title.trim(), details.trim(), dueDate);
    onClose();
  }

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">Add Card</h2>
        <form onSubmit={handleSubmit}>
          <div className="modal-field">
            <label htmlFor="card-title">Title</label>
            <input
              id="card-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Card title"
              autoFocus
              required
            />
          </div>
          <div className="modal-field">
            <label htmlFor="card-details">Details</label>
            <textarea
              id="card-details"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Optional details..."
            />
          </div>
          <div className="modal-field">
            <label htmlFor="card-due-date">Completion Date</label>
            <input
              id="card-due-date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-submit" disabled={!title.trim()}>
              Add Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
