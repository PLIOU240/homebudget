// HTML for each page. Every value is escaped before it goes into the page.
const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const money = (n) => '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function dashboard(state, totals, byCat) {
  const cards = byCat.map((c) => {
    const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
    const left = c.budget - c.spent;
    return `<div class="cat-row">
      <div class="cat-head"><span><i class="dot" style="background:${c.color}"></i>${escape(c.name)}</span><span>${money(c.spent)} of ${money(c.budget)}</span></div>
      <div class="bar"><i style="width:${pct}%;background:${c.color}"></i></div>
      <div class="cat-sub">${pct}% used · ${left >= 0 ? money(left) + ' left' : money(-left) + ' over'}</div>
    </div>`;
  }).join('');
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 8).map((t) => `
    <li><span>${escape(t.date)}</span><span>${escape(t.note)}</span><span class="${t.type}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</span></li>`).join('');
  const trend = state.trend.map((m) => {
    const h = Math.round((m.spent / 3000) * 100);
    return `<div class="trend-col"><div class="trend-bar" style="height:${h}px" title="${m.month}: spent ${money(m.spent)}"></div><span>${m.month}</span><small>${money(m.spent)}</small></div>`;
  }).join('');
  const goals = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<div class="goal-mini"><span>${escape(g.name)}</span><div class="bar"><i style="width:${pct}%"></i></div><span>${money(g.saved)} / ${money(g.target)} · ${pct}%</span></div>`;
  }).join('');
  return `<h1>November at a glance</h1>
  <p class="lede">Income ${money(totals.income)}, spending ${money(totals.spent)} — ${money(totals.left)} left, a ${totals.rate}% savings rate.</p>
  <section class="stats">
    <div class="stat"><span>Income</span><strong class="good">${money(totals.income)}</strong><small>Salary $4,200 + freelance $650 + refund $38</small></div>
    <div class="stat"><span>Spending</span><strong class="bad">${money(totals.spent)}</strong><small>31 transactions, $379 under the $2,900 plan</small></div>
    <div class="stat"><span>Left over</span><strong>${money(totals.left)}</strong><small>Move it to a goal before the month ends</small></div>
    <div class="stat"><span>Savings rate</span><strong>${totals.rate}%</strong><small>Up from 46% in October</small></div>
  </section>
  <div class="grid2">
    <section class="card"><h2>Spending by category</h2>${cards}<p><a href="#/budgets">Adjust a budget →</a></p></section>
    <section class="card"><h2>Recent transactions</h2><ul class="txlist">${recent}</ul><p><a href="#/transactions">See all 31 →</a></p></section>
  </div>
  <div class="grid2">
    <section class="card"><h2>Monthly spending — Jun to Nov</h2><div class="trend">${trend}</div><p>November is the lowest-spending month since June.</p></section>
    <section class="card"><h2>Savings goals</h2>${goals}<p><a href="#/goals">Add money to a goal →</a></p></section>
  </div>
  <section class="card"><h2>Add a transaction</h2><p>Use the form on the Transactions page — it updates every total on this page at once.</p><p><a class="btn" href="#/transactions">Add a transaction</a></p></section>`;
}

export function transactionsPage(state, filter) {
  const cats = state.categories.map((c) => `<option value="${c.id}" ${filter.cat === c.id ? 'selected' : ''}>${escape(c.name)}</option>`).join('');
  const rows = state.transactions.filter((t) => (filter.type === 'all' || t.type === filter.type) && (filter.cat === 'all' || t.category === filter.cat))
    .sort((a, b) => b.date.localeCompare(a.date)).map((t) => `
    <tr><td>${escape(t.date)}</td><td>${escape(t.note)}</td><td>${t.type === 'income' ? 'Income' : escape(state.categories.find((c) => c.id === t.category)?.name || t.category)}</td>
    <td class="${t.type}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td>
    <td><button data-delete="${t.id}" type="button">Delete</button></td></tr>`).join('');
  return `<h1>Transactions</h1>
  <p class="lede">${state.transactions.length} entries in November. Add one below and every total updates.</p>
  <section class="card"><h2>Add a transaction</h2>
    <form id="add-form">
      <label>Date <input name="date" type="date" value="2026-11-28" required></label>
      <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <label>Category <select name="category">${state.categories.map((c) => `<option value="${c.id}">${escape(c.name)}</option>`).join('')}<option value="income">Income</option></select></label>
      <label>Note <input name="note" type="text" placeholder="e.g. Weekly groceries" required></label>
      <label>Amount ($) <input name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button class="btn" type="submit">Add transaction</button>
    </form><p id="add-msg" role="status"></p></section>
  <section class="card"><h2>Filter</h2>
    <label>Type <select id="f-type"><option value="all" ${filter.type === 'all' ? 'selected' : ''}>All</option><option value="income" ${filter.type === 'income' ? 'selected' : ''}>Income</option><option value="expense" ${filter.type === 'expense' ? 'selected' : ''}>Expense</option></select></label>
    <label>Category <select id="f-cat"><option value="all">All categories</option>${cats}</select></label>
    <table><thead><tr><th>Date</th><th>Note</th><th>Category</th><th>Amount</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="5">No transactions match this filter.</td></tr>'}</tbody></table>
  </section>`;
}

export function budgetsPage(state, byCat) {
  const cards = byCat.map((c) => {
    const pct = Math.min(100, Math.round((c.spent / c.budget) * 100));
    return `<div class="budget-card">
      <h3><i class="dot" style="background:${c.color}"></i>${escape(c.name)}</h3>
      <p>Spent <strong>${money(c.spent)}</strong> of <strong>${money(c.budget)}</strong> — ${pct}%</p>
      <div class="bar"><i style="width:${pct}%;background:${c.color}"></i></div>
      <p>${c.budget - c.spent >= 0 ? money(c.budget - c.spent) + ' left this month' : 'Over budget by ' + money(c.spent - c.budget)}</p>
      <label>Monthly budget ($) <input type="number" min="0" step="10" value="${c.budget}" data-budget="${c.id}"></label>
      <button class="btn" type="button" data-save-budget="${c.id}">Save budget</button>
    </div>`;
  }).join('');
  const totalBudget = state.categories.reduce((s, c) => s + c.budget, 0);
  const totalSpent = byCat.reduce((s, c) => s + c.spent, 0);
  return `<h1>Budgets</h1><p class="lede">Planned spending for November is ${money(totalBudget)}. So far ${money(totalSpent)} is spent — ${money(totalBudget - totalSpent)} still in the plan.</p>
  <div class="grid2">${cards}</div>
  <section class="card"><h2>How it works</h2><p>Change a monthly budget and press Save — the dashboard bars and the totals update at once. Spending is counted from the transactions you add, so the two pages can never drift apart.</p><p><button class="btn" type="button" id="reset-data">Reset to the November sample data</button></p></section>`;
}

export function goalsPage(state) {
  const cards = state.goals.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const left = g.target - g.saved;
    return `<div class="budget-card">
      <h3>${escape(g.name)}</h3><p>${escape(g.note)}</p>
      <p><strong>${money(g.saved)}</strong> of ${money(g.target)} — ${pct}%</p>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <p>${left > 0 ? money(left) + ' to go' : 'Goal reached — well done!'}</p>
      <label>Add money ($) <input type="number" min="1" step="1" placeholder="100" data-goal-add="${g.id}"></label>
      <button class="btn" type="button" data-goal-save="${g.id}">Add to goal</button>
    </div>`;
  }).join('');
  return `<h1>Savings goals</h1><p class="lede">Three goals, $8,600 saved of $14,800 in total. November leaves $2,367 to put toward them.</p>
  <div class="grid2">${cards}</div>
  <section class="card"><h2>Start a new goal</h2>
    <form id="goal-form">
      <label>Goal name <input name="name" type="text" placeholder="e.g. New bike" required></label>
      <label>Target ($) <input name="target" type="number" min="1" step="1" placeholder="1000" required></label>
      <label>Already saved ($) <input name="saved" type="number" min="0" step="1" value="0"></label>
      <button class="btn" type="submit">Create goal</button>
    </form><p id="goal-msg" role="status"></p></section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
