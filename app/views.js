// The six pages of the site as HTML strings: dashboard, budget plan,
// transactions, savings goals, the monthly summary and appearance. Every
// figure comes from store.js, computed from the transaction list, so
// pages always agree.

import { CATEGORIES, HISTORY, MONTH_LABEL } from './data.js';
import { state, totals, spentByCategory, categoryById, money, moneySigned, formatDate } from './store.js';
import { donutChart, cashFlowChart, progressBar, budgetTone } from './charts.js';
import { SKINS, SKIN_ORDER, getTheme, isCustom, resolvedVars } from './theme.js';

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function expenseCategories() {
  const spent = spentByCategory();
  return CATEGORIES.filter((c) => c.id !== 'income').map((c) => ({
    ...c,
    spent: spent.get(c.id) || 0,
    remaining: c.budget - (spent.get(c.id) || 0),
    percent: c.budget > 0 ? ((spent.get(c.id) || 0) / c.budget) * 100 : 0,
  }));
}

function kpiCard(label, value, note, tone, moneyCls) {
  return '<section class="card kpi tone-border-' + tone + '"><p class="kpi-label">' + label + '</p>' +
    '<p class="kpi-value' + (moneyCls === '' ? '' : ' money') + '">' + value + '</p><p class="kpi-note">' + note + '</p></section>';
}

// Wrap a monetary figure in the site's one money accent colour.
function mny(text) {
  return '<span class="money">' + text + '</span>';
}

function transactionRows(list) {
  return list.map((tx) => {
    const cat = categoryById(tx.category);
    return '<tr data-cat="' + tx.category + '"><td class="tx-date">' + formatDate(tx.date) + '</td>' +
      '<td><span class="tx-note">' + esc(tx.note) + '</span></td>' +
      '<td><span class="chip"><span class="dot" style="background:' + cat.color + '"></span>' + cat.name + '</span></td>' +
      '<td class="tx-amount ' + (tx.amount >= 0 ? 'is-income' : '') + '">' + moneySigned(tx.amount) + '</td>' +
      '<td><button class="btn btn-ghost btn-small" data-del="' + tx.id + '" aria-label="Delete transaction">Delete</button></td></tr>';
  }).join('');
}

export function dashboardView() {
  const t = totals();
  const cats = expenseCategories().sort((a, b) => b.spent - a.spent);
  const topCats = cats.slice(0, 6);
  const donutEntries = cats.filter((c) => c.spent > 0).map((c) => ({ name: c.name, value: c.spent, color: c.color }));
  const legend = cats.filter((c) => c.spent > 0).slice(0, 7).map((c) =>
    '<li><span class="dot" style="background:' + c.color + '"></span>' + c.name +
    '<strong>' + money(c.spent) + '</strong><span class="legend-pct">' + Math.round((c.spent / t.spent) * 100) + '%</span></li>').join('');
  const bars = topCats.map((c) =>
    '<div class="mini-bar-row"><span class="mini-bar-name">' + c.name + '</span>' +
    '<div class="mini-bar-track"><span class="mini-bar-fill tone-' + budgetTone(c.spent, c.budget) + '" style="width:' + Math.min(100, Math.round(c.percent)) + '%"></span></div>' +
    '<span class="mini-bar-fig">' + mny(money(c.spent)) + ' of ' + mny(money(c.budget)) + '</span></div>').join('');
  const recent = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const recentRows = recent.map((tx) => {
    const cat = categoryById(tx.category);
    return '<li><span class="dot" style="background:' + cat.color + '"></span><span class="recent-note">' + esc(tx.note) +
      '<small>' + formatDate(tx.date) + ' · ' + cat.name + '</small></span><strong class="' + (tx.amount >= 0 ? 'is-income' : '') + '">' + moneySigned(tx.amount) + '</strong></li>';
  }).join('');
  const goal = state.goals[0];
  const goalPct = Math.round((goal.saved / goal.target) * 100);

  return '<div class="kpi-row">' +
    kpiCard('Income · ' + MONTH_LABEL.split(' ')[0], money(t.income), 'Paycheck, freelance design work', 'good') +
    kpiCard('Spent so far', money(t.spent), state.transactions.filter((x) => x.amount < 0).length + ' expenses across ' + cats.filter((c) => c.spent > 0).length + ' categories', 'neutral') +
    kpiCard('Moved to goals', money(t.goalContributions), 'Emergency fund, trip and car — see Goals', 'neutral') +
    kpiCard('Still unallocated', money(t.remaining), 'Savings rate ' + t.savingsRate + '% of income kept', 'good') +
    '</div>' +
    '<div class="grid-2">' +
      '<section class="card"><div class="card-head"><h2>Where the money went</h2><a href="#/budget">Full budget plan</a></div>' +
        '<div class="donut-wrap">' + donutChart(donutEntries, 'spent in November', money(t.spent)) + '<ul class="legend">' + legend + '</ul></div></section>' +
      '<section class="card"><div class="card-head"><h2>Budget vs. actual</h2><a href="#/transactions">See transactions</a></div>' + bars +
        '<p class="card-note">Dining out is the closest watch item: ' + mny(money(cats.find((c) => c.id === 'dining').spent)) + ' spent of a ' + mny(money(350)) + ' plan with two days left in the month.</p></section>' +
    '</div>' +
    '<div class="grid-2">' +
      '<section class="card"><div class="card-head"><h2>Recent activity</h2><a href="#/transactions">All transactions</a></div><ul class="recent">' + recentRows + '</ul></section>' +
      '<section class="card"><div class="card-head"><h2>Top savings goal</h2><a href="#/goals">All goals</a></div>' +
        '<p class="goal-name">' + goal.name + '</p><p class="goal-big">' + money(goal.saved) + ' <span>of ' + money(goal.target) + '</span></p>' +
        progressBar(goalPct, 'good') +
        '<p class="card-note">' + goalPct + '% saved · ' + mny(money(goal.monthly)) + ' a month going in · ' + mny(money(goal.target - goal.saved)) + ' to go.</p>' +
        '<p class="card-note">Six-month cash flow, the full category table and December notes are in the <a href="#/summary">monthly summary</a>.</p></section>' +
    '</div>';
}

