// App shell: state, persistence and the hash router.
// State lives in localStorage under one key, seeded from data.js on
// first visit; every control below writes back through saveState()
// and re-renders, so the site always shows its own stored truth.

const STORE_KEY = 'hartono-budget-v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) && parsed.budgets && parsed.bills && parsed.goals) {
        return parsed;
      }
    }
  } catch (e) { /* corrupted storage: fall through to the seed */ }
  return JSON.parse(JSON.stringify(SEED));
}

let state = loadState();

function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage full or blocked */ }
}

function resetState() {
  state = JSON.parse(JSON.stringify(SEED));
  saveState();
}

const ROUTES = [
  { hash: '#/', name: 'Dashboard', view: 'dashboard' },
  { hash: '#/transactions', name: 'Transactions', view: 'transactions' },
  { hash: '#/budgets', name: 'Budgets', view: 'budgets' },
  { hash: '#/bills', name: 'Bills', view: 'bills' },
  { hash: '#/goals', name: 'Goals', view: 'goals' },
  { hash: '#/reports', name: 'Reports', view: 'reports' },
];

let txFilter = { category: 'all', month: '2026-11' };

function currentRoute() {
  const hash = location.hash || '#/';
  return ROUTES.find((r) => r.hash === hash) || ROUTES[0];
}

function render() {
  const route = currentRoute();
  const main = document.getElementById('main');
  main.innerHTML = VIEWS[route.view](state, txFilter);
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route.hash);
    if (a.getAttribute('href') === route.hash) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  document.title = route.name + ' — Hartono Household Budget';
  wirePage(route.view);
}

function wirePage(view) {
  if (view === 'transactions') {
    const fCat = document.getElementById('f-category');
    const fMonth = document.getElementById('f-month');
    if (fCat) fCat.addEventListener('change', () => { txFilter.category = fCat.value; render(); });
    if (fMonth) fMonth.addEventListener('change', () => { txFilter.month = fMonth.value; render(); });
    const form = document.getElementById('tx-add');
    if (form) form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const date = document.getElementById('a-date').value;
      const desc = document.getElementById('a-desc').value.trim();
      const cat = document.getElementById('a-cat').value;
      const rawAmount = Number(document.getElementById('a-amount').value);
      const type = document.getElementById('a-type').value;
      const msg = document.getElementById('tx-add-msg');
      if (!date || !desc || !isFinite(rawAmount) || rawAmount === 0) {
        msg.textContent = 'Please fill in a date, a description and a non-zero amount.';
        return;
      }
      const amount = type === 'income' ? Math.abs(rawAmount) : -Math.abs(rawAmount);
      const category = type === 'income' ? 'income' : cat;
      state.transactions.push({
        id: 'u' + Date.now().toString(36),
        date, description: desc, category, amount: Math.round(amount * 100) / 100,
      });
      saveState();
      txFilter.month = date.slice(0, 7);
      txFilter.category = 'all';
      render();
      const after = document.getElementById('tx-add-msg');
      if (after) after.textContent = 'Added: ' + desc + ' (' + money(amount) + '). Totals updated everywhere.';
    });
  }

  if (view === 'budgets') {
    document.querySelectorAll('[data-edit-budget]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const form = document.getElementById('edit-' + btn.getAttribute('data-edit-budget'));
        if (form) form.hidden = !form.hidden;
      });
    });
    document.querySelectorAll('.budget-edit').forEach((form) => {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const input = form.querySelector('input');
        const id = input.getAttribute('data-budget-input');
        const value = Number(input.value);
        const msg = document.getElementById('budget-msg');
        if (!isFinite(value) || value < 0) {
          msg.textContent = 'Please enter a budget of $0 or more.';
          return;
        }
        state.budgets[id] = Math.round(value);
        saveState();
        render();
        const after = document.getElementById('budget-msg');
        if (after) after.textContent = categoryOf(id).label + ' budget set to ' + money(state.budgets[id]) + ' per month.';
      });
    });
  }

  if (view === 'bills') {
    document.querySelectorAll('[data-toggle-bill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const bill = state.bills.find((b) => b.id === btn.getAttribute('data-toggle-bill'));
        if (!bill) return;
        bill.paid = !bill.paid;
        saveState();
        render();
        const msg = document.getElementById('bill-msg');
        if (msg) msg.textContent = bill.name + ' marked as ' + (bill.paid ? 'paid' : 'unpaid') + '.';
      });
    });
  }

  if (view === 'goals') {
    document.querySelectorAll('.goal-form').forEach((form) => {
      form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const id = form.getAttribute('data-goal');
        const input = form.querySelector('[data-goal-amount]');
        contribute(id, Number(input.value));
      });
    });
    document.querySelectorAll('[data-quick-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        contribute(btn.getAttribute('data-quick-goal'), Number(btn.getAttribute('data-quick-amount')));
      });
    });
  }
}

function contribute(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  const msg = document.getElementById('goal-msg-' + id);
  if (!goal || !isFinite(amount) || amount <= 0) {
    if (msg) msg.textContent = 'Please enter an amount over $0.';
    return;
  }
  goal.saved = Math.round((goal.saved + amount) * 100) / 100;
  saveState();
  render();
  const after = document.getElementById('goal-msg-' + id);
  if (after) after.textContent = money(amount) + ' added to ' + goal.name + '. ' + money(goal.saved) + ' of ' + money(goal.target) + ' saved.';
}

window.addEventListener('hashchange', render);
document.addEventListener('DOMContentLoaded', render);
