import React, { useState } from "react";
import { Layout, Button, Row, Col, Space, Typography, Modal } from "antd";
import { PlusOutlined, ExclamationCircleOutlined } from "@ant-design/icons";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useSelector, useDispatch } from "react-redux";
import {
  selectTasksByStatus,
  selectAllTags,
  selectFilters,
  addTask,
  updateTask,
  deleteTask,
  setFilters,
  clearFilters,
} from "../store/taskSlice";
import { TaskColumn, TaskModal, TaskFilters } from "../components";
import type { Task, TaskFilters as TaskFiltersType } from "../types";
import { TaskStatus } from "../types";

const { Content, Sider } = Layout;
const { Title } = Typography;
const { confirm } = Modal;

const TaskBoard: React.FC = () => {
  const dispatch = useDispatch();
  const tasksByStatus = useSelector(selectTasksByStatus);
  const allTags = useSelector(selectAllTags);
  const filters = useSelector(selectFilters);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  const handleAddTask = () => {
    setEditingTask(undefined);
    setIsModalVisible(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalVisible(true);
  };

  const handleDeleteTask = (id: string) => {
    confirm({
      title: "Xác nhận xóa",
      icon: <ExclamationCircleOutlined />,
      content: "Bạn có chắc chắn muốn xóa công việc này không?",
      okText: "Xóa",
      okType: "danger",
      cancelText: "Hủy",
      onOk() {
        dispatch(deleteTask(id));
      },
    });
  };

  const handleSaveTask = (
    taskData: Omit<Task, "id" | "createdAt" | "updatedAt">
  ) => {
    if (editingTask) {
      dispatch(updateTask({ id: editingTask.id, updates: taskData }));
    } else {
      dispatch(addTask(taskData));
    }
    setIsModalVisible(false);
    setEditingTask(undefined);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setEditingTask(undefined);
  };

  const handleFiltersChange = (newFilters: Record<string, any>) => {
    dispatch(setFilters(newFilters));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
        <Sider width={300} theme="light" style={{ padding: "16px" }}>
          <Space direction="vertical" style={{ width: "100%" }}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddTask}
              size="large"
              block
            >
              Thêm công việc mới
            </Button>

            <TaskFilters
              filters={filters}
              allTags={allTags}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
            />
          </Space>
        </Sider>

        <Layout>
          <Content style={{ padding: "16px" }}>
            <Title
              level={2}
              style={{ marginBottom: "24px", textAlign: "center" }}
            >
              Task Manager - Quản lý công việc
            </Title>

            <Row gutter={16} style={{ height: "calc(100vh - 120px)" }}>
              <Col span={8}>
                <TaskColumn
                  status={TaskStatus.TODO}
                  tasks={tasksByStatus.todo}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                />
              </Col>
              <Col span={8}>
                <TaskColumn
                  status={TaskStatus.DOING}
                  tasks={tasksByStatus.doing}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                />
              </Col>
              <Col span={8}>
                <TaskColumn
                  status={TaskStatus.DONE}
                  tasks={tasksByStatus.done}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                />
              </Col>
            </Row>
          </Content>
        </Layout>

        <TaskModal
          visible={isModalVisible}
          task={editingTask}
          onCancel={handleModalCancel}
          onSave={handleSaveTask}
          existingTags={allTags}
        />
      </Layout>
    </DndProvider>
  );
};

export default TaskBoard;
