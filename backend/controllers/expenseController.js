import expenseModel from "../models/expenseSchema.js";

const addExpense = async (req, res) => {
  const userId = req.user?.id;
  const { title, amount, category, description, date } = req.body;

  try {
    if (!title || !amount || !category || !description || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const parsedAmount = Number(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be a positive number",
      });
    }

    const newExpense = new expenseModel({
      userId,
      title,
      amount: parsedAmount,
      category,
      description,
      date,
      // type will default to "expense" from schema
    });

    await newExpense.save();

    res.status(201).json({ success: true, message: "Expense Added", data: newExpense });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const getExpense = async (req, res) => {
  try {
    const userId = req.user?.id;
    const expenses = await expenseModel.find({ userId }).sort({ date: -1 });
    res.status(200).json({ success: true, data: expenses });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const updateExpense = async (req, res) => {
  const { id } = req.params;
  const { title, amount, category, description, date } = req.body;

  try {
    const expense = await expenseModel.findById(id);
    if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });

    expense.title = title || expense.title;
    expense.amount = amount || expense.amount;
    expense.category = category || expense.category;
    expense.description = description || expense.description;
    expense.date = date || expense.date;

    await expense.save();

    res.status(200).json({ success: true, message: "Expense Updated", data: expense });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const deleteExpense = async (req, res) => {
  const { id } = req.params;
  try {
    const expense = await expenseModel.findByIdAndDelete(id);
    if (!expense) return res.status(404).json({ success: false, message: "Expense not found" });

    res.status(200).json({ success: true, message: "Expense Deleted", data: expense });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export { addExpense, getExpense, updateExpense, deleteExpense };
