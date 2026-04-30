import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTasks, selectLoading } from "../store/tasksSlice";
import Column from "./Column";

export default function BoardPanel() {
  const dispatch = useDispatch();
  const loading = useSelector(selectLoading);

  // Fetch tasks on mount (triggers 2-second global loading state)
  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="board-panel">
      {loading && (
        <div className="board-loading-overlay">
          <div className="spinner large" />
          <p>Fetching tasks from API… (2s delay simulation)</p>
        </div>
      )}
      <div className="columns-grid">
        <Column status="todo" />
        <Column status="inprogress" />
        <Column status="done" />
      </div>
    </div>
  );
}
