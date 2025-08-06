import React from "react";
import { Layout } from "antd";
import { useSelector } from "react-redux";
import { selectTaskStats } from "../store/taskSlice";
import { Statistics } from "../components";

const { Content } = Layout;

const Dashboard: React.FC = () => {
  const stats = useSelector(selectTaskStats);

  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      <Content style={{ padding: "24px" }}>
        <Statistics stats={stats} />
      </Content>
    </Layout>
  );
};

export default Dashboard;
