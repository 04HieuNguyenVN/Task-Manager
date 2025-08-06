import React from "react";
import { Card, Typography, Space, Badge } from "antd";
import { useDrop } from "react-dnd";
import { useDispatch } from "react-redux";
import type { Task, DragItem } from "../types";
import { TaskStatus } from "../types";
import { moveTask } from "../store/taskSlice";
import { TASK_STATUS_LABELS, TASK_STATUS_COLORS, DRAG_TYPES } from "../utils";
import TaskCard from "./TaskCard";

const { Title } = Typography;

interface TaskColumnProps {
  status: TaskStatus;
  tasks: Task[];
  onEditTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
}

const TaskColumn: React.FC<TaskColumnProps> = ({
  status,
  tasks,
  onEditTask,
  onDeleteTask,
}) => {
  const dispatch = useDispatch();

  const [{ isOver }, drop] = useDrop(() => ({
    accept: DRAG_TYPES.TASK,
    drop: (item: DragItem) => {
      if (item.status !== status) {
        dispatch(moveTask({ id: item.id, newStatus: status }));
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div ref={drop as any}>
      <Card
        title={
          <Space>
            <Title
              level={5}
              style={{ margin: 0, color: TASK_STATUS_COLORS[status] }}
            >
              {TASK_STATUS_LABELS[status]}
            </Title>
            <Badge
              count={tasks.length}
              style={{ backgroundColor: TASK_STATUS_COLORS[status] }}
            />
          </Space>
        }
        style={{
          height: "100%",
          backgroundColor: isOver ? "#f0f0f0" : undefined,
          border: isOver
            ? `2px dashed ${TASK_STATUS_COLORS[status]}`
            : undefined,
        }}
        bodyStyle={{
          padding: "16px 16px 8px 16px",
          height: "calc(100vh - 200px)",
          overflowY: "auto",
        }}
      >
        <Space direction="vertical" size="small" style={{ width: "100%" }}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))}
          {tasks.length === 0 && (
            <div
              style={{
                textAlign: "center",
                color: "#999",
                padding: "40px 0",
                fontStyle: "italic",
              }}
            >
              Không có công việc nào
            </div>
          )}
        </Space>
      </Card>
    </div>
  );
};

export default TaskColumn;
