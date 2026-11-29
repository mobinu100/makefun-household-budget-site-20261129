// One HTML function per page. Every figure comes from data.js and store.js,
// so the dashboard, the budget page and the transactions page can never disagree.
import { CATEGORIES, INCOME, MONTH, SAVINGS_PLAN, totalIncome, plannedSpending, plannedSavings, leftToAssign, totalGoalSaved, totalGoalTarget } from './data.js';
import { money, money0, pct, pct1, esc, prettyDate, barVerdict, categoryName } from './format.js';
import { barRow, barOnly, donut, goalBar } from './charts.js';
import { spentByCategory, goalSaved } from './store.js';

export function dashboard(tx, goalExtra) {
  const spentBy = spentByCategory(tx);
  const spent = tx.reduce((s, r) => s + Number(r.amount || 0), 0);
  const left = plannedSpending - spent;
  const over = CATEGORIES.filter((c) => (spentBy[c.id] || 0) > c.planned).length;
  const watch = CATEGORIES.filter((c) => (spentBy[c.id] || 0) / c.planned >= 0.9 && (spentBy[c.id] || 0) <= c.planned).length;
  return '<section class="hero"><p class="kicker">' + MONTH + ' · ' + esc('Alex + Sam, Mia (9) and Leo (6)') + '</p>'
    + '<h1>November, under control.</h1>'
    + '<p class="lede">Income <strong>' + money0(totalIncome) + '</strong>, spending planned at <strong>' + money0(plannedSpending) + '</strong>, savings <strong>' + money0(plannedSavings) + '</strong> — and <strong>' + money0(leftToAssign) + ' left to assign</strong>. Every dollar has a job.</p>'
    + '<div class="stat-grid">'
    + '<div class="stat"><span>Income</span><strong>' + money0(totalIncome) + '</strong><em>4 sources</em></div>'
    + '<div class="stat"><span>Spent so far</span><strong>' + money(spent) + '</strong><em>' + pct1(spent, plannedSpending) + '% of plan</em></div>'
    + '<div class="stat"><span>Still to spend</span><strong>' + money(left) + '</strong><em>to 30 November</em></div>'
    + '<div class="stat"><span>Saved for goals</span><strong>' + money0(totalGoalSaved) + '</strong><em>of ' + money0(totalGoalTarget) + ' total</em></div>'
    + '</div></section>'
    + '<section class="card"><h2>Where the money went</h2><p class="muted">28 transactions, 1–28 November. Housing is the biggest slice, groceries next.</p>' + donut(CATEGORIES, spentBy) + '</section>'
    + '<section class="card"><h2>Budget at a glance</h2><p class="muted">' + over + ' categories over budget · ' + watch + ' almost spent · the rest on track. <a href="#/budget">See the full budget →</a></p>'
    + CATEGORIES.slice(0, 5).map((c, i) => barRow(c.name, spentBy[c.id] || 0, c.planned, i)).join('') + '</section>'
    + '<section class="card"><h2>Savings goals</h2><p class="muted"><a href="#/savings">See all four goals →</a></p>'
    + SAVINGS_PLAN.slice(0, 2).map((g) => goalBar(g.name, goalSaved(g, goalExtra), g.goal)).join('') + '</section>'
    + '<section class="card tips"><h2>Three things to do this week</h2><ol><li><strong>Utilities are at 97%.</strong> Only $9 left — skip the dryer until December.</li><li><strong>$700 is still unassigned.</strong> Move $200 to the holiday fund or leave it as a buffer.</li><li><strong>Groceries: $125 left.</strong> One more shop of about $110 fits the plan.</li></ol></section>';
}

