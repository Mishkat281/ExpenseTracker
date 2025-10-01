import { useContext } from "react";
import Chart from "../components/Chart";
import { AppContext } from "../context/AppContext";

const DashBoard = () => {
  const { IncomeData, ExpenseData } = useContext(AppContext);

  const totalIncome = (IncomeData ?? []).reduce(
    (sum, item) => sum + parseFloat(item.amount),
    0
  );

  const totalExpense = (ExpenseData ?? []).reduce(
    (sum, item) => sum + parseFloat(item.amount),
    0
  );

  const totalBalance = totalIncome - totalExpense;

  return (
    <div className="p-4 md:p-10 space-y-6 md:space-y-10 min-h-screen bg-gradient-to-b from-green-600 via-green-500 to-green-400 text-gray-100 rounded-2xl">

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 md:mb-0">
        <h1 className="text-2xl md:text-4xl font-extrabold text-center md:text-left">
          Dashboard
        </h1>
      </header>

      {/* Chart Section */}
      <div className="bg-green-900 bg-opacity-60 shadow-lg p-4 md:p-6 rounded-xl transition transform hover:scale-105 hover:shadow-xl">
        <h2 className="text-lg font-semibold mb-2 md:mb-4 text-center md:text-left">
          Analytics
        </h2>
        <Chart IncomeData={IncomeData} ExpenseData={ExpenseData} />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Total Income */}
        <div className="p-4 md:p-6 bg-emerald-500 text-white shadow-lg rounded-2xl transform hover:scale-105 transition duration-300">
          <h1 className="font-medium text-base md:text-lg">Total Income</h1>
          <p className="text-2xl md:text-3xl font-extrabold mt-2 md:mt-3">
            $ {totalIncome.toFixed(2)}
          </p>
        </div>

        {/* Total Expense */}
        <div className="p-4 md:p-6 bg-lime-500 text-white shadow-lg rounded-2xl transform hover:scale-105 transition duration-300">
          <h1 className="font-medium text-base md:text-lg">Total Expense</h1>
          <p className="text-2xl md:text-3xl font-extrabold mt-2 md:mt-3">
            $ {totalExpense.toFixed(2)}
          </p>
        </div>

        {/* Total Balance */}
        <div className="p-4 md:p-6 bg-teal-500 text-white shadow-lg rounded-2xl transform hover:scale-105 transition duration-300">
          <h1 className="font-medium text-base md:text-lg">Total Balance</h1>
          <p
            className={`text-2xl md:text-3xl font-extrabold mt-2 md:mt-3 ${
              totalBalance < 0 ? "text-red-200" : "text-white"
            }`}
          >
            $ {totalBalance.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashBoard;
