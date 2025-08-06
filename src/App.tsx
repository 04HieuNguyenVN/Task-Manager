import React, { useState } from "react";
import { Layout, Menu } from "antd";
import { DashboardOutlined, ProjectOutlined } from "@ant-design/icons";
import { Provider } from "react-redux";
import { ConfigProvider } from "antd";
import locale from "antd/locale/vi_VN";
import { store } from "./store";
import { TaskBoard, Dashboard } from "./pages";
import "dayjs/locale/vi";
import dayjs from "dayjs";

// Set dayjs locale to Vietnamese
dayjs.locale("vi");

const { Header, Content } = Layout;

type MenuKey = "taskboard" | "dashboard";

const App: React.FC = () => {
  const [selectedMenu, setSelectedMenu] = useState<MenuKey>("taskboard");

  const handleMenuClick = (e: { key: string }) => {
    setSelectedMenu(e.key as MenuKey);
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case "dashboard":
        return <Dashboard />;
      case "taskboard":
      default:
        return <TaskBoard />;
    }
  };

  return (
    <ConfigProvider locale={locale}>
      <Provider store={store}>
        <Layout style={{ minHeight: "100vh" }}>
          <Header
            style={{ display: "flex", alignItems: "center", padding: "0 24px" }}
          >
            <div
              style={{
                color: "white",
                fontSize: "20px",
                fontWeight: "bold",
                marginRight: "32px",
              }}
            >
              Task Manager
            </div>
            <Menu
              theme="dark"
              mode="horizontal"
              selectedKeys={[selectedMenu]}
              onClick={handleMenuClick}
              style={{ flex: 1, minWidth: 0 }}
            >
              <Menu.Item key="taskboard" icon={<ProjectOutlined />}>
                Quản lý công việc
              </Menu.Item>
              <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
                Thống kê
              </Menu.Item>
            </Menu>
          </Header>
          <Content style={{ padding: 0 }}>{renderContent()}</Content>
        </Layout>
      </Provider>
    </ConfigProvider>
  );
};

export default App;
