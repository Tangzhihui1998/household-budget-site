// The Hartley household budget app: routing, views and every control.
//
// One page, hash routes, no framework. Each view is a function that returns
// HTML for its section; event handlers below the views wire up the buttons,
// forms and filters. All figures come from data.js and are recomputed on
// every render, so an edit anywhere shows up everywhere at once.

import {
  HOUSEHOLD,
  CATEGORIES,
  MONTH_ORDER,
  MONTH_TOTALS,
  categoryById,
  loadState,
  saveState,
  resetState,
  money,
  monthLabel,
  monthShort,
  transactionsInMonth,
  monthSummary,
  shiftMonth,
} from './data.js';
import { drawDonut, drawTrend } from './charts.js';

let state = loadState();

const view = document.getElementById('view');
const monthTitle = document.getElementById('month-title');

function esc(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function route() {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/budgets')) return 'budgets';
  if (hash.startsWith('#/goals')) return 'goals';
  if (hash.startsWith('#/bills')) return 'bills';
  return 'dashboard';
}

function setActiveNav(current) {
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === current);
  });
}

function render() {
  const current = route();
  setActiveNav(current);
  monthTitle.textContent = monthLabel(state.month);
  if (current === 'transactions') view.innerHTML = transactionsView();
  else if (current === 'budgets') view.innerHTML = budgetsView();
  else if (current === 'goals') view.innerHTML = goalsView();
  else if (current === 'bills') view.innerHTML = billsView();
  else view.innerHTML = dashboardView();
  afterRender(current);
}

function afterRender(current) {
  if (current === 'dashboard') drawDashboardCharts();
  if (current === 'transactions') bindTransactions();
}

// ---- Dashboard ------------------------------------------------------------

function statCard(label, display, note, tone) {
  return (
    '<div class="stat ' + (tone || '') + '">' +
    '<div class="stat-label">' + label + '</div>' +
    '<div class="stat-value">' + display + '</div>' +
    '<div class="stat-note">' + note + '</div>' +
    '</div>'
  );
}

function dashboardView() {
  const s = monthSummary(state, state.month);
  const savingsRate = s.income > 0 ? Math.round(((s.income - s.expenses) / s.income) * 100) : 0;
  const byCat = s.byCategory;
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: byCat[c.id] || 0, color: c.color })).filter((x) => x.value > 0);
  const legend = slices
    .slice()
    .sort((a, b) => b.value - a.value)
    .map(
      (x) =>
        '<li><span class="dot" style="background:' + x.color + '"></span>' +
        '<span class="legend-label">' + x.label + '</span>' +
        '<span class="legend-value">' + money(x.value) + '</span></li>',
    )
    .join('');
  const budgetRows = CATEGORIES.map((c) => {
    const spent = byCat[c.id] || 0;
    const pct = Math.min(100, Math.round((spent / c.budget) * 100));
    const over = spent > c.budget;
    return (
      '<div class="budget-row">' +
      '<div class="budget-head"><span>' + c.label + '</span><span>' + money(spent) + ' of ' + money(c.budget) + '</span></div>' +
      '<div class="bar"><span class="' + (over ? 'over' : '') + '" style="width:' + pct + '%"></span></div>' +
      '<div class="budget-foot">' + pct + '% used' + (over ? ' · over budget' : ' · ' + money(c.budget - spent) + ' left') + '</div>' +
      '</div>'
    );
  }).join('');
  const recent = transactionsInMonth(state, state.month)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5)
    .map(transactionRow)
    .join('');
  const upcoming = state.bills
    .filter((b) => !b.paid)
    .map(
      (b) =>
        '<li><span>' + esc(b.name) + '</span><span class="bill-due">due ' + monthShort(state.month) + ' ' + b.dueDay + '</span><strong>' + money(b.amount) + '</strong></li>',
    )
    .join('');
  return (
    '<section class="stats">' +
    statCard('Income', money(s.income), 'Paychecks + freelance', 'good') +
    statCard('Expenses', money(s.expenses), 'All spending this month', 'bad') +
    statCard('Left over', money(s.remaining), 'Income minus expenses', s.remaining >= 0 ? 'good' : 'bad') +
    statCard('Savings rate', savingsRate + '%', 'Share of income kept', 'good') +
    '</section>' +
    '<section class="grid-two">' +
    '<div class="card"><h2>Where the money went</h2><div class="donut-wrap"><canvas id="donut" width="260" height="260"></canvas><ul class="legend">' + legend + '</ul></div></div>' +
    '<div class="card"><h2>Income vs expenses — six months</h2><canvas id="trend" class="trend"></canvas><p class="hint"><span class="swatch income"></span> Income &nbsp; <span class="swatch expense"></span> Expenses</p></div>' +
    '</section>' +
    '<section class="grid-two">' +
    '<div class="card"><h2>Budgets this month</h2>' + budgetRows + '<p class="more"><a href="#/budgets">See all budgets →</a></p></div>' +
    '<div class="card"><h2>Upcoming bills</h2>' + (upcoming ? '<ul class="bill-list">' + upcoming + '</ul>' : '<p class="empty">Everything is paid for ' + monthLabel(state.month) + '. Nice work.</p>') + '<p class="more"><a href="#/bills">See all bills →</a></p>' +
    '<h2 class="sub">Recent transactions</h2>' + (recent || '<p class="empty">No transactions yet this month.</p>') + '<p class="more"><a href="#/transactions">See all transactions →</a></p></div>' +
    '</section>'
  );
}

