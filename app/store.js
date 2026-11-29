// The household's own data, kept in this browser only (localStorage).
// Adding, editing or deleting a transaction updates every total at once,
// because every page recomputes from this one list.
import { SEED_TRANSACTIONS, SAVINGS_PLAN } from './data.js';

const TX_KEY = 'rivera-budget-transactions-v1';
const GOAL_KEY = 'rivera-budget-goals-v1';

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function loadTransactions() {
  const saved = readJson(TX_KEY, null);
  if (saved && saved.length > 0) return saved;
  return SEED_TRANSACTIONS.map((row) => ({ ...row }));
}

export function saveTransactions(rows) {
  try { localStorage.setItem(TX_KEY, JSON.stringify(rows)); } catch { /* private mode */ }
}

export function loadGoalExtra() {
  const saved = readJson(GOAL_KEY, null);
  if (saved && saved.length > 0) return saved;
  return SAVINGS_PLAN.map((row) => ({ id: row.id, extra: 0 }));
}

export function saveGoalExtra(rows) {
  try { localStorage.setItem(GOAL_KEY, JSON.stringify(rows)); } catch { /* private mode */ }
}

export function spentByCategory(rows) {
  const totals = {};
  for (const row of rows) totals[row.category] = (totals[row.category] || 0) + Number(row.amount || 0);
  return totals;
}

export function addTransaction(rows, next) {
  const id = 't' + Date.now().toString(36);
  return [...rows, { id, ...next }];
}

export function removeTransaction(rows, id) {
  return rows.filter((row) => row.id !== id);
}

export function updateTransaction(rows, id, next) {
  return rows.map((row) => (row.id === id ? { ...row, ...next } : row));
}

// Goal top-ups: adding $50 to a goal raises its saved total everywhere.
export function goalSaved(goal, extraRows) {
  const extra = extraRows.find((row) => row.id === goal.id);
  return goal.saved + (extra ? Number(extra.extra || 0) : 0);
}

export function addToGoal(extraRows, id, amount) {
  return extraRows.map((row) => (row.id === id ? { ...row, extra: Number(row.extra || 0) + amount } : row));
}

export function resetAll() {
  try {
    localStorage.removeItem(TX_KEY);
    localStorage.removeItem(GOAL_KEY);
  } catch { /* private mode */ }
  return { transactions: SEED_TRANSACTIONS.map((row) => ({ ...row })), goals: SAVINGS_PLAN.map((row) => ({ id: row.id, extra: 0 })) };
}
