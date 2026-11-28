// Router and interactions: renders the page for the current hash route,
// wires the transaction form, search and filters, goal contribution buttons
// and the budget group filter. Re-renders after every change so all pages
// stay in agreement with the store.

import { totals, addTransaction, deleteTransaction, contributeToGoal, resetToSeed, money } from './store.js';
import { dashboardView, budgetView, transactionsView, goalsView, summaryView, appearanceView } from './views.js';
import { initTheme, setSkin, setCustomColor, resetCustomColors } from './theme.js';

const app = document.getElementById('app');
const title = document.getElementById('page-title');
const subtitle = document.getElementById('page-subtitle');

const ROUTES = {
  '/': { nav: 'dashboard', title: 'November 2026 — at a glance', subtitle: 'The Miller household · two adults, two kids, one very loved dog', view: dashboardView },
  '/budget': { nav: 'budget', title: 'Budget plan', subtitle: 'What November was allowed to cost, category by category', view: budgetView },
  '/transactions': { nav: 'transactions', title: 'Transactions', subtitle: 'Every dollar in and out, 1–28 November 2026', view: transactionsView },
  '/goals': { nav: 'goals', title: 'Savings goals', subtitle: 'What the money left over is for', view: goalsView },
  '/summary': { nav: 'summary', title: 'Monthly summary', subtitle: 'November in full, and the five months before it', view: summaryView },
  '/appearance': { nav: 'appearance', title: 'Appearance', subtitle: 'Skins and colours — make the ledger yours', view: appearanceView },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = ROUTES[currentRoute()];
  title.textContent = route.title;
  subtitle.textContent = route.subtitle;
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('data-nav') === route.nav);
  });
  app.innerHTML = route.view();
  document.getElementById('side-remaining').textContent = money(totals().remaining);
  if (currentRoute() === '/transactions') wireTransactions();
  if (currentRoute() === '/appearance') wireAppearance();
}

// Appearance page: the two colour inputs apply live (and switch the
// theme to Custom on top of the current skin); reset clears them back
// to the skin's own colours. Skin cards are handled by the delegated
// click handler below via their data-skin attribute.
function wireAppearance() {
  const accent = document.getElementById('accent-input');
  const moneyInput = document.getElementById('money-input');
  accent.addEventListener('input', () => {
    setCustomColor('accent', accent.value);
    document.getElementById('accent-value').textContent = accent.value;
  });
  moneyInput.addEventListener('input', () => {
    setCustomColor('money', moneyInput.value);
    document.getElementById('money-value').textContent = moneyInput.value;
  });
  document.getElementById('theme-reset').addEventListener('click', () => {
    resetCustomColors();
    render();
  });
}

function refreshTransactionList() {
  const search = (document.getElementById('tx-search').value || '').toLowerCase();
  const filter = document.getElementById('tx-filter').value;
  let visible = 0;
  document.querySelectorAll('#tx-body tr').forEach((row) => {
    const matchesText = row.textContent.toLowerCase().includes(search);
    const matchesCat = filter === 'all' || row.getAttribute('data-cat') === filter;
    const show = matchesText && matchesCat;
    row.hidden = !show;
    if (show) visible += 1;
  });
  document.getElementById('tx-count').textContent = visible + ' shown';
  document.getElementById('tx-empty').hidden = visible !== 0;
}

function wireTransactions() {
  const form = document.getElementById('tx-form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const amount = Math.abs(Math.round(Number(data.get('amount'))));
    const note = String(data.get('note') || '').trim();
    if (!amount || !note) return;
    addTransaction({
      date: String(data.get('date')),
      note,
      category: String(data.get('category')),
      amount: data.get('kind') === 'income' ? amount : -amount,
    });
    render();
    const noteEl = document.getElementById('tx-form-note');
    if (noteEl) noteEl.textContent = 'Added “' + note + '”. The dashboard, budget plan and summary now include it.';
  });
  document.getElementById('tx-reset').addEventListener('click', () => {
    resetToSeed();
    render();
  });
  document.getElementById('tx-search').addEventListener('input', refreshTransactionList);
  document.getElementById('tx-filter').addEventListener('change', refreshTransactionList);
  refreshTransactionList();
}

// One delegated click handler for the whole app: delete buttons, goal
// contributions and budget group filter chips.
document.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.hasAttribute('data-del')) {
    deleteTransaction(target.getAttribute('data-del'));
    render();
  }
  if (target.hasAttribute('data-goal-add')) {
    contributeToGoal(target.getAttribute('data-goal-add'), Number(target.getAttribute('data-amount')));
    render();
  }
  if (target.hasAttribute('data-skin')) {
    setSkin(target.getAttribute('data-skin'));
    render();
  }
  if (target.hasAttribute('data-group')) {
    const group = target.getAttribute('data-group');
    document.querySelectorAll('[data-group]').forEach((chip) => chip.classList.toggle('is-active', chip === target));
    document.querySelectorAll('[data-group-row]').forEach((row) => {
      row.hidden = group !== 'All' && row.getAttribute('data-group-row') !== group;
    });
  }
});

window.addEventListener('hashchange', render);
initTheme();
render();
