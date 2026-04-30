import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "/api/tasks";

// ─── Async Thunks ────────────────────────────────────────────────────────────

export const fetchTasks = createAsyncThunk("tasks/fetchAll", async () => {
  const res = await axios.get(API);
  return res.data;
});

export const addTask = createAsyncThunk("tasks/add", async (taskData) => {
  const res = await axios.post(API, taskData);
  return res.data;
});

export const moveTask = createAsyncThunk(
  "tasks/move",
  async ({ id, status }) => {
    const res = await axios.patch(`${API}/${id}`, { status });
    return res.data;
  }
);

export const deleteTask = createAsyncThunk("tasks/delete", async (id) => {
  await axios.delete(`${API}/${id}`);
  return id;
});

// ─── Slice ────────────────────────────────────────────────────────────────────

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],           // Single source of truth
    loading: false,      // Global loading flag (used by ALL panels)
    error: null,
    notification: null,  // Global notification banner message
  },
  reducers: {
    clearNotification(state) {
      state.notification = null;
    },
  },
  extraReducers: (builder) => {
    // FETCH TASKS
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;   // All panels see this immediately
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    // ADD TASK
    builder
      .addCase(addTask.pending, (state) => { state.loading = true; })
      .addCase(addTask.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);          // Header badge auto-updates
        state.notification = `✅ Task "${action.payload.title}" added to To Do`;
      })
      .addCase(addTask.rejected, (state) => { state.loading = false; });

    // MOVE TASK
    builder.addCase(moveTask.fulfilled, (state, action) => {
      const updated = action.payload;
      const idx = state.items.findIndex((t) => t._id === updated._id);
      if (idx !== -1) {
        const oldStatus = state.items[idx].status;
        state.items[idx] = updated;
        const statusLabels = { todo: "To Do", inprogress: "In Progress", done: "Done" };
        state.notification = `🔄 "${updated.title}" moved from ${statusLabels[oldStatus]} → ${statusLabels[updated.status]}`;
      }
    });

    // DELETE TASK
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      const removed = state.items.find((t) => t._id === action.payload);
      state.items = state.items.filter((t) => t._id !== action.payload);
      if (removed) {
        state.notification = `🗑️ Task "${removed.title}" was deleted`;
      }
    });
  },
});

export const { clearNotification } = tasksSlice.actions;

// ─── Selectors ────────────────────────────────────────────────────────────────

export const selectAllTasks = (state) => state.tasks.items;
export const selectLoading  = (state) => state.tasks.loading;
export const selectNotification = (state) => state.tasks.notification;

// Derived state (computed, never duplicated)
export const selectTasksByStatus = (status) => (state) =>
  state.tasks.items.filter((t) => t.status === status);

export const selectProgressSummary = (state) => {
  const total = state.tasks.items.length;
  const done  = state.tasks.items.filter((t) => t.status === "done").length;
  const inProg = state.tasks.items.filter((t) => t.status === "inprogress").length;
  return { total, done, inProg, todo: total - done - inProg, percent: total ? Math.round((done / total) * 100) : 0 };
};

export default tasksSlice.reducer;
