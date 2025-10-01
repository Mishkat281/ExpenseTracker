import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const ViewTransactions = () => {
  const { IncomeData = [], ExpenseData = [] } = useContext(AppContext);
  const allTransactions = [...(IncomeData || []), ...(ExpenseData || [])];

  return (
    <div className="p-6 min-h-screen bg-gradient-to-b from-green-600 via-green-500 to-green-400 text-gray-100 space-y-10">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-2xl md:text-4xl font-extrabold text-center md:text-left">
          Transactions
        </h1>
      </header>

      {/* Mobile Cards (hidden on md+) */}
      <div className="space-y-4 md:hidden">
        {allTransactions.length > 0 ? (
          allTransactions.map((transaction, index) => {
            const isIncome = transaction.type?.toLowerCase() === "income";
            return (
              <div
                key={index}
                className="bg-green-900 bg-opacity-60 rounded-xl p-4 shadow-md flex flex-col justify-between gap-2"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-semibold text-lg">{transaction.title}</span>
                    <p className="text-sm opacity-80">
                      {transaction.category} •{" "}
                      {transaction.date
                        ? new Date(transaction.date).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>
                  <span
                    className={`font-bold text-lg ${
                      isIncome ? "text-emerald-200" : "text-red-200"
                    }`}
                  >
                    $ {transaction.amount}
                  </span>
                </div>
                <div className="text-sm mt-1 font-semibold">
                  <span className={isIncome ? "text-emerald-300" : "text-red-300"}>
                    {isIncome ? "Income" : "Expense"}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-center text-gray-200 font-medium p-4">
            No transactions available
          </div>
        )}
      </div>

      {/* Desktop Table (hidden on mobile) */}
      <div className="hidden md:block bg-green-900 bg-opacity-60 shadow-lg rounded-2xl p-6 overflow-x-auto transition transform hover:scale-[1.01] hover:shadow-xl">
        <h2 className="text-lg font-semibold mb-4">All Transactions</h2>
        <table className="w-full table-auto rounded-2xl overflow-hidden">
          <thead>
            <tr className="bg-green-700 text-gray-100 uppercase text-sm md:text-base tracking-wide">
              <th className="p-4 text-left font-semibold">Name</th>
              <th className="p-4 text-left font-semibold">Category</th>
              <th className="p-4 text-left font-semibold">Date</th>
              <th className="p-4 text-left font-semibold">Type</th>
              <th className="p-4 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody>
            {allTransactions.map((transaction, index) => {
              const isIncome = transaction.type?.toLowerCase() === "income";
              return (
                <tr
                  key={index}
                  className={`transition-all duration-300 hover:scale-[1.01] hover:shadow-md ${
                    index % 2 === 0
                      ? "bg-green-800 bg-opacity-40"
                      : "bg-green-700 bg-opacity-40"
                  }`}
                >
                  <td className="p-4 font-medium">{transaction.title}</td>
                  <td className="p-4 opacity-90">{transaction.category}</td>
                  <td className="p-4 opacity-80">
                    {transaction.date
                      ? new Date(transaction.date).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className={`p-4 font-semibold ${isIncome ? "text-emerald-300" : "text-red-300"}`}>
                    {isIncome ? "Income" : "Expense"}
                  </td>
                  <td className={`p-4 text-right font-bold ${isIncome ? "text-emerald-200" : "text-red-200"}`}>
                    $ {transaction.amount}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewTransactions;
