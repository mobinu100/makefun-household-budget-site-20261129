// Router and wiring: hash routes, one page each, all linked from the menu.
//   #/                 dashboard
//   #/budget           monthly budget by category
//   #/transactions     every transaction, add / edit / delete
//   #/savings          four savings goals
//   #/income           where the money comes from
//   #/calculator       the 50/30/20 calculator
import { totalIncome } from './data.js';
import { money0 } from './format.js';
import { loadTransactions, saveTransactions, loadGoalExtra, saveGoalExtra, addTransaction, removeTransaction, updateTransaction, addToGoal, resetAll } from './store.js';
import { dashboard, budgetPage, transactionsPage, savingsPage, calculatorPage, incomePage, missingPage } from './views.js';

const app = document.getElementById('app');
let transactions = loadTransactions();
let goalExtra = loadGoalExtra();
let editingId = null;

function calcResult(income) {
  const needs = Math.round(income * 0.5);
  const wants = Math.round(income * 0.3);
  const savings = income - needs - wants;
  return '<p class="big">Needs <strong>' + money0(needs) + '</strong> · Wants <strong>' + money0(wants) + '</strong> · Savings <strong>' + money0(savings) + '</strong></p>'
    + '<p>On $' + income.toLocaleString('en-US') + ' a month, keep the essentials under ' + money0(needs) + ', enjoy up to ' + money0(wants) + ', and save at least ' + money0(savings) + '.</p>';
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  const query = new URLSearchParams(path.split('?')[1] || '');
  const route = path.split('?')[0];
  let html = '';
  let title = 'Rivera Budget';
  if (route === '/' || route === '') { html = dashboard(transactions, goalExtra); title = 'Rivera Budget — November 2026'; }
  else if (route === '/budget') { html = budgetPage(transactions); title = 'Monthly budget | Rivera Budget'; }
  else if (route === '/transactions') { html = transactionsPage(transactions, query.get('cat') || 'all'); title = 'Transactions | Rivera Budget'; }
  else if (route === '/savings') { html = savingsPage(goalExtra); title = 'Savings goals | Rivera Budget'; }
  else if (route === '/income') { html = incomePage(); title = 'Income | Rivera Budget'; }
  else if (route === '/calculator') { html = calculatorPage(); title = '50/30/20 calculator | Rivera Budget'; }
  else { html = missingPage(); title = 'Not found | Rivera Budget'; }
  document.title = title;
  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href === '#' + route || (route === '/' && href === '#/'));
  });
  wire(route);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire(route) {
  const form = document.getElementById('add-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const next = { date: String(data.get('date')), desc: String(data.get('desc')).trim(), category: String(data.get('category')), amount: Number(data.get('amount')) };
      if (!next.desc || !(next.amount > 0)) return;
      if (editingId) { transactions = updateTransaction(transactions, editingId, next); editingId = null; }
      else transactions = addTransaction(transactions, next);
      saveTransactions(transactions);
      render();
      const note = document.getElementById('form-note');
      if (note) note.textContent = 'Saved — totals everywhere now include it.';
    });
  }
  const filter = document.getElementById('cat-filter');
  if (filter) {
    filter.addEventListener('change', () => {
      location.hash = filter.value === 'all' ? '#/transactions' : '#/transactions?cat=' + filter.value;
    });
  }
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      transactions = removeTransaction(transactions, btn.getAttribute('data-del'));
      saveTransactions(transactions);
      render();
    });
  });
  document.querySelectorAll('[data-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const row = transactions.find((r) => r.id === btn.getAttribute('data-edit'));
      if (!row) return;
      editingId = row.id;
      const f = document.getElementById('add-form');
      if (!f) return;
      f.date.value = row.date; f.desc.value = row.desc; f.category.value = row.category; f.amount.value = row.amount;
      f.scrollIntoView({ behavior: 'smooth' });
      const note = document.getElementById('form-note');
      if (note) note.textContent = 'Editing “' + row.desc + '” — change the fields and press Add transaction to save.';
    });
  });
  document.querySelectorAll('[data-goal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goalExtra = addToGoal(goalExtra, btn.getAttribute('data-goal'), 50);
      saveGoalExtra(goalExtra);
      render();
    });
  });
  const calc = document.getElementById('calc-form');
  if (calc) {
    const result = document.getElementById('calc-result');
    const run = () => {
      const income = Number(document.getElementById('calc-income').value) || 0;
      result.innerHTML = calcResult(income);
    };
    calc.addEventListener('submit', (event) => { event.preventDefault(); run(); });
    run();
  }
  const reset = document.getElementById('reset-data');
  if (reset) reset.addEventListener('click', () => { const fresh = resetAll(); transactions = fresh.transactions; goalExtra = fresh.goals; render(); });
}

window.addEventListener('hashchange', render);
render();

// Exposed for the screenshot script and for testing: true once a page is on screen.
window.__riveraBudget = {
  income: totalIncome,
  transactionCount: () => transactions.length,
  spent: () => transactions.reduce((s, r) => s + Number(r.amount || 0), 0),
};