function drawDashboardCharts() {
  const s = monthSummary(state, state.month);
  const slices = CATEGORIES.map((c) => ({ label: c.label, value: s.byCategory[c.id] || 0, color: c.color })).filter((x) => x.value > 0);
  const donut = document.getElementById('donut');
  if (donut) drawDonut(donut, slices, s.expenses);
  const trend = document.getElementById('trend');
  if (trend) {
    const points = MONTH_ORDER.map((m) => {
      if (m === state.month) {
        const live = monthSummary(state, m);
        return { label: monthShort(m), income: live.income, expenses: live.expenses };
      }
      const stored = MONTH_TOTALS[m] || { income: 0, expenses: 0 };
      return { label: monthShort(m), income: stored.income, expenses: stored.expenses };
    });
    drawTrend(trend, points);
  }
}

function transactionRow(t) {
  const cat = categoryById(t.category);
  const isIncome = t.amount >= 0;
  return (
    '<li class="txn">' +
    '<span class="txn-date">' + t.date.slice(5) + '</span>' +
    '<span class="txn-main"><strong>' + esc(t.description) + '</strong><small>' + esc(t.note || cat.label) + '</small></span>' +
    '<span class="tag" style="background:' + cat.color + '22;color:' + cat.color + '">' + (isIncome ? 'Income' : cat.label) + '</span>' +
    '<strong class="txn-amount ' + (isIncome ? 'in' : 'out') + '">' + (isIncome ? '+' : '−') + money(Math.abs(t.amount)).slice(1) + '</strong>' +
    '</li>'
  );
}


// ---- Transactions ---------------------------------------------------------

let txnFilter = { category: 'all', type: 'all', search: '' };
let editingId = null;

function transactionsView() {
  const options = ['<option value="all">All categories</option>']
    .concat(CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>'))
    .join('');
  return (
    '<section class="card"><h2>Transactions — ' + monthLabel(state.month) + '</h2>' +
    '<div class="filters">' +
    '<label>Category <select id="f-category">' + options + '</select></label>' +
    '<label>Type <select id="f-type"><option value="all">All</option><option value="expense">Spending</option><option value="income">Income</option></select></label>' +
    '<label class="search">Search <input id="f-search" type="search" placeholder="Try “groceries” or “Shell”"></label>' +
    '</div>' +
    '<ul id="txn-list" class="txn-list"></ul>' +
    '<p id="txn-count" class="hint"></p>' +
    '</section>' +
    '<section class="card"><h2 id="form-title">Add a transaction</h2>' +
    '<form id="txn-form" class="form">' +
    '<label>Date <input id="in-date" type="date" required></label>' +
    '<label>Description <input id="in-description" type="text" placeholder="e.g. Whole Foods Market" required maxlength="80"></label>' +
    '<label>Category <select id="in-category">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>').join('') + '<option value="income">Income</option></select></label>' +
    '<label>Amount ($) <input id="in-amount" type="number" step="0.01" min="0.01" placeholder="0.00" required></label>' +
    '<label>Type <select id="in-type"><option value="expense">Spending</option><option value="income">Income</option></select></label>' +
    '<label class="wide">Note <input id="in-note" type="text" placeholder="Optional note" maxlength="80"></label>' +
    '<div class="form-actions"><button type="submit" class="btn primary">Save transaction</button>' +
    '<button type="button" class="btn" id="form-cancel" hidden>Cancel edit</button></div>' +
    '</form></section>'
  );
}

