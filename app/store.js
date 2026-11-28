// State for the budget: holds the transactions and goals, computes every
// total the pages show, and remembers additions between visits when the
// browser allows local storage. Storage failures (private mode, hosted
// sandbox) fall back to in-memory state so the site always works offline.

import { CATEGORIES, SEED_TRANSACTIONS, SEED_GOALS, GOAL_CONTRIBUTIONS_NOVEMBER } from './data.js';

const STORAGE_KEY = 'hearth-ledger-nov-2026-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.goals)) return null;
    return parsed;
  } catch {
    return null;
  }
}

const saved = loadState();
export const state = {
  transactions: saved ? saved.transactions : clone(SEED_TRANSACTIONS),
  goals: saved ? saved.goals : clone(SEED_GOALS),
};

export function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // In-memory only: the site keeps working for this visit.
  }
}

export function resetToSeed() {
  state.transactions = clone(SEED_TRANSACTIONS);
  state.goals = clone(SEED_GOALS);
  persist();
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function spentByCategory() {
  const totals = new Map();
  for (const tx of state.transactions) {
    if (tx.amount < 0) totals.set(tx.category, (totals.get(tx.category) || 0) + Math.abs(tx.amount));
  }
  return totals;
}

export function totals() {
  let income = 0;
  let spent = 0;
  for (const tx of state.transactions) {
    if (tx.amount >= 0) income += tx.amount;
    else spent += Math.abs(tx.amount);
  }
  const goalContributions = GOAL_CONTRIBUTIONS_NOVEMBER;
  return {
    income,
    spent,
    goalContributions,
    remaining: income - spent - goalContributions,
    savingsRate: income > 0 ? Math.round(((income - spent) / income) * 100) : 0,
  };
}

export function addTransaction({ date, note, category, amount }) {
  const id = 'u' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36);
  state.transactions.push({ id, date, note, category, amount });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : -1));
  persist();
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((tx) => tx.id !== id);
  persist();
}

export function contributeToGoal(goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return;
  goal.saved = Math.min(goal.target, goal.saved + amount);
  persist();
}

export function money(value) {
  const sign = value < 0 ? '-' : '';
  const abs = Math.abs(Math.round(value));
  return sign + '$' + abs.toLocaleString('en-US');
}

export function moneySigned(value) {
  if (value > 0) return '+$' + Math.round(value).toLocaleString('en-US');
  return money(value);
}

export function formatDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = iso.split('-');
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}
