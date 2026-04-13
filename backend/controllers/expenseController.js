const Expense = require("../models/expense");

// ADD
exports.addExpense = async (req, res) => {
  try {
    console.log("BODY:", req.body);

    const expense = await Expense.create(req.body);
    res.json(expense);

  } catch (err) {
    console.log("ADD ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// GET
exports.getExpenses = async (req, res) => {
  try {
    console.log("👉 GET API HIT");

    const data = await Expense.find();

    console.log("👉 DATA:", data);

    res.json(data);

  } catch (err) {
    console.log("❌ GET ERROR FULL:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    console.log("API HIT 🔥");

    const data = await Expense.find();

    console.log("DATA:", data);

    res.json(data);
  } catch (err) {
    console.log("ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// DELETE
exports.deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });

  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};


