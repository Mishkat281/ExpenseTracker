import incomeModel from "../models/incomeSchema.js";

const addIncome = async (req, res) => {
  const userId = req.user?.id;
  const { title, amount, category, description, date } = req.body;

  const parsedAmount = Number(amount);

  try {
    if (!title || !amount || !category || !description || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be a positive number",
      });
    }

    const newIncome = new incomeModel({
      userId,
      title,
      amount: parsedAmount,
      category,
      description,
      date,
      // type will default to "income" from schema
    });

    await newIncome.save();

    res.status(200).json({ success: true, message: "Income Added", data: newIncome });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const getIncome = async (req, res) => {
  try {
    const userId = req.user?.id;
    const income = await incomeModel.find({ userId });

    res.status(200).json({
      success: true,
      data: income,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const updateIncome = async (req, res) => {
  const { id } = req.params;
  const { title, amount, category, description, date } = req.body;

  try {
    const income = await incomeModel.findById(id);
    if (!income) return res.status(404).json({ success: false, message: "Income not found" });

    income.title = title || income.title;
    income.amount = amount || income.amount;
    income.category = category || income.category;
    income.description = description || income.description;
    income.date = date || income.date;

    await income.save();

    res.status(200).json({ success: true, message: "Income Updated", data: income });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const deleteIncome = async (req, res) => {
  const { id } = req.params;

  try {
    const income = await incomeModel.findByIdAndDelete(id);
    if (!income) return res.status(404).json({ success: false, message: "Income not found" });

    res.status(200).json({ success: true, message: "Income Deleted", data: income });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

export { addIncome, getIncome, updateIncome, deleteIncome };
