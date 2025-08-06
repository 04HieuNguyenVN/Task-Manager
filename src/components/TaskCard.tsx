import React from "react";
import { Card, Tag, Typography, Space, Button, Tooltip } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import { useDrag } from "react-dnd";
import dayjs from "dayjs";
import type { Task } from "../types";
import {
  TASK_PRIORITY_COLORS,
  TASK_PRIORITY_LABELS,
  DRAG_TYPES,
} from "../utils";

const { Text, Paragraph } = Typography;

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: DRAG_TYPES.TASK,
    item: { id: task.id, type: DRAG_TYPES.TASK, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const isOverdue =
    task.deadline &&
    dayjs(task.deadline).isBefore(dayjs(), "day") &&
    task.status !== "done";

  return (
    <div ref={drag as any} style={{ opacity: isDragging ? 0.5 : 1 }}>
      <Card
        size="small"
        hoverable
        style={{
          marginBottom: 8,
          cursor: "move",
          border: isOverdue ? "1px solid #ff4d4f" : undefined,
        }}
        actions={[
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => onEdit(task)}
            size="small"
          />,
          <Button
            type="text"
            icon={<DeleteOutlined />}
            onClick={() => onDelete(task.id)}
            size="small"
            danger
          />,
        ]}
      >
        <Space direction="vertical" size="small" style={{ width: "100%" }}>
          <Text strong style={{ fontSize: "14px" }}>
            {task.title}
          </Text>

          {task.description && (
            <Paragraph
              ellipsis={{ rows: 2 }}
              style={{ margin: 0, fontSize: "12px", color: "#666" }}
            >
              {task.description}
            </Paragraph>
          )}

          <Space size="small" wrap>
            <Tag
              color={TASK_PRIORITY_COLORS[task.priority]}
              style={{ fontSize: "11px" }}
            >
              {TASK_PRIORITY_LABELS[task.priority]}
            </Tag>

            {task.tags.map((tag) => (
              <Tag key={tag} style={{ fontSize: "11px" }}>
                {tag}
              </Tag>
            ))}
          </Space>

          {task.deadline && (
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <CalendarOutlined
                style={{
                  fontSize: "12px",
                  color: isOverdue ? "#ff4d4f" : "#666",
                }}
              />
              <Text
                style={{
                  fontSize: "12px",
                  color: isOverdue ? "#ff4d4f" : "#666",
                }}
              >
                {dayjs(task.deadline).format("DD/MM/YYYY")}
                {isOverdue && (
                  <Tooltip title="Đã quá hạn">
                    <Text style={{ color: "#ff4d4f", marginLeft: 4 }}>
                      (Quá hạn)
                    </Text>
                  </Tooltip>
                )}
              </Text>
            </div>
          )}
        </Space>
      </Card>
    </div>
  );
};

export default TaskCard;
