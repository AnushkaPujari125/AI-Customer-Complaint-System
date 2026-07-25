import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const PriorityChart = ({ complaints }) => {
  const data = [
    {
      name: "High",
      value: complaints.filter(
        (item) => item.priority === "High"
      ).length,
    },
    {
      name: "Medium",
      value: complaints.filter(
        (item) => item.priority === "Medium"
      ).length,
    },
    {
      name: "Low",
      value: complaints.filter(
        (item) => item.priority === "Low"
      ).length,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="name" />

        <YAxis />

        <Tooltip />

        <Bar
          dataKey="value"
          fill="#4f46e5"
          radius={[6, 6, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PriorityChart;