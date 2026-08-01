const express = require('express');
const store = require('./store');

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function createApp() {
  const app = express();
  app.use(express.json());

  // Add an expense
  app.post('/api/expenses', (req, res) => {
    const { title, amount, category, date } = req.body;

    if (!isNonEmptyString(title)) {
      return res
        .status(400)
        .json({ error: 'title is required and must be a non-empty string' });
    }
    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
      return res
        .status(400)
        .json({ error: 'amount is required and must be a positive number' });
    }
    if (!isNonEmptyString(category)) {
      return res
        .status(400)
        .json({ error: 'category is required and must be a non-empty string' });
    }
    if (typeof date !== 'string' || Number.isNaN(Date.parse(date))) {
      return res
        .status(400)
        .json({ error: 'date is required and must be a valid date string' });
    }

    const expense = store.addExpense({
      title: title.trim(),
      amount,
      category: category.trim(),
      date,
    });
    res.status(201).json(expense);
  });

  // View all expenses, optionally filtered by category via ?category=
  app.get('/api/expenses', (req, res) => {
    const { category } = req.query;
    res.json(store.getAllExpenses(category));
  });

  // Totals: overall + by category, or a single category via ?category=
  app.get('/api/expenses/total', (req, res) => {
    const { category } = req.query;
    if (category) {
      return res.json({ category, total: store.getTotal(category) });
    }
    res.json({ total: store.getTotal(), byCategory: store.getTotalsByCategory() });
  });

  // Delete an expense
  app.delete('/api/expenses/:id', (req, res) => {
    const removed = store.deleteExpense(req.params.id);
    if (!removed) {
      return res.status(404).json({ error: 'expense not found' });
    }
    res.status(200).json(removed);
  });

  app.use((req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  return app;
}

module.exports = createApp;