function filteredTransactions() {
  const q = txnFilter.search.trim().toLowerCase();
  return transactionsInMonth(state, state.month)
    .filter((t) => (txnFilter.category === 'all' || t.category === txnFilter.category))
    .filter((t) => (txnFilter.type === 'all' || (txnFilter.type === 'income' ? t.amount >= 0 : t.amount < 0)))
    .filter((t) => !q || (t.description + ' ' + (t.note || '') + ' ' + t.category).toLowerCase().includes(q))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

function renderTxnList() {
  const list = document.getElementById('txn-list');
  const count = document.getElementById('txn-count');
  if (!list) return;
  const items = filteredTransactions();
  list.innerHTML = items.length
    ? items
        .map(
          (t) =>
            '<li class="txn">' +
            '<span class="txn-date">' + t.date.slice(5) + '</span>' +
            '<span class="txn-main"><strong>' + esc(t.description) + '</strong><small>' + esc(t.note || categoryById(t.category).label) + '</small></span>' +
            '<span class="tag" style="background:' + categoryById(t.category).color + '22;color:' + categoryById(t.category).color + '">' + (t.amount >= 0 ? 'Income' : categoryById(t.category).label) + '</span>' +
            '<strong class="txn-amount ' + (t.amount >= 0 ? 'in' : 'out') + '">' + (t.amount >= 0 ? '+' : '−') + money(Math.abs(t.amount)).slice(1) + '</strong>' +
            '<span class="txn-actions"><button type="button" data-edit="' + t.id + '">Edit</button><button type="button" data-del="' + t.id + '">Delete</button></span>' +
            '</li>',
        )
        .join('')
    : '<li class="empty">No transactions match these filters.</li>';
  const total = transactionsInMonth(state, state.month).length;
  count.textContent = items.length + ' of ' + total + ' transactions this month';
}

function bindTransactions() {
  const cat = document.getElementById('f-category');
  const type = document.getElementById('f-type');
  const search = document.getElementById('f-search');
  cat.value = txnFilter.category;
  type.value = txnFilter.type;
  search.value = txnFilter.search;
  cat.addEventListener('change', () => { txnFilter.category = cat.value; renderTxnList(); });
  type.addEventListener('change', () => { txnFilter.type = type.value; renderTxnList(); });
  search.addEventListener('input', () => { txnFilter.search = search.value; renderTxnList(); });
  renderTxnList();

  const form = document.getElementById('txn-form');
  const dateInput = document.getElementById('in-date');
  dateInput.value = state.month + '-01';
  dateInput.min = state.month + '-01';
  dateInput.max = state.month + '-31';
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = Math.abs(Number(document.getElementById('in-amount').value));
    const isIncome = document.getElementById('in-type').value === 'income';
    const record = {
      id: editingId || 't-user-' + Date.now(),
      date: dateInput.value,
      description: document.getElementById('in-description').value.trim(),
      category: isIncome ? 'income' : document.getElementById('in-category').value,
      amount: isIncome ? amount : -amount,
      note: document.getElementById('in-note').value.trim(),
    };
    if (!record.description || !record.date || !(amount > 0)) return;
    if (editingId) {
      const i = state.transactions.findIndex((t) => t.id === editingId);
      if (i !== -1) state.transactions[i] = record;
    } else {
      state.transactions.push(record);
    }
    editingId = null;
    saveState(state);
    document.getElementById('form-title').textContent = 'Add a transaction';
    document.getElementById('form-cancel').hidden = true;
    form.reset();
    dateInput.value = state.month + '-01';
    renderTxnList();
  });
  document.getElementById('form-cancel').addEventListener('click', () => {
    editingId = null;
    form.reset();
    dateInput.value = state.month + '-01';
    document.getElementById('form-title').textContent = 'Add a transaction';
    document.getElementById('form-cancel').hidden = true;
  });
  document.getElementById('txn-list').addEventListener('click', (event) => {
    const editBtn = event.target.closest('[data-edit]');
    const delBtn = event.target.closest('[data-del]');
    if (editBtn) {
      const t = state.transactions.find((x) => x.id === editBtn.dataset.edit);
      if (!t) return;
      editingId = t.id;
      document.getElementById('form-title').textContent = 'Edit transaction';
      document.getElementById('form-cancel').hidden = false;
      dateInput.value = t.date;
      document.getElementById('in-description').value = t.description;
      document.getElementById('in-category').value = t.category === 'income' ? 'groceries' : t.category;
      document.getElementById('in-amount').value = Math.abs(t.amount).toFixed(2);
      document.getElementById('in-type').value = t.amount >= 0 ? 'income' : 'expense';
      document.getElementById('in-note').value = t.note || '';
      document.getElementById('form-title').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (delBtn) {
      const t = state.transactions.find((x) => x.id === delBtn.dataset.del);
      if (!t) return;
      if (window.confirm('Delete “' + t.description + '” (' + money(Math.abs(t.amount)) + ')?')) {
        state.transactions = state.transactions.filter((x) => x.id !== t.id);
        saveState(state);
        renderTxnList();
      }
    }
  });
}


