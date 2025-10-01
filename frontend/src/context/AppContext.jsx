import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import cookie from "js-cookie";
import axios from "axios";
import { toast } from "react-toastify";
import { jwtDecode } from 'jwt-decode';


export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [ExpenseData, setExpenseData] = useState([]);
  const [IncomeData, setIncomeData] = useState([]);
  const [token, setToken] = useState(cookie.get("token") || null);

  const backendUrl = "http://localhost:4000";

  // Fetch Income
  const fetchIncome = async () => {
    try {
      if (!token) return;

      const { data } = await axios.get(`${backendUrl}/api/user/get-income`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success && Array.isArray(data.data)) {
        setIncomeData(data.data);
      }
    } catch (error) {
      console.log("Fetch Income Error:", error);
    }
  };

  // Fetch Expense
  const fetchExpense = async () => {
    try {
      if (!token) return;

      const { data } = await axios.get(`${backendUrl}/api/user/get-expense`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) setExpenseData(data.data);
    } catch (error) {
      console.log("Fetch Expense Error:", error);
    }
  };

// Add Income
const addIncome = async (title, amount, category, description, date) => {
  try {
    if (!title || !amount || !category || !description || !date) {
      toast.error("Please fill in all fields");
      return;
    }

    const payload = { title, amount: Number(amount), category, description, date };

    const { data } = await axios.post(`${backendUrl}/api/user/add-income`, payload, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (data.success) {
      toast.success(data.message);
      fetchIncome(); // refresh income list
      navigate("/");
    }
  } catch (error) {
    console.log("Add Income Error:", error.response?.data || error);
    toast.error(error.response?.data?.message || "Failed to add income");
  }
};

// Delete Income
  const deleteIncome = async (id) => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/user/delete-income/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        toast.success("Income deleted successfully");
        fetchIncome();
      }
    } catch (error) {
      console.log("Delete Income Error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to delete income");
    }
  };

  // Update Income
  const updateIncome = async (id, updatedData) => {
    try {
      const { title, amount, type, category, description, date } = updatedData;
      if (!title || !amount || !type || !category || !description || !date) {
        toast.error("All fields are required to update income");
        return;
      }

      const payload = { title, amount: Number(amount), type, category, description, date };

      const { data } = await axios.put(`${backendUrl}/api/user/update-income/${id}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        toast.success("Income updated successfully");
        fetchIncome();
      }
    } catch (error) {
      console.log("Update Income Error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to update income");
    }
  };

 // Add Expense
const addExpense = async (formData) => {
  try {
    const { title, amount, category, description, date } = formData;

    if (!title?.trim() || !amount || !category?.trim() || !description?.trim() || !date) {
      toast.error("Please fill in all fields");
      return;
    }

    const payload = { 
      title: title.trim(), 
      amount: Number(amount), 
      category: category.trim(), 
      description: description.trim(), 
      date, 
      type: "expense" // always send expense type
    };

    const { data } = await axios.post(`${backendUrl}/api/user/add-expense`, payload, {
      headers: { Authorization: `Bearer ${token}` }, // ensure token is sent
    });

    if (data.success) {
      toast.success(data.message);
      fetchExpense();
      navigate("/");
    }
  } catch (error) {
    console.log("Add Expense Error:", error.response?.data || error);
    toast.error(error.response?.data?.message || "Failed to add expense");
  }
};

// Delete Expense
  const deleteExpense = async (id) => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/user/delete-expense/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        toast.success("Expense deleted successfully");
        fetchExpense();
      }
    } catch (error) {
      console.log("Delete Expense Error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to delete expense");
    }
  };

  // Update Expense
  const updateExpense = async (id, updatedData) => {
    try {
      const { title, amount, type, category, description, date } = updatedData;
      if (!title || !amount || !type || !category || !description || !date) {
        toast.error("All fields are required to update expense");
        return;
      }

      const payload = { title, amount: Number(amount), type, category, description, date };

      const { data } = await axios.put(`${backendUrl}/api/user/update-expense/${id}`, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        toast.success("Expense updated successfully");
        fetchExpense();
      }
    } catch (error) {
      console.log("Update Expense Error:", error.response?.data || error);
      toast.error(error.response?.data?.message || "Failed to update expense");
    }
  };

  // Register
  const handleRegister = async (name, email, password) => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/register`, { name, email, password });
      if (data.success) {
        cookie.set("token", data.token, { expires: 7 });
        setToken(data.token);
        fetchIncome();
        fetchExpense();
        toast.success(data.message || "Register Successful");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Login
  const handleLogin = async (email, password) => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/user/login`, { email, password });
      if (data.success) {
        cookie.set("token", data.token, { expires: 7 });
        setToken(data.token);
        fetchIncome();
        fetchExpense();
        toast.success(data.message || "Login Successful");
        navigate("/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      fetchIncome();
      fetchExpense();
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }
  }, [token]);

  const values = {
    backendUrl,
    handleRegister,
    handleLogin,
    fetchExpense,
    fetchIncome,
    addExpense,
    deleteExpense,
    updateExpense,
    addIncome,
    deleteIncome,
    updateIncome,
    IncomeData,
    ExpenseData,
    token,
    setToken,
    setIncomeData,
    setExpenseData,
  };

  return <AppContext.Provider value={values}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
