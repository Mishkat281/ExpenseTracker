import { useContext, useState } from "react";
import { GoGraph } from "react-icons/go";
import {
  FaRegCreditCard,
  FaMoneyBillTrendUp,
  FaArrowsDownToLine,
  FaArrowsUpToLine,
} from "react-icons/fa6";
import { GiExpense } from "react-icons/gi";
import { IoLogOut } from "react-icons/io5";
import { AppContext } from "../context/AppContext";
import { NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const SideBar = () => {
  const { token, setToken } = useContext(AppContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    setToken(false);
    navigate("/");
    cookieStore.remove("token");
  };

  return (
    <>
      {/* Hamburger Button (mobile only, stays top-left) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-2 left-4 z-50 bg-green-700 text-white p-2 rounded-lg shadow-lg"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Sidebar wrapper */}
      <div className="p-6 bg-white flex justify-center h-full shadow-lg rounded-2xl">
        {/* Sidebar card */}
        <div
          className={`w-64 bg-gradient-to-b from-green-600 via-green-500 to-green-400 shadow-lg rounded-2xl overflow-hidden flex flex-col text-gray-100 h-full
          fixed top-0 left-0 z-40 transform transition-transform duration-300
          md:static md:translate-x-0
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        >
          <div className="flex flex-col h-full px-4 py-12 gap-3">
            {/* Nav Items */}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-md ${
                  isActive
                    ? "bg-green-700 text-white font-semibold shadow-inner"
                    : "text-gray-100"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              <GoGraph className="text-2xl flex-shrink-0" />
              <span>Dashboard</span>
            </NavLink>

            <NavLink
              to="/view-transaction"
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-md ${
                  isActive
                    ? "bg-green-700 text-white font-semibold shadow-inner"
                    : "text-gray-100"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              <FaRegCreditCard className="text-2xl flex-shrink-0" />
              <span>Transactions</span>
            </NavLink>

            <NavLink
              to="/income-transactions"
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-md ${
                  isActive
                    ? "bg-green-700 text-white font-semibold shadow-inner"
                    : "text-gray-100"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              <FaArrowsDownToLine className="text-2xl flex-shrink-0" />
              <span>Income History</span>
            </NavLink>

            <NavLink
              to="/expense-transactions"
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-md ${
                  isActive
                    ? "bg-green-700 text-white font-semibold shadow-inner"
                    : "text-gray-100"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              <FaArrowsUpToLine className="text-2xl flex-shrink-0" />
              <span>Expense History</span>
            </NavLink>

            <NavLink
              to="/add-income"
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-md ${
                  isActive
                    ? "bg-green-700 text-white font-semibold shadow-inner"
                    : "text-gray-100"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              <FaMoneyBillTrendUp className="text-2xl flex-shrink-0" />
              <span>Income</span>
            </NavLink>

            <NavLink
              to="/add-expense"
              className={({ isActive }) =>
                `flex items-center gap-3 py-3 px-3 rounded-lg transition-all duration-300 cursor-pointer hover:scale-105 hover:shadow-md ${
                  isActive
                    ? "bg-green-700 text-white font-semibold shadow-inner"
                    : "text-gray-100"
                }`
              }
              onClick={() => setIsOpen(false)}
            >
              <GiExpense className="text-2xl flex-shrink-0" />
              <span>Expense</span>
            </NavLink>

            {/* Login / Logout */}
            {token ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 py-3 px-3 mt-4 rounded-lg text-gray-100 hover:bg-green-500 hover:text-white transition transform hover:scale-105 hover:shadow-md"
              >
                <IoLogOut className="text-2xl flex-shrink-0" />
                <span>Logout</span>
              </button>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 py-3 px-3 mt-4 rounded-lg text-gray-100 hover:bg-green-500 hover:text-white transition transform hover:scale-105 hover:shadow-md"
              >
                <IoLogOut className="text-2xl flex-shrink-0" />
                <span>Login</span>
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default SideBar;