// ---- Budgets --------------------------------------------------------------

function budgetsView() {
  const s = monthSummary(state, state.month);
  const totalBudget = CATEGORIES.reduce((a, c) => a + c.budget, 0);
  const cards = CATEGORIES.map((c) => {
    const spent = s.byCategory[c.id] || 0;
    const pct = Math.round((spent / c.budget) * 100);
    const left = c.budget - spent;
    const status = left >= 0 ? left + ' left' : Math.abs(left) + ' over';
    return (
      '<article class="budget-card">' +
      '<div class="budget-card-head"><span class="dot" style="background:' + c.color + '"></span><h3>' + c.label + '</h3><strong>' + pct + '%</strong></div>' +
      '<div class="bar big"><span class="' + (left < 0 ? 'over' : '') + '" style="width:' + Math.min(100, pct) + '%"></span></div>' +
      '<p class="budget-numbers"><strong>' + money(spent) + '</strong> spent of ' + money(c.budget) + ' budget</p>' +
      '<p class="hint">' + (left >= 0 ? 'On track — ' : 'Over by ') + money(Math.abs(left)) + (left >= 0 ? ' still to spend.' : ' — trim next week.') + '</p>' +
      '</article>'
    );
  }).join('');
  return (
    '<section class="card"><h2>Budgets — ' + monthLabel(state.month) + '</h2>' +
    '<p class="lede">The Hartleys set aside ' + money(totalBudget) + ' across ten categories and spent ' + money(s.expenses) + ' so far. ' +
    'Green bars are on track; a red bar means the category is over its budget.</p>' +
    '<div class="budget-grid">' + cards + '</div></section>'
  );
}

// ---- Savings goals --------------------------------------------------------