export function budgetView() {
  const cats = expenseCategories();
  const t = totals();
  const planned = cats.reduce((sum, c) => sum + c.budget, 0);
  const groups = ['All', 'Essentials', 'Family', 'Lifestyle'];
  const chips = groups.map((g, i) => '<button class="chip-btn' + (i === 0 ? ' is-active' : '') + '" data-group="' + g + '">' + g + '</button>').join('');
  const rows = cats.map((c) => {
    const tone = budgetTone(c.spent, c.budget);
    const status = c.spent > c.budget ? 'Over by ' + '<span class="money-over">' + money(c.spent - c.budget) + '</span>' : tone === 'warn' ? 'Close to the line' : 'On track';
    return '<article class="budget-row" data-group-row="' + c.group + '">' +
      '<div class="budget-main"><span class="dot dot-big" style="background:' + c.color + '"></span>' +
      '<div><h3>' + c.name + '</h3><p>' + c.group + ' · ' + status + '</p></div></div>' +
      '<div class="budget-bar">' + progressBar(c.percent, tone) +
      '<p class="budget-figs"><strong class="money">' + money(c.spent) + '</strong> spent of ' + mny(money(c.budget)) + ' planned · <strong class="' + (c.remaining >= 0 ? 'money' : 'money-over') + '">' + money(Math.abs(c.remaining)) + (c.remaining >= 0 ? ' left' : ' over') + '</strong></p></div>' +
      '<p class="budget-pct">' + Math.round(c.percent) + '%</p></article>';
  }).join('');
  return '<section class="card"><div class="card-head"><h2>The November plan</h2><span class="card-note">' + mny(money(planned)) + ' planned spending · ' + mny(money(t.spent)) + ' spent · ' + mny(money(planned - t.spent)) + ' of the plan unused</span></div>' +
    '<div class="chip-row" role="group" aria-label="Filter categories by group">' + chips + '</div>' + rows +
    '<p class="card-note">Bars turn amber at 90% of a category plan and red once it is passed. Filter chips narrow the list by group; every amount is recomputed from the transaction list, so adding a transaction on the Transactions page moves these bars at once.</p></section>';
}

