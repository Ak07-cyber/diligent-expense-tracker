const crypto = require('crypto');

let expenses = [];

function addExpense({ title, amount, category, date }) {
  const expense = {
    id: crypto.randomUUID(),
    title,
    amount,
    category,
    date,
  };
  expenses.push(expense);
  return expense;
}

function getAllExpenses(category) {
  if (category) {
    return expenses.filter(
      (e) => e.category.toLowerCase() === category.toLowerCase()
    );
  }
  return expenses;
}

function deleteExpense(id) {
  const index = expenses.findIndex((e) => e.id === id);
  if (index === -1) return null;
  const [removed] = expenses.splice(index, 1);
  return removed;
}

function getTotal(category) {
  const source = category ? getAllExpenses(category) : expenses;
  return source.reduce((sum, e) => sum + e.amount, 0);
}

function getTotalsByCategory() {
  return expenses.reduce((totals, e) => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
    return totals;
  }, {});
}

// Exposed for tests so each test file starts from a clean slate.
function reset() {
  expenses = [];
}

module.exports = {
  addExpense,
  getAllExpenses,
  deleteExpense,
  getTotal,
  getTotalsByCategory,
  reset,
};