function goalsView() {
  const totalSaved = state.goals.reduce((a, g) => a + g.saved, 0);
  const totalTarget = state.goals.reduce((a, g) => a + g.target, 0);
  const cards = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return (
        '<article class="goal-card">' +
        '<h3>' + esc(g.name) + '</h3>' +
        '<p class="goal-note">' + esc(g.note) + '</p>' +
        '<div class="bar big"><span style="width:' + Math.min(100, pct) + '%"></span></div>' +
        '<p class="budget-numbers"><strong>' + money(g.saved) + '</strong> of ' + money(g.target) + ' · ' + pct + '%</p>' +
        '<div class="goal-actions">' +
        '<button type="button" class="btn" data-goal="' + g.id + '" data-add="50">+ $50</button>' +
        '<button type="button" class="btn" data-goal="' + g.id + '" data-add="100">+ $100</button>' +
        '<label class="goal-custom">$ <input type="number" min="1" step="1" placeholder="Amount" data-custom="' + g.id + '"></label>' +
        '<button type="button" class="btn primary" data-goal-add="' + g.id + '">Add</button>' +
        '</div>' +
        '</article>'
      );
    })
    .join('');
  return (
    '<section class="card"><h2>Savings goals</h2>' +
    '<p class="lede">' + money(totalSaved) + ' saved toward ' + money(totalTarget) + ' of goals. ' +
    'Every dollar left over at month end goes to the emergency fund first, then the trip.</p>' +
    '<div class="goal-grid">' + cards + '</div></section>'
  );
}

// ---- Bills ----------------------------------------------------------------

function billsView() {
  const total = state.bills.reduce((a, b) => a + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((a, b) => a + b.amount, 0);
  const rows = state.bills
    .slice()
    .sort((a, b) => a.dueDay - b.dueDay)
    .map(
      (b) =>
        '<li class="bill-row">' +
        '<span class="bill-day">' + b.dueDay + '</span>' +
        '<span class="bill-main"><strong>' + esc(b.name) + '</strong><small>' + (b.autopay ? 'Autopay on' : 'Pay manually') + ' · ' + categoryById(b.category).label + '</small></span>' +
        '<strong class="bill-amount">' + money(b.amount) + '</strong>' +
        '<button type="button" class="btn ' + (b.paid ? '' : 'primary') + '" data-bill="' + b.id + '">' + (b.paid ? 'Paid ✓ — undo' : 'Mark paid') + '</button>' +
        '</li>',
    )
    .join('');
  return (
    '<section class="card"><h2>Recurring bills — ' + monthLabel(state.month) + '</h2>' +
    '<p class="lede">' + money(paidTotal) + ' of ' + money(total) + ' in monthly bills already paid. ' +
    'Tap “Mark paid” when a bill clears; the dashboard’s upcoming list updates at once.</p>' +
    '<ul class="bill-list full">' + rows + '</ul></section>'
  );
}

// ---- Month navigation and boot --------------------------------------------

document.getElementById('month-prev').addEventListener('click', () => {
  state.month = shiftMonth(state.month, -1);
  saveState(state);
  render();
});
document.getElementById('month-next').addEventListener('click', () => {
  state.month = shiftMonth(state.month, 1);
  saveState(state);
  render();
});
document.getElementById('reset-demo').addEventListener('click', () => {
  if (window.confirm('Reset the household data back to the original records? Your edits will be lost.')) {
    state = resetState();
    render();
  }
});

view.addEventListener('click', (event) => {
  const goalBtn = event.target.closest('[data-goal]');
  if (goalBtn) {
    const goal = state.goals.find((g) => g.id === goalBtn.dataset.goal);
    if (goal) {
      goal.saved = Math.min(goal.target, goal.saved + Number(goalBtn.dataset.add));
      saveState(state);
      render();
    }
    return;
  }
  const goalAdd = event.target.closest('[data-goal-add]');
  if (goalAdd) {
    const goal = state.goals.find((g) => g.id === goalAdd.dataset.goalAdd);
    const input = view.querySelector('[data-custom="' + goalAdd.dataset.goalAdd + '"]');
    const amount = input ? Number(input.value) : 0;
    if (goal && amount > 0) {
      goal.saved = Math.min(goal.target, goal.saved + amount);
      saveState(state);
      render();
    }
    return;
  }
  const billBtn = event.target.closest('[data-bill]');
  if (billBtn) {
    const bill = state.bills.find((b) => b.id === billBtn.dataset.bill);
    if (bill) {
      bill.paid = !bill.paid;
      saveState(state);
      render();
    }
  }
});

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  if (route() === 'dashboard') drawDashboardCharts();
});
render();
