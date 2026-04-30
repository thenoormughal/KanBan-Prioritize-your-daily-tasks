import React from "react";
import { useSelector } from "react-redux";
import { selectProgressSummary } from "../store/tasksSlice";

export default function Sidebar() {
  // Derived state — computed from store, never duplicated
  const { total, done, inProg, todo, percent } = useSelector(selectProgressSummary);

  return (
    <aside className="sidebar">
      <h3>📊 Progress Summary</h3>

      <div className="progress-bar-wrap">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
        <span className="progress-pct">{percent}% Done</span>
      </div>

      <div className="stat-grid">
        <div className="stat-card todo-card">
          <span className="stat-num">{todo}</span>
          <span className="stat-label">To Do</span>
        </div>
        <div className="stat-card inprog-card">
          <span className="stat-num">{inProg}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat-card done-card">
          <span className="stat-num">{done}</span>
          <span className="stat-label">Done</span>
        </div>
        <div className="stat-card total-card">
          <span className="stat-num">{total}</span>
          <span className="stat-label">Total</span>
        </div>
      </div>

      <div className="state-info">
        <h4>🔑 State Management</h4>
        <ul>
          <li><b>Tool:</b> Redux Toolkit</li>
          <li><b>Stack:</b> MERN</li>
          <li><b>Pattern:</b> Single Source of Truth</li>
          <li><b>Flow:</b> Unidirectional</li>
        </ul>
      </div>
    </aside>
  );
}
