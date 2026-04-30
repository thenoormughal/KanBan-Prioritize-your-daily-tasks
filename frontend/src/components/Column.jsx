import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectTasksByStatus, selectLoading, moveTask, deleteTask } from "../store/tasksSlice";

const STATUS_ORDER = ["todo", "inprogress", "done"];
const LABELS = { todo: "To Do", inprogress: "In Progress", done: "Done" };
const COLORS = { todo: "#6366f1", inprogress: "#f59e0b", done: "#10b981" };
const PRIORITY_COLOR = { low: "#10b981", medium: "#f59e0b", high: "#ef4444" };

function TaskCard({ task, isLoading }) {
  const dispatch = useDispatch();
  const currentIdx = STATUS_ORDER.indexOf(task.status);

  return (
    <div className={`task-card ${isLoading ? "disabled" : ""}`}>
      <div className="task-header">
        <span className="task-title">{task.title}</span>
        <span
          className="priority-badge"
          style={{ background: PRIORITY_COLOR[task.priority] }}
        >
          {task.priority}
        </span>
      </div>
      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}
      <div className="task-actions">
        {currentIdx > 0 && (
          <button
            disabled={isLoading}
            className="btn-move btn-back"
            onClick={() =>
              dispatch(moveTask({ id: task._id, status: STATUS_ORDER[currentIdx - 1] }))
            }
          >
            ← Back
          </button>
        )}
        {currentIdx < STATUS_ORDER.length - 1 && (
          <button
            disabled={isLoading}
            className="btn-move btn-forward"
            onClick={() =>
              dispatch(moveTask({ id: task._id, status: STATUS_ORDER[currentIdx + 1] }))
            }
          >
            Move Forward →
          </button>
        )}
        <button
          disabled={isLoading}
          className="btn-delete"
          onClick={() => dispatch(deleteTask(task._id))}
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default function Column({ status }) {
  const tasks = useSelector(selectTasksByStatus(status));
  const isLoading = useSelector(selectLoading); // Global loading flag — not per-column

  return (
    <div className="column" style={{ borderTopColor: COLORS[status] }}>
      <div className="column-header" style={{ color: COLORS[status] }}>
        <span>{LABELS[status]}</span>
        <span className="col-count">{tasks.length}</span>
      </div>

      {isLoading ? (
        <div className="col-loading">
          <div className="spinner" />
          <span>Loading tasks…</span>
        </div>
      ) : tasks.length === 0 ? (
        <div className="col-empty">No tasks here</div>
      ) : (
        tasks.map((task) => (
          <TaskCard key={task._id} task={task} isLoading={isLoading} />
        ))
      )}
    </div>
  );
}
