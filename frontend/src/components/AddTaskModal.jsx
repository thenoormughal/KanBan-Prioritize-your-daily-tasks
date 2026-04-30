import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/tasksSlice";

export default function AddTaskModal({ onClose }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ title: "", description: "", priority: "medium" });
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      setError("Title is required.");
      return;
    }
    // Dispatching addTask will update the Redux store.
    // The Header badge (a SIBLING component) will re-render automatically.
    await dispatch(addTask(form));
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add New Task</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <label>Title *</label>
          <input
            className="input"
            placeholder="e.g. Implement login API"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          {error && <p className="error-msg">{error}</p>}

          <label>Description</label>
          <textarea
            className="input textarea"
            placeholder="Optional details…"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <label>Priority</label>
          <select
            className="input"
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit}>Add Task</button>
        </div>
      </div>
    </div>
  );
}
