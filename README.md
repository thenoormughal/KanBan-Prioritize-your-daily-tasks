# KanbanFlow — Lab 14: Distributed State Management

**Stack:** MERN (MongoDB · Express · React · Node.js)  
**State Management:** Redux Toolkit (Single Source of Truth)  
**Course:** SL3003 Web Engineering — Lab 14 / Week 14  
**Submitted by:** Noor Fatima (22F-3634)

---

## What This App Does

A **Kanban-style task management board** with three columns (**To Do**, **In Progress**, **Done**) demonstrating distributed state management across sibling React components.

### Distributed Components
| Component | Role |
|---|---|
| `Header / TaskBadge` | Shows total task count — updates instantly on any add/delete |
| `AddTaskModal` | Sibling to Header badge — dispatches to Redux store, not props |
| `NotificationBanner` | Knows nothing about where actions happen — pure store subscriber |
| `Sidebar / ProgressSummary` | Derived state — computed from store, auto-updates on every change |
| `BoardPanel` | Triggers global 2-second async loading state across all panels |
| `Column × 3` | Reads `selectTasksByStatus` + global `loading` flag from store |

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB installed and running locally (`mongod`)

### Backend Setup
```bash
cd backend
cp .env.example .env
npm install
npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
# App opens on http://localhost:3000
```

---

## .env.example
```
MONGO_URI=mongodb://127.0.0.1:27017/kanban_lab14
PORT=5000
```

---

## Verification Tasks

### 1. Sibling Synchronization Test
- Click **+ Add Task** → fill in title → click **Add Task**
- **Expected:** Header badge count increments immediately **without page reload**
- **Proof:** `Header/TaskBadge` and `AddTaskModal` are siblings with no parent-child props. Both read from the same Redux store.

### 2. Cross-Column State Propagation Test
- Click **Move Forward →** on any task in "To Do"
- **Expected:**
  1. Task disappears from To Do column
  2. Task appears in In Progress column
  3. Sidebar progress percentages update in real time
  4. Notification banner displays the move message

### 3. Async Loading State Test
- Refresh the page (triggers `fetchTasks` on mount)
- **Expected:** For 2 seconds, a global loading overlay appears on BoardPanel, and all three columns show a spinner — using **only** the global `loading` flag in the store, not per-column state.

---

## Written Reflection

**State management problem faced:** Multiple sibling components (Header badge, Sidebar summary, Notification banner) needed to react to the same task data, but they had no parent-child relationship — classic prop drilling impossibility.

**How Redux Toolkit solved it:** A single `tasksSlice` acts as the sole source of truth. Every component subscribes via `useSelector` to only the slice it needs. Actions dispatch to the store, and all subscribers re-render automatically.

**Trade-offs observed:** Redux adds boilerplate (actions, reducers, selectors) that feels heavy for small apps. However, for this multi-component scenario, the predictability and DevTools visibility are worth it. A lighter alternative like Zustand would work too, but Redux Toolkit's `createAsyncThunk` made the global loading state elegant.

---

## Project Structure

```
kanban-lab/
├── backend/
│   ├── server.js          # Express API + MongoDB (2s delay on GET /tasks)
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/index.html
    └── src/
        ├── store/
        │   ├── index.js       # configureStore
        │   └── tasksSlice.js  # Single source of truth + all async thunks
        ├── components/
        │   ├── Header.jsx         # Contains TaskBadge (sibling to modal)
        │   ├── NotificationBanner.jsx  # Pure store subscriber
        │   ├── Sidebar.jsx        # Derived state (progress summary)
        │   ├── BoardPanel.jsx     # Triggers global fetch on mount
        │   ├── Column.jsx         # Uses global loading flag, not per-column
        │   └── AddTaskModal.jsx   # Dispatches to store — no prop drilling
        ├── App.jsx
        ├── App.css
        └── index.js
```
