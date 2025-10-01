// import { Pie } from "react-chartjs-2";
// import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from "chart.js";
// import { useContext, useEffect, useState } from "react";
// import { AppContext } from "../context/AppContext";

// ChartJS.register(ArcElement, Tooltip, Legend, Title);

// const History = () => {
//   const { IncomeData, ExpenseData } = useContext(AppContext);

//   const parsePrice = (price) => {
//     return typeof price === "number"
//       ? price
//       : parseFloat(price.replace(/[^0-9.-]+/g, ""));
//   };

//   const [minIncome, setMinIncome] = useState(0);
//   const [maxIncome, setMaxIncome] = useState(0);
//   const [minExpense, setMinExpense] = useState(0);
//   const [maxExpense, setMaxExpense] = useState(0);

//   useEffect(() => {
//     const incomePrices = (IncomeData ?? []).map((item) => parsePrice(item.amount));
//     const expensePrices = (ExpenseData ?? []).map((item) => parsePrice(item.amount));

//     setMinIncome(incomePrices.length ? Math.min(...incomePrices) : 0);
//     setMaxIncome(incomePrices.length ? Math.max(...incomePrices) : 0);
//     setMinExpense(expensePrices.length ? Math.min(...expensePrices) : 0);
//     setMaxExpense(expensePrices.length ? Math.max(...expensePrices) : 0);
//   }, [IncomeData, ExpenseData]);

//   const historyData = [
//     ...(IncomeData ?? []).map((item) => ({ ...item, type: "income" })),
//     ...(ExpenseData ?? []).map((item) => ({ ...item, type: "expense" })),
//   ];

//   historyData.sort((a, b) => new Date(b.date) - new Date(a.date));

//   const chartData = {
//     labels: [
//       "Total Income",
//       "Total Expense",
//       "Min Income",
//       "Max Income",
//       "Min Expense",
//       "Max Expense",
//     ],
//     datasets: [
//       {
//         data: [
//           (IncomeData ?? []).reduce((sum, item) => sum + parsePrice(item.amount), 0),
//           (ExpenseData ?? []).reduce((sum, item) => sum + parsePrice(item.amount), 0),
//           minIncome,
//           maxIncome,
//           minExpense,
//           maxExpense,
//         ],
//         backgroundColor: [
//           "hsla(300, 43%, 59%, 1.00)", // green
//           "#f87171", // red
//           "#60a5fa", // blue
//           "#facc15", // yellow
//           "#a78bfa", // purple
//           "#fb923c", // orange
//         ],
//         borderColor: [
//           "hsla(295, 57%, 39%, 1.00)",
//           "#ef4444",
//           "#3b82f6",
//           "#eab308",
//           "#7c3aed",
//           "#f97316",
//         ],
//         borderWidth: 2,
//         hoverOffset: 10,
//       },
//     ],
//   };

//   const chartOptions = {
//     responsive: true,
//     plugins: {
//       title: {
//         display: true,
//         text: "Income and Expense Breakdown",
//         font: { size: 18, weight: "bold" },
//         color: "#f1f5f9",
//       },
//       legend: {
//         position: "bottom",
//         labels: {
//           usePointStyle: true,
//           padding: 15,
//           color: "#f1f5f9",
//           font: { size: 14, weight: "500" },
//         },
//       },
//       tooltip: {
//         backgroundColor: "rgba(0,0,0,0.8)",
//         titleColor: "#f1f5f9",
//         bodyColor: "#f1f5f9",
//         padding: 10,
//         cornerRadius: 6,
//       },
//     },
//   };

//   return (
//     <div className="w-full hidden lg:block mx-auto p-6 bg-green-600 rounded-xl">
//       <h1 className="text-4xl font-bold text-center mb-6 text-white">
//         Recent History
//       </h1>

//       {/* History List */}
//       <div className="space-y-3 h-72 overflow-y-auto rounded-xl p-3 bg-green-700 shadow-inner">
//         {historyData.map((item, index) => (
//           <div
//             key={index}
//             className="flex justify-between items-center p-4 bg-green-500 rounded-xl shadow transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
//           >
//             <div>
//               <h3 className="text-lg font-semibold text-white">{item.title}</h3>
//               <p className="text-sm text-gray-200">{new Date(item.date).toDateString()}</p>
//             </div>
//             <div
//               className={`text-base font-bold ${
//                 item.type === "income" ? "text-white" : "text-white"
//               }`}
//             >
//               ${item.amount}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Pie Chart */}
//       <div className="mt-8 bg-green-500 p-6 rounded-xl shadow-lg">
//         <h2 className="text-2xl font-semibold mb-4 text-white">
//           Spend Overview
//         </h2>
//         <Pie data={chartData} options={chartOptions} />
//       </div>
//     </div>
//   );
// };

// export default History;
