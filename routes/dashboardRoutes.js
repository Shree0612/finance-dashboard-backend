const express = require("express");
const router = express.Router();

// FAKE DATA (since no DB for now)
let records = [
  { amount: 5000, type: "income", category: "salary" },
  { amount: 200, type: "expense", category: "food" },
  { amount: 1000, type: "expense", category: "shopping" }
];

// TOTAL INCOME
router.get("/income", (req, res) => {
  const total = records
    .filter(r => r.type === "income")
    .reduce((sum, r) => sum + r.amount, 0);

  res.json({ totalIncome: total });
});

// TOTAL EXPENSE
router.get("/expense", (req, res) => {
  const total = records
    .filter(r => r.type === "expense")
    .reduce((sum, r) => sum + r.amount, 0);

  res.json({ totalExpense: total });
});

// BALANCE
router.get("/balance", (req, res) => {
  const income = records
    .filter(r => r.type === "income")
    .reduce((sum, r) => sum + r.amount, 0);

  const expense = records
    .filter(r => r.type === "expense")
    .reduce((sum, r) => sum + r.amount, 0);

  res.json({ balance: income - expense });
});
// CATEGORY WISE TOTAL
router.get("/category", (req, res) => {
  const result = {};

  records.forEach(r => {
    if (!result[r.category]) {
      result[r.category] = 0;
    }
    result[r.category] += r.amount;
  });

  res.json(result);
});

module.exports = router;