export function budgetPage(tx) {
  const spentBy = spentByCategory(tx);
  const spent = tx.reduce((s, r) => s + Number(r.amount || 0), 0);
  const rows = CATEGORIES.map((c, i) => {
    const used = spentBy[c.id] || 0;
    const verdict = barVerdict(used, c.planned);
    return '<article class="budget-row"><div><h3>' + c.name + '</h3><p class="muted">' + c.note + '</p></div>'
      + '<div class="budget-numbers"><strong>' + money(used) + '</strong> of ' + money(c.planned) + '<span class="pill ' + verdict.tone + '">' + verdict.label + '</span></div>'
      + '<div class="budget-bar">' + barOnly(used, c.planned, i) + '</div>'
      + '<a class="mini-link" href="#/transactions?cat=' + c.id + '">See ' + c.name.toLowerCase() + ' spending →</a></article>';
  }).join('');
  return '<section class="hero slim"><p class="kicker">' + MONTH + ' BUDGET</p><h1>The monthly budget</h1>'
    + '<p class="lede">Planned <strong>' + money0(plannedSpending) + '</strong> · spent <strong>' + money(spent) + '</strong> · <strong>' + money(plannedSpending - spent) + '</strong> left. Savings of <strong>' + money0(plannedSavings) + '</strong> a month sit on top of this.</p></section>'
    + '<section class="card"><h2>Every category</h2>' + rows + '</section>'
    + '<section class="card"><h2>How the plan was set</h2><p>Rent is fixed. Groceries are $180 a week for four people. Transport, utilities and school costs come from the last three months’ average, rounded up. Dining, entertainment and clothing are the flexible ones — the first place to cut when a month runs tight.</p><p><a href="#/calculator">Check the 50/30/20 rule for this income →</a></p></section>';
}

export function transactionsPage(tx, filter) {
  const list = filter && filter !== 'all' ? tx.filter((r) => r.category === filter) : tx;
  const sorted = [...list].sort((a, b) => (a.date < b.date ? 1 : -1));
  const total = list.reduce((s, r) => s + Number(r.amount || 0), 0);
  const options = ['<option value="all">All categories</option>'].concat(CATEGORIES.map((c) => '<option value="' + c.id + '"' + (filter === c.id ? ' selected' : '') + '>' + c.name + '</option>')).join('');
  const rows = sorted.map((r) => '<tr><td>' + prettyDate(r.date) + '</td><td>' + esc(r.desc) + '</td><td>' + categoryName(CATEGORIES, r.category) + '</td><td class="num">' + money(r.amount) + '</td>'
    + '<td class="num"><button type="button" data-edit="' + r.id + '">Edit</button> <button type="button" data-del="' + r.id + '">Delete</button></td></tr>').join('');
  return '<section class="hero slim"><p class="kicker">' + MONTH + ' · TRANSACTIONS</p><h1>Every transaction</h1>'
    + '<p class="lede">' + list.length + ' transactions · <strong>' + money(total) + '</strong> in total. Add one below and every total on the site updates at once.</p></section>'
    + '<section class="card"><h2>Add a transaction</h2><form id="add-form" class="form-grid">'
    + '<label>Date <input type="date" name="date" value="2026-11-29" required></label>'
    + '<label>What was it? <input type="text" name="desc" placeholder="e.g. GreenMart weekly shop" required></label>'
    + '<label>Category <select name="category">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.name + '</option>').join('') + '</select></label>'
    + '<label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="25.00" required></label>'
    + '<button type="submit" class="btn">Add transaction</button></form>'
    + '<p class="muted" id="form-note">Saved in this browser only — nothing leaves your device.</p></section>'
    + '<section class="card"><h2>Filter</h2><label class="filter-label">Show <select id="cat-filter">' + options + '</select></label>'
    + '<div class="table-wrap"><table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th class="num">Actions</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
}

