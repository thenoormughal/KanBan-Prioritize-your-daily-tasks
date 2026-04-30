import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectNotification, clearNotification } from "../store/tasksSlice";

// This component knows NOTHING about where deletes/moves happen.
// It ONLY subscribes to state.tasks.notification from the global store.
export default function NotificationBanner() {
  const dispatch = useDispatch();
  const message = useSelector(selectNotification);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => dispatch(clearNotification()), 3500);
    return () => clearTimeout(timer);
  }, [message, dispatch]);

  if (!message) return null;

  return (
    <div className="notification-banner">
      <span>{message}</span>
      <button onClick={() => dispatch(clearNotification())}>✕</button>
    </div>
  );
}