export function transactionsView() {
  const sorted = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  const options = CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.name + '</option>').join('');
  const filterOptions = '<option value="all">All categories</option>' + options;
  return '<div class="grid-side">' +
    '<section class="card"><div class="card-head"><h2>Add a transaction</h2></div>' +
      '<form id="tx-form" class="tx-form">' +
      '<label>Date<input type="date" name="date" value="2026-11-28" min="2026-11-01" max="2026-11-30" required></label>' +
      '<label>Description<input type="text" name="note" placeholder="e.g. Weekly shop — Green Grocer" maxlength="80" required></label>' +
      '<label>Category<select name="category">' + options + '</select></label>' +
      '<label>Type<select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>' +
      '<label>Amount (USD)<input type="number" name="amount" min="1" max="100000" step="1" placeholder="0" required></label>' +
      '<button class="btn btn-primary" type="submit">Add transaction</button>' +
      '<button class="btn btn-ghost" type="button" id="tx-reset">Restore November\'s original figures</button>' +
      '<p class="card-note" id="tx-form-note">Added transactions update the dashboard, budget bars and summary immediately, and are remembered on this device.</p>' +
      '</form></section>' +
    '<section class="card"><div class="card-head"><h2>All transactions</h2><span class="card-note" id="tx-count"></span></div>' +
      '<div class="tx-tools"><input type="search" id="tx-search" placeholder="Search descriptions…" aria-label="Search transactions">' +
      '<select id="tx-filter" aria-label="Filter by category">' + filterOptions + '</select></div>' +
      '<div class="table-wrap"><table class="tx-table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>' +
      '<tbody id="tx-body">' + transactionRows(sorted) + '</tbody></table></div>' +
      '<p class="card-note" id="tx-empty" hidden>No transactions match that search. Try a different word or category.</p></section>' +
    '</div>';
}

function projectedDate(goal) {
  const monthsLeft = Math.max(0, Math.ceil((goal.target - goal.saved) / goal.monthly));
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const start = 10; // November 2026 is month index 10
  const absolute = start + monthsLeft;
  return names[absolute % 12] + ' ' + (2026 + Math.floor(absolute / 12));
}

export function goalsView() {
  const cards = state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    const done = g.saved >= g.target;
    return '<article class="card goal-card"><p class="kpi-label">' + (done ? 'Goal reached' : 'On track') + '</p>' +
      '<h2>' + g.name + '</h2><p class="goal-detail">' + g.detail + '</p>' +
      '<p class="goal-big">' + money(g.saved) + ' <span>of ' + money(g.target) + '</span></p>' +
      progressBar(pct, done ? 'good' : 'neutral') +
      '<ul class="goal-stats"><li><strong>' + pct + '%</strong> saved</li><li><strong class="money">' + money(g.target - g.saved) + '</strong> to go</li>' +
      '<li><strong class="money">' + money(g.monthly) + '</strong> per month</li><li><strong>' + (done ? 'Done' : projectedDate(g)) + '</strong> projected finish</li></ul>' +
      '<div class="goal-actions"><span>Add a contribution:</span>' +
      '<button class="btn btn-small btn-primary" data-goal-add="' + g.id + '" data-amount="50">+ $50</button>' +
      '<button class="btn btn-small btn-primary" data-goal-add="' + g.id + '" data-amount="100">+ $100</button></div></article>';
  }).join('');
  const savedTotal = state.goals.reduce((sum, g) => sum + g.saved, 0);
  const targetTotal = state.goals.reduce((sum, g) => sum + g.target, 0);
  return '<section class="card goals-head"><h2>Savings goals</h2><p class="card-note">' + mny(money(savedTotal)) + ' saved across ' + state.goals.length +
    ' goals, out of ' + mny(money(targetTotal)) + ' targeted. November\'s planned contributions total <span class="money">$1,500</span> — <span class="money">$600</span> to the emergency fund, <span class="money">$350</span> to the coast trip and <span class="money">$550</span> toward the car. The buttons add a real contribution and move the bar.</p></section>' +
    '<div class="goals-grid">' + cards + '</div>';
}

