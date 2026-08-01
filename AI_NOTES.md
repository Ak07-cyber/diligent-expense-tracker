# AI Notes

## What was AI-generated vs. written by hand

Everything in this repo — the Express app (`src/app.js`), the in-memory
store (`src/store.js`), the server entry point (`src/server.js`), the Jest/
Supertest suite (`tests/expenses.test.js`), and this documentation — was
generated in one session with Claude (via Claude Code), from a single prompt
describing the assignment. No part was written independently by hand first
and then compared against an AI version.

**If you are the candidate submitting this:** be honest in this section
about your own process. If you reviewed, edited, or rewrote any part after
the AI produced it, say so specifically (e.g. "I changed the totals endpoint
shape after deciding X" or "I rewrote the validation logic because Y"). If
you did not change anything, say that too — reviewers are checking for an
honest account of your process, not a specific ratio of AI-vs-human code.

## What was validated

- The Jest + Supertest suite (8 tests) covers: adding a valid expense,
  rejecting invalid input (empty title, negative amount, bad date), listing
  all expenses, filtering by category (including case-insensitivity),
  overall + per-category totals, deleting an expense, and a 404 on deleting
  an unknown id. All 8 tests pass (`npm test`).
- Beyond the automated suite, the server was started on a real port and
  every endpoint was hit manually with `curl` (POST, GET with and without
  the `category` filter, both total variants, DELETE for both an existing
  and a non-existent id) to confirm the actual HTTP responses — status
  codes and JSON bodies — matched what the tests assert, not just that the
  in-process Supertest calls passed.
- `npm install` and `npm test` were both run from a clean state to confirm
  the commands in the README are exactly what's needed — no undocumented
  setup steps.

## AI suggestions considered and not used

- **JSON-file persistence** instead of an in-memory array: the assignment
  explicitly allows either, and since nothing here needs to survive a
  server restart, a file adds I/O and failure modes (partial writes,
  concurrent access) for no real benefit at this scope.
- **A separate controllers/services/routes layering**: with four endpoints
  and one resource, splitting `app.js` further would add indirection
  without making the code easier to follow. Kept it to three files.
- **A UUID npm package** for ids: Node's built-in `crypto.randomUUID()`
  does the job without an extra dependency.
- **TypeScript**: not used, to keep the setup to plain `npm install && npm
  start` with no build step, in line with keeping the stack minimal.
