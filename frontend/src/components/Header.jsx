import React from "react";
import { useSelector } from "react-redux";
import { selectAllTasks } from "../store/tasksSlice";

// TaskBadge is a SIBLING to AddTaskModal — they share no parent-child props
// Both read from the SAME Redux store (centralized state proof)
function TaskBadge() {
  const tasks = useSelector(selectAllTasks);
  return (
    <span className="badge">
      {tasks.length}
    </span>
  );
}

export default function Header({ onAddTask }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="logo">📋</span>
        <h1>KanbanFlow</h1>
        <span className="subtitle">Lab 14 — Distributed State Management</span>
      </div>
      <div className="header-right">
        <div className="badge-wrap">
          <span className="badge-label">Total Tasks</span>
          <TaskBadge />   {/* Updates instantly when any task is added/deleted */}
        </div>
        <button className="btn-primary" onClick={onAddTask}>
          + Add Task
        </button>
      </div>
    </header>
  );
}
