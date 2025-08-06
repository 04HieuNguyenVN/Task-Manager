import { createSlice, createSelector, PayloadAction } from "@reduxjs/toolkit";
import { Task, TaskStatus, TaskPriority, TaskFilters } from "../types";
import { v4 as uuidv4 } from "uuid";
import dayjs from "dayjs";
import isBetween from "dayjs/plugin/isBetween";

dayjs.extend(isBetween);

interface TaskState {
  tasks: Task[];
  filters: TaskFilters;
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [
    // Sample data
    {
      id: "1",
      title: "Thiết kế giao diện Task Manager",
      description: "Tạo wireframe và mockup cho ứng dụng quản lý công việc",
      status: TaskStatus.DOING,
      priority: TaskPriority.HIGH,
      tags: ["design", "ui/ux"],
      deadline: dayjs().add(3, "days").format("YYYY-MM-DD"),
      createdAt: dayjs().subtract(2, "days").format("YYYY-MM-DD HH:mm:ss"),
      updatedAt: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    },
    {
      id: "2",
      title: "Implement Redux Store",
      description: "Setup Redux Toolkit với các slices cần thiết",
      status: TaskStatus.DONE,
      priority: TaskPriority.MEDIUM,
      tags: ["redux", "state-management"],
      deadline: dayjs().subtract(1, "day").format("YYYY-MM-DD"),
      createdAt: dayjs().subtract(3, "days").format("YYYY-MM-DD HH:mm:ss"),
      updatedAt: dayjs().subtract(1, "day").format("YYYY-MM-DD HH:mm:ss"),
    },
    {
      id: "3",
      title: "Code review và testing",
      description: "Kiểm tra code quality và viết unit tests",
      status: TaskStatus.TODO,
      priority: TaskPriority.LOW,
      tags: ["testing", "quality-assurance"],
      deadline: dayjs().add(7, "days").format("YYYY-MM-DD"),
      createdAt: dayjs().subtract(1, "day").format("YYYY-MM-DD HH:mm:ss"),
      updatedAt: dayjs().subtract(1, "day").format("YYYY-MM-DD HH:mm:ss"),
    },
  ],
  filters: {},
  loading: false,
  error: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (
      state,
      action: PayloadAction<Omit<Task, "id" | "createdAt" | "updatedAt">>
    ) => {
      const newTask: Task = {
        ...action.payload,
        id: uuidv4(),
        createdAt: dayjs().format("YYYY-MM-DD HH:mm:ss"),
        updatedAt: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      };
      state.tasks.push(newTask);
    },

    updateTask: (
      state,
      action: PayloadAction<{ id: string; updates: Partial<Task> }>
    ) => {
      const { id, updates } = action.payload;
      const taskIndex = state.tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = {
          ...state.tasks[taskIndex],
          ...updates,
          updatedAt: dayjs().format("YYYY-MM-DD HH:mm:ss"),
        };
      }
    },

    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },

    moveTask: (
      state,
      action: PayloadAction<{ id: string; newStatus: TaskStatus }>
    ) => {
      const { id, newStatus } = action.payload;
      const taskIndex = state.tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex].status = newStatus;
        state.tasks[taskIndex].updatedAt = dayjs().format(
          "YYYY-MM-DD HH:mm:ss"
        );
      }
    },

    setFilters: (state, action: PayloadAction<TaskFilters>) => {
      state.filters = action.payload;
    },

    clearFilters: (state) => {
      state.filters = {};
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

// Selectors
export const selectTasks = (state: { tasks: TaskState }) => state.tasks.tasks;
export const selectFilters = (state: { tasks: TaskState }) =>
  state.tasks.filters;
export const selectLoading = (state: { tasks: TaskState }) =>
  state.tasks.loading;
export const selectError = (state: { tasks: TaskState }) => state.tasks.error;

// Filtered tasks selector
export const selectFilteredTasks = createSelector(
  [selectTasks, selectFilters],
  (tasks, filters) => {
    return tasks.filter((task) => {
      // Filter by status
      if (
        filters.status &&
        filters.status.length > 0 &&
        !filters.status.includes(task.status)
      ) {
        return false;
      }

      // Filter by priority
      if (
        filters.priority &&
        filters.priority.length > 0 &&
        !filters.priority.includes(task.priority)
      ) {
        return false;
      }

      // Filter by tags
      if (filters.tags && filters.tags.length > 0) {
        const hasMatchingTag = filters.tags.some((tag) =>
          task.tags.includes(tag)
        );
        if (!hasMatchingTag) return false;
      }

      // Filter by date range
      if (filters.dateRange && filters.dateRange.length === 2) {
        const taskDate = dayjs(task.createdAt);
        const [startDate, endDate] = filters.dateRange;
        if (!taskDate.isBetween(startDate, endDate, "day", "[]")) {
          return false;
        }
      }

      return true;
    });
  }
);

// Tasks by status selector
export const selectTasksByStatus = createSelector(
  [selectFilteredTasks],
  (tasks) => {
    return {
      [TaskStatus.TODO]: tasks.filter(
        (task) => task.status === TaskStatus.TODO
      ),
      [TaskStatus.DOING]: tasks.filter(
        (task) => task.status === TaskStatus.DOING
      ),
      [TaskStatus.DONE]: tasks.filter(
        (task) => task.status === TaskStatus.DONE
      ),
    };
  }
);

// Statistics selector
export const selectTaskStats = createSelector([selectTasks], (tasks) => {
  const totalTasks = tasks.length;
  const todoTasks = tasks.filter(
    (task) => task.status === TaskStatus.TODO
  ).length;
  const doingTasks = tasks.filter(
    (task) => task.status === TaskStatus.DOING
  ).length;
  const doneTasks = tasks.filter(
    (task) => task.status === TaskStatus.DONE
  ).length;

  const overdueTasks = tasks.filter(
    (task) =>
      task.deadline &&
      dayjs(task.deadline).isBefore(dayjs(), "day") &&
      task.status !== TaskStatus.DONE
  ).length;

  const tasksByPriority = {
    low: tasks.filter((task) => task.priority === TaskPriority.LOW).length,
    medium: tasks.filter((task) => task.priority === TaskPriority.MEDIUM)
      .length,
    high: tasks.filter((task) => task.priority === TaskPriority.HIGH).length,
    critical: tasks.filter((task) => task.priority === TaskPriority.CRITICAL)
      .length,
  };

  const completionRate = totalTasks > 0 ? (doneTasks / totalTasks) * 100 : 0;

  return {
    totalTasks,
    todoTasks,
    doingTasks,
    doneTasks,
    overdueTasks,
    tasksByPriority,
    completionRate,
  };
});

// All tags selector
export const selectAllTags = createSelector([selectTasks], (tasks) => {
  const allTags = tasks.flatMap((task) => task.tags);
  return Array.from(new Set(allTags));
});

export const {
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  setFilters,
  clearFilters,
  setLoading,
  setError,
} = taskSlice.actions;

export default taskSlice.reducer;
