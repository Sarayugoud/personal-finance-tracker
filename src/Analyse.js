import React from "react";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend
);

const Analyse = ({ transactions, currency }) => {
  const now = new Date();
  const months = [...Array(6)].map((_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    return d.toLocaleString("default", { month: "short", year: "numeric" });
  }).reverse();

  const monthlyExpenses = months.map(month => {
    const [mon, year] = month.split(" ");
    const numMon = new Date(`${month} 1`).getMonth();
    const numYear = new Date(`${month} 1`).getFullYear();
    return transactions
      .filter(t => t.type === 'expense')
      .filter(t => {
        const td = new Date(t.date);
        return td.getMonth() === numMon && td.getFullYear() === numYear;
      })
      .reduce((acc, t) => acc + t.amount, 0);
  });

  const barData = {
    labels: months,
    datasets: [
      {
        label: `Expenses (${currency})`,
        data: monthlyExpenses,
        backgroundColor: "rgba(244, 67, 54, 0.7)",
        borderColor: "rgba(244, 67, 54, 1)",
        borderWidth: 1,
        borderRadius: 5,
      },
    ],
  };

  const lineData = {
    labels: months,
    datasets: [
      {
        label: `Expenses (${currency})`,
        data: monthlyExpenses,
        borderColor: "#f44336",
        backgroundColor: "rgba(244, 67, 54, 0.4)",
        fill: true,
        tension: 0.3,
        pointRadius: 5,
      },
    ],
  };

  const containerStyle = {
    marginTop: "2rem",
    color: "white",
    textAlign: "center",
  };

  const chartWrapperStyle = {
    maxWidth: "750px",
    margin: "1.5rem auto",
    backgroundColor: "#222",
    padding: "1rem",
    borderRadius: "15px"
  };

  return (
    <div style={containerStyle}>
      <h2>Analyse Your Spending</h2>
      <div style={chartWrapperStyle}>
        <Bar data={barData} options={{ responsive: true, plugins: { legend: { labels: { color: 'white' } } } }} />
      </div>
      <div style={chartWrapperStyle}>
        <h3>Monthly Expense Trend</h3>
        <Line data={lineData} options={{ responsive: true, plugins: { legend: { labels: { color: 'white' } } } }} />
      </div>
    </div>
  );
};

export default Analyse;
