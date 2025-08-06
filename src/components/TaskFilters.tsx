import React from "react";
import { Card, Select, DatePicker, Space, Button, Typography } from "antd";
import { ClearOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import type { TaskStatus, TaskPriority, TaskFilters } from "../types";
import { TASK_STATUS_LABELS, TASK_PRIORITY_LABELS } from "../utils";

const { Option } = Select;
const { RangePicker } = DatePicker;
const { Text } = Typography;

interface TaskFiltersProps {
  filters: TaskFilters;
  allTags: string[];
  onFiltersChange: (filters: TaskFilters) => void;
  onClearFilters: () => void;
}

const TaskFiltersComponent: React.FC<TaskFiltersProps> = ({
  filters,
  allTags,
  onFiltersChange,
  onClearFilters,
}) => {
  const handleStatusChange = (status: TaskStatus[]) => {
    onFiltersChange({ ...filters, status });
  };

  const handlePriorityChange = (priority: TaskPriority[]) => {
    onFiltersChange({ ...filters, priority });
  };

  const handleTagsChange = (tags: string[]) => {
    onFiltersChange({ ...filters, tags });
  };

  const handleDateRangeChange = (dates: any, dateStrings: [string, string]) => {
    if (dates && dates.length === 2) {
      const dateRange: [string, string] = [
        dates[0].format("YYYY-MM-DD"),
        dates[1].format("YYYY-MM-DD"),
      ];
      onFiltersChange({ ...filters, dateRange });
    } else {
      const { dateRange: _, ...restFilters } = filters;
      onFiltersChange(restFilters);
    }
  };

  const hasActiveFilters = Object.keys(filters).length > 0;

  return (
    <Card
      size="small"
      title={<Text strong>Bộ lọc</Text>}
      extra={
        hasActiveFilters && (
          <Button
            type="link"
            size="small"
            icon={<ClearOutlined />}
            onClick={onClearFilters}
          >
            Xóa bộ lọc
          </Button>
        )
      }
    >
      <Space direction="vertical" size="small" style={{ width: "100%" }}>
        <div>
          <Text
            style={{
              fontSize: "12px",
              color: "#666",
              display: "block",
              marginBottom: 4,
            }}
          >
            Trạng thái:
          </Text>
          <Select
            mode="multiple"
            placeholder="Chọn trạng thái"
            style={{ width: "100%" }}
            value={filters.status}
            onChange={handleStatusChange}
            allowClear
          >
            {Object.entries(TASK_STATUS_LABELS).map(([value, label]) => (
              <Option key={value} value={value}>
                {label}
              </Option>
            ))}
          </Select>
        </div>

        <div>
          <Text
            style={{
              fontSize: "12px",
              color: "#666",
              display: "block",
              marginBottom: 4,
            }}
          >
            Độ ưu tiên:
          </Text>
          <Select
            mode="multiple"
            placeholder="Chọn độ ưu tiên"
            style={{ width: "100%" }}
            value={filters.priority}
            onChange={handlePriorityChange}
            allowClear
          >
            {Object.entries(TASK_PRIORITY_LABELS).map(([value, label]) => (
              <Option key={value} value={value}>
                {label}
              </Option>
            ))}
          </Select>
        </div>

        <div>
          <Text
            style={{
              fontSize: "12px",
              color: "#666",
              display: "block",
              marginBottom: 4,
            }}
          >
            Tags:
          </Text>
          <Select
            mode="multiple"
            placeholder="Chọn tags"
            style={{ width: "100%" }}
            value={filters.tags}
            onChange={handleTagsChange}
            allowClear
          >
            {allTags.map((tag) => (
              <Option key={tag} value={tag}>
                {tag}
              </Option>
            ))}
          </Select>
        </div>

        <div>
          <Text
            style={{
              fontSize: "12px",
              color: "#666",
              display: "block",
              marginBottom: 4,
            }}
          >
            Ngày tạo:
          </Text>
          <RangePicker
            style={{ width: "100%" }}
            value={
              filters.dateRange
                ? [dayjs(filters.dateRange[0]), dayjs(filters.dateRange[1])]
                : null
            }
            onChange={handleDateRangeChange}
            format="DD/MM/YYYY"
          />
        </div>
      </Space>
    </Card>
  );
};

export default TaskFiltersComponent;
