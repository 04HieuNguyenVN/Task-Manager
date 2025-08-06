import { TaskPriority, TaskStatus } from "../types";

export const TASK_STATUS_COLORS = {
  [TaskStatus.TODO]: "#f50",
  [TaskStatus.DOING]: "#2db7f5",
  [TaskStatus.DONE]: "#87d068",
};

export const TASK_PRIORITY_COLORS = {
  [TaskPriority.LOW]: "#52c41a",
  [TaskPriority.MEDIUM]: "#faad14",
  [TaskPriority.HIGH]: "#fa8c16",
  [TaskPriority.CRITICAL]: "#f5222d",
};

export const TASK_STATUS_LABELS = {
  [TaskStatus.TODO]: "Cần làm",
  [TaskStatus.DOING]: "Đang làm",
  [TaskStatus.DONE]: "Hoàn thành",
};

export const TASK_PRIORITY_LABELS = {
  [TaskPriority.LOW]: "Thấp",
  [TaskPriority.MEDIUM]: "Trung bình",
  [TaskPriority.HIGH]: "Cao",
  [TaskPriority.CRITICAL]: "Khẩn cấp",
};

export const DRAG_TYPES = {
  TASK: "task",
};
