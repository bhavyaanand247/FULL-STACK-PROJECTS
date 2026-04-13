const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  category: String,
  type: String,
});

module.exports = mongoose.model("Expense", expenseSchema);