import { useContext, useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AppContext } from './context/AppContext'
import SideBar from './components/SideBar'
import DashBoard from './pages/DashBoard'
// import History from './components/History'
import ViewTransactions from './pages/ViewTransactions'
import Income from './pages/Income'
import Expenses from './pages/Expenses'
import IncomeTransactions from './pages/IncomeTransactions'
import ExpenseTransactions from './pages/ExpenseTransactions'
import Login from './pages/Login'
import Register from './pages/Register'

const App = () => {
  const location = useLocation()
  const { token, fetchIncome, fetchExpense } = useContext(AppContext)

  const hiddenMainLayout = [
    "/view-transaction",
    "/add-income",
    "/add-expense",
    "/income-transactions",
    "/expense-transactions",
    "/login",
    "/register"
  ].includes(location.pathname)

  useEffect(() => {
    if (token) {
      fetchIncome()
      fetchExpense()
    }
  }, [token, location])

  return (
    <div className="flex h-screen w-screen bg-gray-100">
      <ToastContainer />
      <SideBar />

      {!hiddenMainLayout ? (
        <div className="flex w-full p-4 overflow-hidden">
          {/* Dashboard section now uses full width */}
          <div className="flex-1 bg-white rounded-2xl shadow-md p-4 overflow-auto">
            <Routes>
              <Route path="/" element={<DashBoard />} />
            </Routes>
          </div>

          {/* --- History section (commented for now, can enable later) --- */}
          {/*
          <div className="hidden lg:block basis-1/3 bg-white rounded-2xl shadow-md p-4 overflow-auto">
            <Routes>
              <Route path="/" element={<History />} />
            </Routes>
          </div>
          */}
        </div>
      ) : (
        <div className="flex-1 max-h-screen w-full p-4 overflow-auto">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <Routes>
              <Route path="/view-transaction" element={<ViewTransactions />} />
              <Route path="/add-income" element={<Income />} />
              <Route path="/add-expense" element={<Expenses />} />
              <Route path="/income-transactions" element={<IncomeTransactions />} />
              <Route path="/expense-transactions" element={<ExpenseTransactions />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Routes>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
