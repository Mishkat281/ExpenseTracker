import express from "express";
import { login, register } from "../controllers/userController.js";

// ⚠️ make sure the folder is singular: middleware/
import authMiddleware from "../middleware/authMiddleware.js";

import {
  addIncome,
  deleteIncome,
  getIncome,
  updateIncome,
} from "../controllers/incomeController.js";

import {
  addExpense,
  deleteExpense,
  updateExpense,
  getExpense,
} from "../controllers/expenseController.js";

const userRouter = express.Router();

// Auth
userRouter.post("/register", register);
userRouter.post("/login", login);

// Income
userRouter.post("/add-income", authMiddleware, addIncome);
userRouter.put("/update-income/:id", authMiddleware, updateIncome);
userRouter.delete("/delete-income/:id", authMiddleware, deleteIncome);
userRouter.get("/get-income", authMiddleware, getIncome);

// Expense
userRouter.post("/add-expense", authMiddleware, addExpense);
userRouter.put("/update-expense/:id", authMiddleware, updateExpense);
userRouter.delete("/delete-expense/:id", authMiddleware, deleteExpense);
userRouter.get("/get-expense", authMiddleware, getExpense);

export default userRouter;
