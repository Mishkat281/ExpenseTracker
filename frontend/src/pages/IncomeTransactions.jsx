import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { FiTrash2, FiEdit } from "react-icons/fi";

const IncomeTransactions = () => {
  const { IncomeData, setIncomeData, deleteIncome, updateIncome } =
    useContext(AppContext);

  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  const openUpdateModal = (transaction) => {
    setSelectedTransaction(transaction);
    setShowUpdateModal(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteIncome(id);
      setIncomeData((prev) => prev.filter((t) => t._id !== id));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    const updatedData = {
      title: e.target.title.value,
      amount: Number(e.target.amount.value),
      category: e.target.category.value,
      description: e.target.description.value,
      date: e.target.date.value,
      type: selectedTransaction.type,
    };

    try {
      await updateIncome(selectedTransaction._id, updatedData);
      setIncomeData((prev) =>
        prev.map((t) =>
          t._id === selectedTransaction._id ? { ...t, ...updatedData } : t
        )
      );
      setShowUpdateModal(false);
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gradient-to-b from-green-600 via-green-500 to-green-400 text-gray-100">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-2xl md:text-4xl font-extrabold text-center md:text-left">
          Income Transactions
        </h1>
      </header>

      {/* Mobile Card List (hidden on md+) */}
      <div className="space-y-4 md:hidden">
        {IncomeData.length > 0 ? (
          IncomeData.map((transaction) => (
            <div
              key={transaction._id}
              className="bg-green-900 bg-opacity-60 rounded-xl p-4 shadow-md flex flex-col justify-between gap-2"
            >
              <div className="flex justify-between items-start">
                <div>
                  <span className="font-semibold text-lg">{transaction.title}</span>
                  <p className="text-sm opacity-80">
                    {transaction.category} • {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-emerald-200 font-bold text-lg">
                  $ {transaction.amount}
                </span>
              </div>
              <div className="flex justify-end gap-3 mt-2">
                <button
                  onClick={() => openUpdateModal(transaction)}
                  className="text-blue-300 hover:text-blue-500 transition-colors"
                >
                  <FiEdit size={20} />
                </button>
                <button
                  onClick={() => handleDelete(transaction._id)}
                  className="text-red-300 hover:text-red-500 transition-colors"
                >
                  <FiTrash2 size={20} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-200 font-medium p-4">
            No income transactions available
          </div>
        )}
      </div>

      {/* Desktop Table (hidden on mobile) */}
      <div className="hidden md:block bg-green-900 bg-opacity-60 shadow-lg rounded-2xl p-6 overflow-x-auto transition transform hover:scale-[1.01] hover:shadow-xl">
        <h2 className="text-lg font-semibold mb-4">All Income Records</h2>
        <table className="w-full table-auto rounded-2xl overflow-hidden">
          <thead>
            <tr className="bg-green-700 text-gray-100 uppercase text-sm tracking-wide">
              <th className="p-4 text-left font-semibold">Name</th>
              <th className="p-4 text-left font-semibold">Category</th>
              <th className="p-4 text-left font-semibold">Date</th>
              <th className="p-4 text-right font-semibold">Amount</th>
              <th className="p-4 text-center font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {IncomeData.length > 0 ? (
              IncomeData.map((transaction, index) => (
                <tr
                  key={transaction._id}
                  className={`transition-all duration-300 hover:scale-[1.01] hover:shadow-md ${
                    index % 2 === 0
                      ? "bg-green-800 bg-opacity-40"
                      : "bg-green-700 bg-opacity-40"
                  }`}
                >
                  <td className="p-4 font-medium">{transaction.title}</td>
                  <td className="p-4 opacity-90">{transaction.category}</td>
                  <td className="p-4 opacity-80">
                    {new Date(transaction.date).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-right font-bold text-emerald-200">
                    $ {transaction.amount}
                  </td>
                  <td className="p-4 text-center flex justify-center gap-3">
                    <button
                      onClick={() => openUpdateModal(transaction)}
                      className="text-blue-300 hover:text-blue-500 transition-colors"
                    >
                      <FiEdit size={20} />
                    </button>
                    <button
                      onClick={() => handleDelete(transaction._id)}
                      className="text-red-300 hover:text-red-500 transition-colors"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-200 font-medium">
                  No income transactions available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Update Modal */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-green-900 bg-opacity-90 text-gray-100 rounded-2xl p-6 w-full max-w-md shadow-xl">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Update Income</h2>
            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 font-medium">Title</label>
                <input
                  type="text"
                  name="title"
                  defaultValue={selectedTransaction.title}
                  className="w-full px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Amount</label>
                <input
                  type="number"
                  name="amount"
                  defaultValue={selectedTransaction.amount}
                  className="w-full px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Category</label>
                <select
                  name="category"
                  defaultValue={selectedTransaction.category}
                  className="w-full px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
                  required
                >
                  <option value="monthly-salary">Monthly Salary</option>
                  <option value="dividends">Dividends</option>
                  <option value="freelance">Freelance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block mb-1 font-medium">Description</label>
                <input
                  type="text"
                  name="description"
                  defaultValue={selectedTransaction.description}
                  className="w-full px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Date</label>
                <input
                  type="date"
                  name="date"
                  defaultValue={selectedTransaction.date.split("T")[0]}
                  className="w-full px-3 py-2 rounded-lg text-gray-900 focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400"
                  required
                />
              </div>
              <div className="flex justify-end gap-4 mt-4">
                <button
                  onClick={() => setShowUpdateModal(false)}
                  type="button"
                  className="px-4 py-2 bg-gray-500 text-gray-100 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomeTransactions;
