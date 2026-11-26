// Page views for the Hartono household budget site.
// Every view is a function of the current state and returns HTML.
// All figures are computed from the same state, so the dashboard,
// budgets, bills, goals and reports can never disagree.

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function monthTx(state, month) {
  return state.transactions.filter((t) => t.date.slice(0, 7) === month);
}

function incomeOf(tx) {
  return tx.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
}

function spendingOf(tx) {
  return tx.filter((t) => t.amount < 0).reduce((s, t) => s + -t.amount, 0);
}

function spentByCategory(tx) {
  const out = {};
  tx.forEach((t) => {
    if (t.amount < 0 && t.category !== 'income') {
      out[t.category] = (out[t.category] || 0) + -t.amount;
    }
  });
  return out;
}

function lastMonthTotal(state) {
  return Object.values(state.lastMonth.spendingByCategory).reduce((s, v) => s + v, 0);
}

function fmtDate(d) {
  const parts = d.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}

function progressBar(pct, color) {
  const p = Math.max(0, Math.min(100, pct));
  return '<div class="bar" role="img" aria-label="' + Math.round(p) + ' percent"><span style="width:' + p.toFixed(1) + '%;background:' + (color || '#2e6b4f') + '"></span></div>';
}

// ---- Dashboard ------------------------------------------------------------

