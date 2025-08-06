import React, { useState } from "react";
import { Card, Row, Col, Statistic, Progress, Radio, Typography } from "antd";
import {
  CheckCircleOutlined,
  SyncOutlined,
  ExclamationCircleOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { Column, Pie } from "@ant-design/charts";
import type { TaskStats } from "../types";
import { TASK_PRIORITY_COLORS, TASK_PRIORITY_LABELS } from "../utils";

const { Title } = Typography;

interface StatisticsProps {
  stats: TaskStats;
}

const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
  const [chartType, setChartType] = useState<"priority" | "status">("priority");

  const priorityData = Object.entries(stats.tasksByPriority).map(
    ([priority, count]) => ({
      type: TASK_PRIORITY_LABELS[priority as keyof typeof TASK_PRIORITY_LABELS],
      value: count,
      color:
        TASK_PRIORITY_COLORS[priority as keyof typeof TASK_PRIORITY_COLORS],
    })
  );

  const statusData = [
    { type: "Cần làm", value: stats.todoTasks, color: "#f50" },
    { type: "Đang làm", value: stats.doingTasks, color: "#2db7f5" },
    { type: "Hoàn thành", value: stats.doneTasks, color: "#87d068" },
  ];

  const columnConfig = {
    data: chartType === "priority" ? priorityData : statusData,
    xField: "type",
    yField: "value",
    columnStyle: (datum: Record<string, any>) => ({
      fill: datum.color,
    }),
    height: 200,
    animation: {
      appear: {
        animation: "wave-in",
      },
    },
  };

  const pieData =
    chartType === "priority"
      ? priorityData.filter((item) => item.value > 0)
      : statusData.filter((item) => item.value > 0);

  const pieConfig = {
    data: pieData,
    angleField: "value",
    colorField: "type",
    radius: 0.8,
    height: 200,
    color: pieData.map((item) => item.color),
    label: {
      type: "outer",
      content: "{name}: {percentage}",
    },
    interactions: [
      {
        type: "element-active",
      },
    ],
  };

  return (
    <div>
      <Title level={3}>Thống kê tổng quan</Title>

      {/* Overview Statistics */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="Tổng công việc"
              value={stats.totalTasks}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Cần làm"
              value={stats.todoTasks}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: "#f50" }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Đang làm"
              value={stats.doingTasks}
              prefix={<SyncOutlined spin />}
              valueStyle={{ color: "#2db7f5" }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="Hoàn thành"
              value={stats.doneTasks}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: "#87d068" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Progress and Overdue */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={12}>
          <Card title="Tỷ lệ hoàn thành">
            <Progress
              type="circle"
              percent={Math.round(stats.completionRate)}
              format={(percent) => `${percent}%`}
              strokeColor={{
                "0%": "#108ee9",
                "100%": "#87d068",
              }}
            />
          </Card>
        </Col>
        <Col span={12}>
          <Card>
            <Statistic
              title="Công việc quá hạn"
              value={stats.overdueTasks}
              valueStyle={{
                color: stats.overdueTasks > 0 ? "#ff4d4f" : "#52c41a",
              }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      {/* Charts */}
      <Row gutter={16}>
        <Col span={12}>
          <Card
            title="Biểu đồ cột"
            extra={
              <Radio.Group
                value={chartType}
                onChange={(e) => setChartType(e.target.value)}
                size="small"
              >
                <Radio.Button value="priority">Độ ưu tiên</Radio.Button>
                <Radio.Button value="status">Trạng thái</Radio.Button>
              </Radio.Group>
            }
          >
            <Column {...columnConfig} />
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Biểu đồ tròn">
            {pieData.length > 0 ? (
              <Pie {...pieConfig} />
            ) : (
              <div
                style={{
                  height: 200,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#999",
                }}
              >
                Không có dữ liệu để hiển thị
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Statistics;
