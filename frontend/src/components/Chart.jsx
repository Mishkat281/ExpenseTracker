import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Chart = ({ IncomeData = [], ExpenseData = [] }) => {
  const getMonthYear = (date) => {
    if (!date) return "";
    const newDate = new Date(date);
    const options = { year: "numeric", month: "short" };
    return newDate.toLocaleDateString("en-US", options);
  };

  const labels = [
    ...new Set([
      ...(IncomeData ?? []).map((item) => getMonthYear(item.date)),
      ...(ExpenseData ?? []).map((item) => getMonthYear(item.date)),
    ]),
  ].sort((a, b) => new Date(a).getTime() - new Date(b).getTime());

  const incomeAmounts = labels.map((label) =>
    (IncomeData ?? [])
      .filter((item) => getMonthYear(item.date) === label)
      .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0)
  );

  const expenseAmounts = labels.map((label) =>
    (ExpenseData ?? [])
      .filter((item) => getMonthYear(item.date) === label)
      .reduce((sum, item) => sum + parseFloat(item.amount || 0), 0)
  );

  const data = {
    labels,
    datasets: [
      {
        label: "Income",
        data: incomeAmounts,
        borderColor: "rgb(34,197,94)", // green-500 (matches sidebar)
        backgroundColor: "rgba(34,197,94,0.15)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "rgb(34,197,94)",
        pointRadius: 5,
        pointHoverRadius: 7,
      },
      {
        label: "Expense",
        data: expenseAmounts,
        borderColor: "rgb(16,185,129)", // teal-500
        backgroundColor: "rgba(16,185,129,0.15)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "rgb(16,185,129)",
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          boxWidth: 20,
          padding: 15,
          color: "#1F2937", // gray-800
          font: { size: 14, weight: "500" },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.dataset.label || "";
            const value = context.raw;
            return `${label}: $${value}`;
          },
        },
        backgroundColor: "rgba(31, 41, 55, 0.9)", // dark tooltip
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 10,
        cornerRadius: 6,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Month-Year",
          color: "#374151",
          font: { size: 14, weight: "600" },
        },
        ticks: {
          autoSkip: false,
          maxRotation: 45,
          minRotation: 0,
          color: "#6B7280",
        },
        grid: {
          color: "rgba(209, 213, 219, 0.3)",
        },
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: "Amount ($)",
          color: "#374151",
          font: { size: 14, weight: "600" },
        },
        ticks: {
          callback: function (value) {
            return `$${value}`;
          },
          color: "#6B7280",
        },
        grid: {
          color: "rgba(209, 213, 219, 0.3)",
        },
      },
    },
  };

  return (
    <div className="p-6 bg-green-50 rounded-2xl shadow-lg flex flex-col transition hover:shadow-xl">
      <h1 className="text-xl md:text-2xl font-bold text-green-900 mb-6">
        Income vs Expense Trend
      </h1>
      <div className="rounded-lg h-96">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default Chart;
