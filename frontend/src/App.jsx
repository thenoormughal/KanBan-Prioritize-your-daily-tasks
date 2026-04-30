import React, { useState } from "react";
import { Provider } from "react-redux";
import store from "./store";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import BoardPanel from "./components/BoardPanel";
import NotificationBanner from "./components/NotificationBanner";
import AddTaskModal from "./components/AddTaskModal";
import "./App.css";

function AppContent() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app">
      {/* NotificationBanner: knows nothing about delete/move buttons — pure store subscriber */}
      <NotificationBanner />

      {/* Header/TaskBadge: sibling to AddTaskModal — both read from same store */}
      <Header onAddTask={() => setShowModal(true)} />

      <div className="main-layout">
        {/* Sidebar/ProgressSummary: derived state, auto-updates on every task change */}
        <Sidebar />

        {/* BoardPanel: contains 3 Column components, triggers global loading on fetch */}
        <BoardPanel />
      </div>

      {showModal && <AddTaskModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
