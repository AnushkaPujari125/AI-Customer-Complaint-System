import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import api from "../../services/api";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import PriorityChart from "./PriorityChart";

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    highPriority: 0,
    critical: 0,
    major: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const response = await api.get("/complaints");

      const data = response.data;

      setComplaints(data);

      setStats({
        total: data.length,
        highPriority: data.filter(
          (item) => item.priority === "High"
        ).length,
        critical: data.filter(
          (item) => item.severity === "Critical"
        ).length,
        major: data.filter(
          (item) => item.severity === "Major"
        ).length,
      });
    } catch (error) {
      console.error("Dashboard Error:", error);
    }
  };

  const pieData = [
    {
      name: "Critical",
      value: stats.critical,
    },
    {
      name: "Major",
      value: stats.major,
    },
    {
      name: "Other",
      value: stats.total - stats.critical - stats.major,
    },
  ];

  const COLORS = ["#ef4444", "#f59e0b", "#3b82f6"];

  return (
    <div className="dashboardContainer">
      <h2 className="dashboardTitle">
        📊 Complaint Dashboard
      </h2>

      <div className="dashboardCards">
        <div className="dashboardCard totalCard">
          <h3>Total Complaints</h3>
          <h1>{stats.total}</h1>
        </div>

        <div className="dashboardCard highCard">
          <h3>High Priority</h3>
          <h1>{stats.highPriority}</h1>
        </div>

        <div className="dashboardCard criticalCard">
          <h3>Critical</h3>
          <h1>{stats.critical}</h1>
        </div>

        <div className="dashboardCard majorCard">
          <h3>Major</h3>
          <h1>{stats.major}</h1>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div className="chartCard">
          <h3>Complaint Severity Distribution</h3>

          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chartCard">
          <h3>Priority Distribution</h3>

          <PriorityChart complaints={complaints} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;