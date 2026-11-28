// HomeBudget: dashboard, transactions, budgets and goals on hash routes.
// Data lives in localStorage under household-budget-v1, seeded from data.js.
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { categories, seedTransactions, seedGoals, monthlyTrend } from './data.js';
import { dashboard, transactionsPage, budgetsPage, goalsPage, missing, money } from './views.js';

const KEY = 'household-budget-v1';
const app = document.getElementById('app');
let filter = { type: 'all', cat: 'all' };

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.transactions) && Array.isArray(parsed.goals)) return parsed;
    }
  } catch { /* fall through to seed data */ }
  return {
    categories: categories.map((c) => ({ ...c })),
    transactions: seedTransactions.map((t) => ({ ...t })),
    goals: seedGoals.map((g) => ({ ...g })),
    trend: monthlyTrend.map((m) => ({ ...m })),
  };
}

let state = load();
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

function totals() {
  const income = state.transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const spent = state.transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const left = income - spent;
  return { income, spent, left, rate: income ? Math.round((left / income) * 100) : 0 };
}

function byCat() {
  return state.categories.map((c) => ({
    ...c,
    spent: state.transactions.filter((t) => t.type === 'expense' && t.category === c.id).reduce((s, t) => s + t.amount, 0),
  }));
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  if (hash.startsWith('#/transactions')) {
    document.title = 'Transactions | HomeBudget';
    app.innerHTML = transactionsPage(state, filter);
    bindTransactions();
  } else if (hash.startsWith('#/budgets')) {
    document.title = 'Budgets | HomeBudget';
    app.innerHTML = budgetsPage(state, byCat());
    bindBudgets();
  } else if (hash.startsWith('#/goals')) {
    document.title = 'Savings goals | HomeBudget';
    app.innerHTML = goalsPage(state);
    bindGoals();
  } else if (hash === '#/' || hash === '') {
    document.title = 'HomeBudget — November 2026';
    app.innerHTML = dashboard(state, totals(), byCat());
  } else {
    document.title = 'Not found | HomeBudget';
    app.innerHTML = missing();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function bindTransactions() {
  const form = document.getElementById('add-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const amount = Number(d.get('amount'));
    const note = String(d.get('note')).trim();
    if (!amount || amount <= 0 || !note) return;
    state.transactions.push({
      id: 't' + Date.now(),
      date: String(d.get('date')) || '2026-11-28',
      type: String(d.get('type')),
      category: String(d.get('category')),
      note,
      amount: Math.round(amount * 100) / 100,
    });
    save();
    document.getElementById('add-msg').textContent = `Added ${note} — ${money(amount)}. Totals updated.`;
    form.reset();
    render();
  });
  document.getElementById('f-type').addEventListener('change', (e) => { filter.type = e.target.value; render(); });
  document.getElementById('f-cat').addEventListener('change', (e) => { filter.cat = e.target.value; render(); });
  app.querySelectorAll('[data-delete]').forEach((btn) => btn.addEventListener('click', () => {
    state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.delete);
    save(); render();
  }));
}

function bindBudgets() {
  app.querySelectorAll('[data-save-budget]').forEach((btn) => btn.addEventListener('click', () => {
    const input = app.querySelector(`[data-budget="${btn.dataset.saveBudget}"]`);
    const value = Number(input.value);
    if (!value || value < 0) return;
    const cat = state.categories.find((c) => c.id === btn.dataset.saveBudget);
    if (!cat) return;
    cat.budget = value;
    save(); render();
  }));
  document.getElementById('reset-data').addEventListener('click', () => {
    localStorage.removeItem(KEY);
    state = load(); save(); render();
  });
}

function bindGoals() {
  app.querySelectorAll('[data-goal-save]').forEach((btn) => btn.addEventListener('click', () => {
    const input = app.querySelector(`[data-goal-add="${btn.dataset.goalSave}"]`);
    const value = Number(input.value);
    if (!value || value <= 0) return;
    state.goals.find((g) => g.id === btn.dataset.goalSave).saved += value;
    save(); render();
  }));
  const form = document.getElementById('goal-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const name = String(d.get('name')).trim();
    const target = Number(d.get('target'));
    if (!name || !target || target <= 0) return;
    state.goals.push({ id: 'g' + Date.now(), name, target, saved: Number(d.get('saved')) || 0, note: 'Created in November 2026' });
    save();
    document.getElementById('goal-msg').textContent = `Goal “${name}” created.`;
    render();
  });
}

window.addEventListener('hashchange', render);
render();
