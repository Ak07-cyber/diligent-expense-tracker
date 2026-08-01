# Smart Expense Tracker API

A small REST API for tracking personal expenses, built with Node.js and Express.
Data is kept in memory (no database, no persistence between server restarts).

## What it does

- Add an expense (`title`, `amount`, `category`, `date`)
- View all expenses
- Filter expenses by category
- Calculate total expenses (overall and per category)
- Delete an expense

## Install

Requires Node.js 18+ (developed and tested on Node 24).

```bash
npm install
```

## Run the server

```bash
npm start
```

The server listens on port `3000` by default (override with `PORT=xxxx npm start`).

## Run the tests

```bash
npm test
```

This runs the Jest + Supertest suite in `tests/`.

## API

All routes are prefixed with `/api`.

### Add an expense

```
POST /api/expenses
Content-Type: application/json

{
  "title": "Lunch",
  "amount": 12.5,
  "category": "Food",
  "date": "2026-07-01"
}
```

Returns `201` with the created expense (including a generated `id`), or `400`
if `title`/`category` are empty, `amount` isn't a positive number, or `date`
isn't a parseable date string.

### View all expenses

```
GET /api/expenses
GET /api/expenses?category=Food
```

Returns `200` with an array of expenses. The optional `category` query
parameter filters case-insensitively.

### Totals

```
GET /api/expenses/total
```

Returns the overall total plus a breakdown by category:

```json
{ "total": 60.2, "byCategory": { "Food": 45.2, "Transport": 15 } }
```

```
GET /api/expenses/total?category=Food
```

Returns the total for a single category:

```json
{ "category": "Food", "total": 45.2 }
```

### Delete an expense

```
DELETE /api/expenses/:id
```

Returns `200` with the deleted expense, or `404` if the id doesn't exist.

## Project structure

```
src/
  app.js      # Express app, routes, validation
  store.js    # in-memory data store and calculations
  server.js   # process entry point (starts the HTTP listener)
tests/
  expenses.test.js
```

## Design notes

- Storage is a plain in-memory array (`src/store.js`), reset on every server
  restart. This matches the assignment's "in memory or local JSON file"
  option — chosen over a JSON file since the assignment scope doesn't need
  data to survive a restart, and it keeps the code simpler.
- IDs are generated with Node's built-in `crypto.randomUUID()`, no extra
  dependency needed.
- No bonus features were implemented (kept the scope to the core
  requirements).
