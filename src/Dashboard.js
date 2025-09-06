import React from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = ({ transactions, currency }) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;

  const data = {
    labels: ["Income", "Expenses"],
    datasets: [
      {
        data: [income || 1, expense || 1],
        backgroundColor: ["#4caf50", "#f44336"],
        hoverBackgroundColor: ["#388e3c", "#d32f2f"],
      },
    ],
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h3 style={titleStyle}>Income</h3>
        <p style={{ ...valueStyle, color: "#4caf50" }}>
          {currency}{income.toFixed(2)}
        </p>
      </div>
      <div style={boxStyle}>
        <h3 style={titleStyle}>Expenses</h3>
        <p style={{ ...valueStyle, color: "#f44336" }}>
          {currency}{expense.toFixed(2)}
        </p>
      </div>
      <div style={boxStyle}>
        <h3 style={titleStyle}>Balance</h3>
        <p style={valueStyle}>{currency}{balance.toFixed(2)}</p>
      </div>
      <div style={chartBoxStyle}>
        <h3 style={{ ...titleStyle, marginBottom: "0.5rem" }}>
          Income vs Expenses
        </h3>
        <Pie data={data} />
      </div>
    </div>
  );
};

const containerStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "1rem",
  margin: "2rem 0",
  padding: "1rem",
  backgroundColor: "#222",
  borderRadius: "16px",
};

const boxStyle = {
  backgroundColor: "#333",
  padding: "1.5rem",
  borderRadius: "14px",
  textAlign: "center",
  userSelect: "none",
};

const chartBoxStyle = {
  ...boxStyle,
  gridColumn: "span 1",
  maxWidth: "400px",
  justifySelf: "center",
};

const titleStyle = {
  margin: "0",
  marginBottom: "0.4rem",
  fontWeight: "700",
  fontSize: "1.3rem",
  color: "#ddd",
};

const valueStyle = {
  fontWeight: "600",
  fontSize: "1.8rem",
  margin: "0",
  color: "#eee",
};

export default Dashboard;