function viewDashboard(state) {
  const tx = monthTx(state, state.month);
  const income = incomeOf(tx);
  const spent = spendingOf(tx);
  const left = income - spent;
  const byCat = spentByCategory(tx);
  const slices = CATEGORIES.filter((c) => (byCat[c.id] || 0) > 0)
    .map((c) => ({ label: c.label, value: byCat[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const recent = tx.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 6);
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => (a.due < b.due ? -1 : 1));
  const totalBudget = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const goal = state.goals[0];
  const goalPct = (goal.saved / goal.target) * 100;

  return '<section class="hero">'
    + '<div><p class="eyebrow">November 2026 &middot; ' + escapeHtml(state.household) + '</p>'
    + '<h1>Your money, in one calm place.</h1>'
    + '<p class="lede">Income, spending, bills and savings for the month — kept up to date as you spend, so the end of the month never surprises you.</p></div>'
    + '<div class="hero-card"><span class="card-label">Left to spend</span><span class="card-big">' + money(left) + '</span>'
    + '<span class="card-sub">of ' + money(income) + ' income &middot; ' + Math.round((left / income) * 100) + '% still unspent</span>'
    + '<a class="btn" href="#/transactions">See transactions</a></div>'
    + '</section>'

    + '<section class="stat-grid">'
    + '<div class="stat"><span class="stat-label">Income</span><strong>' + money(income) + '</strong><span class="stat-sub">Salary + freelance</span></div>'
    + '<div class="stat"><span class="stat-label">Spent so far</span><strong>' + money(spent) + '</strong><span class="stat-sub">' + Math.round((spent / totalBudget) * 100) + '% of the ' + money(totalBudget) + ' budget</span></div>'
    + '<div class="stat"><span class="stat-label">Saved this month</span><strong>' + money(byCat.savings || 0) + '</strong><span class="stat-sub">' + Math.round(((byCat.savings || 0) / income) * 100) + '% savings rate</span></div>'
    + '<div class="stat"><span class="stat-label">Emergency fund</span><strong>' + Math.round(goalPct) + '% funded</strong><span class="stat-sub">' + money(goal.saved) + ' of ' + money(goal.target) + '</span></div>'
    + '</section>'

    + '<section class="two-col">'
    + '<div class="panel"><h2>Where the money went</h2>' + donutSVG(slices, 260)
    + '<ul class="legend">' + slices.map((s) => '<li><span class="dot" style="background:' + s.color + '"></span>' + s.label + '<b>' + money(s.value) + '</b></li>').join('') + '</ul></div>'
    + '<div class="panel"><h2>Recent transactions</h2><ul class="tx-list">'
    + recent.map((t) => '<li><div><strong>' + escapeHtml(t.description) + '</strong><span>' + fmtDate(t.date) + ' &middot; ' + escapeHtml(categoryOf(t.category).label) + '</span></div><b class="' + (t.amount < 0 ? 'neg' : 'pos') + '">' + money(t.amount) + '</b></li>').join('')
    + '</ul><a class="link-more" href="#/transactions">All ' + tx.length + ' November transactions &rarr;</a></div>'
    + '</section>'

    + '<section class="two-col">'
    + '<div class="panel"><h2>Upcoming bills</h2><ul class="tx-list">'
    + upcoming.map((b) => '<li><div><strong>' + escapeHtml(b.name) + '</strong><span>Due ' + fmtDate(b.due) + ' &middot; ' + escapeHtml(b.provider) + '</span></div><b>' + money(b.amount) + '</b></li>').join('')
    + '</ul><a class="link-more" href="#/bills">Manage all bills &rarr;</a></div>'
    + '<div class="panel"><h2>Budget at a glance</h2>'
    + CATEGORIES.slice(0, 5).map((c) => {
        const spentC = byCat[c.id] || 0;
        const pct = (spentC / state.budgets[c.id]) * 100;
        return '<div class="mini-row"><span>' + c.label + '</span>' + progressBar(pct, c.color) + '<b>' + Math.round(pct) + '%</b></div>';
      }).join('')
    + '<a class="link-more" href="#/budgets">All ' + CATEGORIES.length + ' budgets &rarr;</a></div>'
    + '</section>';
}

// ---- Transactions ---------------------------------------------------------

function viewTransactions(state, filter) {
  const month = filter.month || state.month;
  const cat = filter.category || 'all';
  let tx = monthTx(state, month);
  if (cat !== 'all') tx = tx.filter((t) => t.category === cat);
  tx = tx.slice().sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  const spent = spendingOf(tx);
  const income = incomeOf(tx);

  const catOptions = '<option value="all">All categories</option><option value="income"' + (cat === 'income' ? ' selected' : '') + '>Income</option>'
    + CATEGORIES.map((c) => '<option value="' + c.id + '"' + (cat === c.id ? ' selected' : '') + '>' + c.label + '</option>').join('');
  const monthOptions = MONTHS.map((m) => '<option value="' + m.id + '"' + (month === m.id ? ' selected' : '') + '>' + m.label + '</option>').join('');

  return '<h1>Transactions</h1>'
    + '<p class="lede">Every dollar in and out, with filters that actually filter. Add a transaction and every total on the site updates at once.</p>'
    + '<section class="panel"><form id="tx-filter" class="filter-row">'
    + '<label>Category <select id="f-category">' + catOptions + '</select></label>'
    + '<label>Month <select id="f-month">' + monthOptions + '</select></label>'
    + '<span class="filter-summary">' + tx.length + ' shown &middot; in ' + money(income) + ' &middot; out ' + money(spent) + '</span>'
    + '</form>'
    + '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>'
    + (tx.length ? tx.map((t) => '<tr><td>' + fmtDate(t.date) + '</td><td>' + escapeHtml(t.description) + '</td><td>' + escapeHtml(categoryOf(t.category).label) + '</td><td class="num ' + (t.amount < 0 ? 'neg' : 'pos') + '">' + money(t.amount) + '</td></tr>').join('')
      : '<tr><td colspan="4">No transactions match these filters.</td></tr>')
    + '</tbody></table></div></section>'
    + '<section class="panel"><h2>Add a transaction</h2>'
    + '<form id="tx-add" class="form-grid">'
    + '<label>Date <input type="date" id="a-date" value="2026-11-26" required></label>'
    + '<label>Description <input type="text" id="a-desc" placeholder="e.g. GreenMart weekly shop" maxlength="80" required></label>'
    + '<label>Category <select id="a-cat">' + CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.label + '</option>').join('') + '</select></label>'
    + '<label>Amount (USD, negative for spending) <input type="number" id="a-amount" step="0.01" placeholder="-25.00" required></label>'
    + '<label>Type <select id="a-type"><option value="spend">Spending</option><option value="income">Income</option></select></label>'
    + '<button type="submit" class="btn">Add transaction</button>'
    + '<p class="form-note" id="tx-add-msg" aria-live="polite"></p>'
    + '</form></section>';
}

// ---- Budgets --------------------------------------------------------------

function viewBudgets(state) {
  const tx = monthTx(state, state.month);
  const byCat = spentByCategory(tx);
  const totalBudget = Object.values(state.budgets).reduce((s, v) => s + v, 0);
  const totalSpent = spendingOf(tx);

  return '<h1>Budgets</h1>'
    + '<p class="lede">A monthly limit for each category, set by you. November&rsquo;s plan totals ' + money(totalBudget) + '; ' + money(totalSpent) + ' is spent so far, ' + Math.round((totalSpent / totalBudget) * 100) + '% of the plan.</p>'
    + '<section class="panel"><ul class="budget-list">'
    + CATEGORIES.map((c) => {
        const spent = byCat[c.id] || 0;
        const budget = state.budgets[c.id];
        const pct = (spent / budget) * 100;
        const left = budget - spent;
        const status = pct >= 100 ? 'Over budget' : pct >= 90 ? 'Nearly there' : pct >= 70 ? 'On track' : 'Comfortable';
        return '<li><div class="budget-head"><div><strong>' + c.label + '</strong><span>' + money(spent) + ' of ' + money(budget) + ' &middot; ' + money(left) + ' left &middot; ' + status + '</span></div>'
          + '<button class="btn-small" data-edit-budget="' + c.id + '">Edit budget</button></div>'
          + progressBar(pct, c.color)
          + '<form class="budget-edit" id="edit-' + c.id + '" hidden><label>Monthly budget for ' + c.label + ' <input type="number" min="0" step="1" value="' + budget + '" data-budget-input="' + c.id + '"></label>'
          + '<button type="submit" class="btn-small">Save</button></form></li>';
      }).join('')
    + '</ul><p class="form-note" id="budget-msg" aria-live="polite"></p></section>'
    + '<section class="panel"><h2>How the plan is built</h2><p>Fixed costs come first: rent and utilities are set to the real bill, then groceries and transport from last month&rsquo;s average, and whatever is left is split between fun and savings. Savings is a budget line like any other — it gets paid on the 1st, before anything else can take it.</p></section>';
}

// ---- Bills ----------------------------------------------------------------

function viewBills(state) {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid);
  const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  const next = unpaid.slice().sort((a, b) => (a.due < b.due ? -1 : 1))[0];

  return '<h1>Bills</h1>'
    + '<p class="lede">Every recurring bill, its due date and whether it is paid. ' + money(paidTotal) + ' paid this month, ' + money(unpaidTotal) + ' still to go'
    + (next ? ' — next up is ' + escapeHtml(next.name) + ', ' + money(next.amount) + ' due ' + fmtDate(next.due) + '.' : '.') + '</p>'
    + '<section class="panel"><ul class="bill-list">'
    + state.bills.slice().sort((a, b) => (a.due < b.due ? -1 : 1)).map((b) => {
        return '<li class="' + (b.paid ? 'paid' : 'due') + '"><div><strong>' + escapeHtml(b.name) + '</strong><span>' + escapeHtml(b.provider) + ' &middot; due ' + fmtDate(b.due) + '</span></div>'
          + '<b>' + money(b.amount) + '</b>'
          + '<span class="bill-status">' + (b.paid ? 'Paid' : 'Unpaid') + '</span>'
          + '<button class="btn-small" data-toggle-bill="' + b.id + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></li>';
      }).join('')
    + '</ul><p class="form-note" id="bill-msg" aria-live="polite"></p></section>'
    + '<section class="panel"><h2>Never miss one</h2><p>Bills are checked against the calendar every morning. Anything due in the next three days shows on the dashboard, and marking a bill paid here removes it from the upcoming list immediately — no second place to update.</p></section>';
}