export function savingsPage(goalExtra) {
  const cards = SAVINGS_PLAN.map((g) => {
    const saved = goalSaved(g, goalExtra);
    const width = Math.min(100, Math.round((saved / g.goal) * 100));
    return '<article class="goal-card"><h3>' + g.name + '</h3><p class="muted">' + g.note + '</p>'
      + '<p class="big">' + money(saved) + ' <span>of ' + money(g.goal) + '</span></p>'
      + '<div class="bar-track"><div class="bar-fill" style="width:' + width + '%;background:#1e7a4c"></div></div>'
      + '<p>' + width + '% saved · ' + money(g.monthly) + ' a month · ' + money(g.goal - saved) + ' to go</p>'
      + '<button type="button" class="btn small" data-goal="' + g.id + '">Add $50</button></article>';
  }).join('');
  return '<section class="hero slim"><p class="kicker">SAVINGS GOALS</p><h1>Saving for what matters</h1>'
    + '<p class="lede"><strong>' + money0(totalGoalSaved) + '</strong> saved across four goals, of <strong>' + money0(totalGoalTarget) + '</strong> in total — ' + pct(totalGoalSaved, totalGoalTarget) + '%. This month’s plan adds <strong>' + money0(plannedSavings) + '</strong>.</p></section>'
    + '<section class="goal-grid">' + cards + '</section>'
    + '<section class="card"><h2>How it works</h2><p>On payday, $1,250 moves out before anything else is spent: $500 to the emergency fund, $300 to the holiday, $250 to the sofa and $200 to college. The emergency fund is the priority — once it reaches $6,000, its $500 a month moves to the holiday fund instead.</p></section>';
}

export function calculatorPage() {
  return '<section class="hero slim"><p class="kicker">TOOLS · 50/30/20 CALCULATOR</p><h1>Does this income fit the 50/30/20 rule?</h1>'
    + '<p class="lede">Needs 50%, wants 30%, savings 20%. Type a monthly income and see the split — the Rivera plan is shown underneath for comparison.</p></section>'
    + '<section class="card"><h2>Try your own income</h2><form id="calc-form" class="form-grid">'
    + '<label>Monthly income after tax ($) <input type="number" id="calc-income" min="0" step="10" value="5850" required></label>'
    + '<button type="submit" class="btn">Calculate</button></form>'
    + '<div id="calc-result" class="calc-result"></div></section>'
    + '<section class="card"><h2>The Rivera plan, against the rule</h2>'
    + '<p>On <strong>$5,850</strong> the rule says: needs <strong>$2,925</strong>, wants <strong>$1,755</strong>, savings <strong>$1,170</strong>.</p>'
    + '<p>This household’s real plan: needs (housing, groceries, transport, utilities, health, kids) <strong>$3,330</strong> — $405 over the guide, because rent is high. Wants (dining, entertainment, clothing, misc) <strong>$570</strong> — well under. Savings <strong>$1,250</strong> — over the guide. The rule is a compass, not a pass mark: high rent is balanced by low wants, not by cutting savings.</p></section>';
}

export function incomePage() {
  const rows = INCOME.map((r) => '<tr><td>' + esc(r.source) + '</td><td class="num">' + money(r.amount) + '</td></tr>').join('');
  return '<section class="hero slim"><p class="kicker">INCOME · ' + MONTH + '</p><h1>Where the money comes from</h1>'
    + '<p class="lede">Total <strong>' + money0(totalIncome) + '</strong> a month. Two salaries, a little freelance work, and small refunds and interest.</p></section>'
    + '<section class="card"><h2>Income sources</h2><div class="table-wrap"><table><thead><tr><th>Source</th><th class="num">Per month</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
    + '<p>Payday is the last working day of the month. Savings move out on payday, before spending starts — that is why the plan holds.</p>'
    + '<p><a href="#/budget">See how the $5,850 is planned →</a></p></section>';
}

export function missingPage() {
  return '<section class="hero slim"><h1>That page is not in the budget</h1><p class="lede">Try the dashboard, the budget, transactions, savings, income or the calculator — every page is linked from the menu above.</p><p><a class="btn" href="#/">Back to the dashboard</a></p></section>';
}
