import React, { useEffect } from "react";
import { Modal, Form, Input, Select, DatePicker, Space, Tag } from "antd";
import dayjs from "dayjs";
import type { Task } from "../types";
import { TaskStatus, TaskPriority } from "../types";
import { TASK_STATUS_LABELS, TASK_PRIORITY_LABELS } from "../utils";

const { TextArea } = Input;
const { Option } = Select;

interface TaskModalProps {
  visible: boolean;
  task?: Task;
  onCancel: () => void;
  onSave: (taskData: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  existingTags: string[];
}

const TaskModal: React.FC<TaskModalProps> = ({
  visible,
  task,
  onCancel,
  onSave,
  existingTags,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      if (task) {
        // Editing existing task
        form.setFieldsValue({
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
          tags: task.tags,
          deadline: task.deadline ? dayjs(task.deadline) : undefined,
        });
      } else {
        // Creating new task
        form.resetFields();
        form.setFieldsValue({
          status: TaskStatus.TODO,
          priority: TaskPriority.MEDIUM,
          tags: [],
        });
      }
    }
  }, [visible, task, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const taskData = {
        title: values.title,
        description: values.description,
        status: values.status,
        priority: values.priority,
        tags: values.tags || [],
        deadline: values.deadline
          ? values.deadline.format("YYYY-MM-DD")
          : undefined,
      };
      onSave(taskData);
      form.resetFields();
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={task ? "Chỉnh sửa công việc" : "Thêm công việc mới"}
      open={visible}
      onOk={handleOk}
      onCancel={handleCancel}
      okText={task ? "Cập nhật" : "Thêm"}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" preserve={false}>
        <Form.Item
          label="Tiêu đề"
          name="title"
          rules={[
            { required: true, message: "Vui lòng nhập tiêu đề công việc!" },
          ]}
        >
          <Input placeholder="Nhập tiêu đề công việc" />
        </Form.Item>

        <Form.Item label="Mô tả" name="description">
          <TextArea rows={3} placeholder="Nhập mô tả chi tiết (tùy chọn)" />
        </Form.Item>

        <Space size="large" style={{ width: "100%" }}>
          <Form.Item
            label="Trạng thái"
            name="status"
            rules={[{ required: true, message: "Vui lòng chọn trạng thái!" }]}
            style={{ flex: 1 }}
          >
            <Select placeholder="Chọn trạng thái">
              {Object.values(TaskStatus).map((status) => (
                <Option key={status} value={status}>
                  {TASK_STATUS_LABELS[status]}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Độ ưu tiên"
            name="priority"
            rules={[{ required: true, message: "Vui lòng chọn độ ưu tiên!" }]}
            style={{ flex: 1 }}
          >
            <Select placeholder="Chọn độ ưu tiên">
              {Object.values(TaskPriority).map((priority) => (
                <Option key={priority} value={priority}>
                  {TASK_PRIORITY_LABELS[priority]}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </Space>

        <Form.Item label="Tags" name="tags">
          <Select
            mode="tags"
            placeholder="Thêm tags (có thể tạo mới)"
            style={{ width: "100%" }}
            tokenSeparators={[","]}
          >
            {existingTags.map((tag) => (
              <Option key={tag} value={tag}>
                <Tag>{tag}</Tag>
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="Hạn chót" name="deadline">
          <DatePicker
            placeholder="Chọn ngày hạn chót"
            style={{ width: "100%" }}
            format="DD/MM/YYYY"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default TaskModal;