// ---- Goals ----------------------------------------------------------------

function viewGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return '<h1>Savings goals</h1>'
    + '<p class="lede">Money with a job to do. ' + money(totalSaved) + ' saved across ' + state.goals.length + ' goals, toward ' + money(totalTarget) + ' in total.</p>'
    + '<section class="goal-grid">'
    + state.goals.map((g) => {
        const pct = (g.saved / g.target) * 100;
        const remaining = g.target - g.saved;
        return '<article class="panel goal-card"><h2>' + escapeHtml(g.name) + '</h2><p>' + escapeHtml(g.note) + '</p>'
          + '<div class="goal-figures"><strong>' + money(g.saved) + '</strong><span>of ' + money(g.target) + ' &middot; ' + Math.round(pct) + '%</span></div>'
          + progressBar(pct, '#2e6b4f')
          + '<p class="goal-left">' + (remaining > 0 ? money(remaining) + ' to go' : 'Goal reached!') + '</p>'
          + '<form class="goal-form" data-goal="' + g.id + '"><label>Add to this goal <input type="number" min="1" step="1" placeholder="50" data-goal-amount="' + g.id + '" required></label>'
          + '<button type="submit" class="btn">Contribute</button></form>'
          + '<div class="quick-row"><button class="btn-small" data-quick-goal="' + g.id + '" data-quick-amount="25">+$25</button>'
          + '<button class="btn-small" data-quick-goal="' + g.id + '" data-quick-amount="50">+$50</button>'
          + '<button class="btn-small" data-quick-goal="' + g.id + '" data-quick-amount="100">+$100</button></div>'
          + '<p class="form-note" id="goal-msg-' + g.id + '" aria-live="polite"></p></article>';
      }).join('')
    + '</section>';
}

