import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as chartjs,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

chartjs.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Title, Tooltip, Legend);

const Chart = ({ arr = [], currency, days }) => {
  const labels = [];
  const prices = [];

  for (let i = 0; i < arr.length; i += 1) {
    labels.push(days === "24h" ? new Date(arr[i][0]).toLocaleTimeString() : new Date(arr[i][0]).toLocaleDateString());
    prices.push(arr[i][1]);
  }

  const data = {
    labels,
    datasets: [
      {
        label: `Price in ${currency}`,
        data: prices,
        borderColor: "#8ee7c7",
        backgroundColor: "rgba(142, 231, 199, 0.14)",
        borderWidth: 3,
        fill: true,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.35,
      },
    ],
  };

  return (
    <Line
      options={{
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: "#0b1816",
            borderColor: "rgba(255,255,255,.2)",
            borderWidth: 1,
            titleColor: "#fff",
            bodyColor: "#8ee7c7",
          },
        },
        scales: {
          x: {
            ticks: { color: "rgba(255,255,255,.55)", maxTicksLimit: 8 },
            grid: { color: "rgba(255,255,255,.06)" },
          },
          y: {
            ticks: { color: "rgba(255,255,255,.55)", maxTicksLimit: 6 },
            grid: { color: "rgba(255,255,255,.08)" },
          },
        },
      }}
      data={data}
    />
  );
};

export default Chart;