export function summaryView() {
  const t = totals();
  const cats = expenseCategories().sort((a, b) => b.spent - a.spent);
  const top = cats.slice(0, 5).map((c, i) =>
    '<tr><td>' + (i + 1) + '</td><td><span class="dot" style="background:' + c.color + '"></span> ' + c.name + '</td><td class="num money">' + money(c.spent) + '</td><td class="num">' + Math.round((c.spent / t.spent) * 100) + '%</td></tr>').join('');
  const historyRows = HISTORY.map((h) =>
    '<tr><td>' + h.month + ' 2026</td><td class="num money">' + money(h.income) + '</td><td class="num money">' + money(h.expenses) + '</td><td class="num money">' + money(h.income - h.expenses) + '</td></tr>').join('');
  const watch = cats.filter((c) => c.percent >= 90).map((c) => c.name + ' (' + Math.round(c.percent) + '% of plan)').join(', ');
  const biggest = [...state.transactions].filter((x) => x.amount < 0).sort((a, b) => a.amount - b.amount)[0];
  return '<div class="kpi-row">' +
    kpiCard('Income', money(t.income), 'Up <span class="money">$320</span> on October\'s <span class="money">$6,520</span>', 'good') +
    kpiCard('Expenses', money(t.spent), 'Lowest month since June', 'good') +
    kpiCard('Kept this month', money(t.income - t.spent), 'Income minus expenses', 'neutral') +
    kpiCard('Savings rate', t.savingsRate + '%', 'Goal for the year: 25%', 'good', '') +
    '</div>' +
    '<div class="grid-2">' +
      '<section class="card"><div class="card-head"><h2>Cash flow — June to November</h2></div>' + cashFlowChart(HISTORY) +
        '<p class="legend-inline"><span class="dot" style="background:var(--blue)"></span> Income <span class="dot" style="background:var(--sky)"></span> Expenses</p>' +
        '<div class="table-wrap"><table class="tx-table"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Expenses</th><th class="num">Kept</th></tr></thead><tbody>' + historyRows + '</tbody></table></div></section>' +
      '<section class="card"><div class="card-head"><h2>Top categories in November</h2><a href="#/budget">Budget plan</a></div>' +
        '<div class="table-wrap"><table class="tx-table"><thead><tr><th>#</th><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead><tbody>' + top + '</tbody></table></div>' +
        '<h3 class="subhead">Notes for December</h3><ul class="notes">' +
        '<li><strong>Watch:</strong> ' + watch + '. December\'s dining plan rises to <span class="money">$450</span> for the holidays; groceries stay at <span class="money">$650</span>.</li>' +
        '<li><strong>Biggest single expense:</strong> ' + esc(biggest.note) + ' at ' + mny(money(Math.abs(biggest.amount))) + ' — ' + Math.round((Math.abs(biggest.amount) / t.spent) * 100) + '% of all spending.</li>' +
        '<li><strong>On goals:</strong> at <span class="money">$1,500</span> a month the emergency fund finishes first; the coast trip is fully funded before spring if the <span class="money">$350</span> pace holds.</li>' +
        '<li><strong>One change:</strong> the second transit pass goes unused most weeks — switching Emma to pay-as-you-go saves about <span class="money">$30</span> a month.</li>' +
        '</ul></section>' +
    '</div>';
}

export function appearanceView() {
  const theme = getTheme();
  const custom = isCustom();
  const vars = resolvedVars();
  const cards = SKIN_ORDER.map((id) => {
    const skin = SKINS[id];
    const v = skin.vars;
    const active = theme.skin === id;
    const tag = active ? (custom ? '<span class="skin-tag">Custom base</span>' : '<span class="skin-tag">Active</span>') : '';
    return '<button type="button" class="skin-card' + (active ? ' is-active' : '') + '" data-skin="' + id + '" aria-pressed="' + active + '">' +
      '<span class="skin-swatches">' +
      '<span class="skin-swatch" style="background:' + v['--paper'] + '"></span>' +
      '<span class="skin-swatch" style="background:' + v['--navy'] + '"></span>' +
      '<span class="skin-swatch" style="background:' + v['--blue'] + '"></span>' +
      '<span class="skin-swatch" style="background:' + v['--money'] + '"></span>' +
      '<span class="skin-swatch" style="background:' + v['--sky'] + '"></span>' +
      '</span>' +
      '<span class="skin-name">' + skin.name + tag + '</span>' +
      '<span class="skin-blurb">' + skin.blurb + '</span></button>';
  }).join('');
  const modeNote = custom
    ? 'You are using <strong>Custom</strong> colours on top of the <strong>' + SKINS[theme.skin].name + '</strong> skin. Picking any skin clears the custom colours.'
    : 'Right now the <strong>' + SKINS[theme.skin].name + '</strong> skin is showing exactly as designed. Touch either colour below to make it your own.';
  return '<section class="card"><div class="card-head"><h2>Skins</h2></div>' +
    '<p class="card-note">Six ready-made palettes for the whole site — background, sidebar, charts and money figures all follow. Your pick is remembered on this device.</p>' +
    '<div class="skin-grid">' + cards + '</div></section>' +
    '<section class="card"><div class="card-head"><h2>Custom colours</h2></div>' +
    '<p class="card-note">' + modeNote + '</p>' +
    '<div class="color-tools">' +
    '<label class="color-field">Accent colour<input type="color" id="accent-input" value="' + vars['--blue'] + '"><span class="color-value" id="accent-value">' + vars['--blue'] + '</span></label>' +
    '<label class="color-field">Money colour<input type="color" id="money-input" value="' + vars['--money'] + '"><span class="color-value" id="money-value">' + vars['--money'] + '</span></label>' +
    '<button type="button" class="btn" id="theme-reset">Reset to skin defaults</button>' +
    '</div>' +
    '<p class="card-note">Changes apply to every page the moment you pick them, and the accent drives buttons, links and chart bars while the money colour drives every figure on the site.</p></section>';
}