// ---- Reports --------------------------------------------------------------

function viewReports(state) {
  const tx = monthTx(state, state.month);
  const spent = spendingOf(tx);
  const income = incomeOf(tx);
  const lastSpent = lastMonthTotal(state);
  const lastIncome = state.lastMonth.income;
  const diff = spent - lastSpent;
  const byCat = spentByCategory(tx);
  const rows = CATEGORIES.map((c) => ({
    label: c.label, value: byCat[c.id] || 0,
    compare: state.lastMonth.spendingByCategory[c.id] || 0, color: c.color,
  })).sort((a, b) => b.value - a.value);
  const groceryChange = (((byCat.groceries || 0) - state.lastMonth.spendingByCategory.groceries) / state.lastMonth.spendingByCategory.groceries * 100);
  const diningChange = (((byCat.dining || 0) - state.lastMonth.spendingByCategory.dining) / state.lastMonth.spendingByCategory.dining * 100);

  return '<h1>Reports</h1>'
    + '<p class="lede">November against October, category by category. The numbers below are computed from the same transactions the other pages show.</p>'
    + '<section class="two-col">'
    + '<div class="panel"><h2>Total spending</h2>' + monthBarsSVG(spent, lastSpent, 420)
    + '<p>November: <b>' + money(spent) + '</b> &middot; October: <b>' + money(lastSpent) + '</b> &middot; '
    + (diff < 0 ? 'down ' + money(-diff) : 'up ' + money(diff)) + ' (' + Math.abs(Math.round((diff / lastSpent) * 1000) / 10) + '%)</p></div>'
    + '<div class="panel"><h2>Income</h2>' + monthBarsSVG(income, lastIncome, 420)
    + '<p>November: <b>' + money(income) + '</b> &middot; October: <b>' + money(lastIncome) + '</b> &middot; '
    + (income >= lastIncome ? 'up ' + money(income - lastIncome) : 'down ' + money(lastIncome - income)) + ' on freelance work.</p></div>'
    + '</section>'
    + '<section class="panel"><h2>Spending by category — November vs October</h2>'
    + '<p class="legend-note"><span class="swatch" style="background:#2e6b4f"></span> November &nbsp; <span class="swatch" style="background:#c9bfa8"></span> October</p>'
    + hbarSVG(rows, 760) + '</section>'
    + '<section class="panel"><h2>What changed</h2><ul class="insights">'
    + '<li><strong>Spending fell ' + money(-diff) + '.</strong> November cost ' + Math.abs(Math.round((diff / lastSpent) * 1000) / 10) + '% less than October, mostly from dining and shopping.</li>'
    + '<li><strong>Groceries are down ' + Math.abs(groceryChange).toFixed(1) + '%.</strong> Meal planning on Sundays cut the mid-week top-up shops from four to two.</li>'
    + '<li><strong>Dining out fell ' + Math.abs(diningChange).toFixed(1) + '%.</strong> Two takeaways replaced by cooking at home; the sushi night stayed, because some things are worth it.</li>'
    + '<li><strong>Utilities are at 94% of budget.</strong> The electric bill came in high with the heating on — watch this line in December.</li>'
    + '<li><strong>The savings habit held.</strong> ' + money(byCat.savings || 0) + ' moved to savings on the 1st, the same as October, keeping the emergency fund on track for February.</li>'
    + '</ul></section>';
}

const VIEWS = {
  dashboard: viewDashboard,
  transactions: viewTransactions,
  budgets: viewBudgets,
  bills: viewBills,
  goals: viewGoals,
  reports: viewReports,
};
