import React from "react";
import { Bar, Doughnut } from "react-chartjs-2";
import { Chart, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

export function FunBarGraph() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        label: "Tasks Completed",
        data: [7, 5, 8, 6, 9],
        backgroundColor: ["#f0abfc", "#a5b4fc", "#fde68a", "#f9a8d4", "#c7d2fe"],
        borderRadius: 12,
      },
    ],
  };
  const options = {
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: "#f3f4f6" }, beginAtZero: true },
    },
  };
  return <Bar data={data} options={options} height={120} />;
}

export function FunDonutGraph() {
  const data = {
    labels: ["Done", "In Progress", "Blocked"],
    datasets: [
      {
        data: [60, 30, 10],
        backgroundColor: ["#a7f3d0", "#fcd34d", "#fca5a5"],
        borderWidth: 2,
      },
    ],
  };
  const options = {
    plugins: {
      legend: { display: true, position: "bottom" },
      tooltip: { enabled: true },
    },
    cutout: "68%",
  };
  return <Doughnut data={data} options={options} width={120} />;
}