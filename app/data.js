// Seed data for the Hartono household budget, November 2026.
// All figures are fictional and internally consistent: every page of the
// site derives its totals from these same transactions, budgets, bills
// and goals, so no number on any page can disagree with another.

const CATEGORIES = [
  { id: 'housing',      label: 'Housing',       color: '#2e6b4f', budget: 1450 },
  { id: 'groceries',    label: 'Groceries',     color: '#7a9e3f', budget: 700 },
  { id: 'dining',       label: 'Dining Out',    color: '#d97706', budget: 220 },
  { id: 'transport',    label: 'Transport',     color: '#2563eb', budget: 180 },
  { id: 'utilities',    label: 'Utilities',     color: '#0891b2', budget: 240 },
  { id: 'entertainment',label: 'Entertainment', color: '#9333ea', budget: 150 },
  { id: 'health',       label: 'Health',        color: '#db2777', budget: 200 },
  { id: 'shopping',     label: 'Shopping',      color: '#b45309', budget: 250 },
  { id: 'kids',         label: 'Kids & School', color: '#0d9488', budget: 300 },
  { id: 'savings',      label: 'Savings',       color: '#1e40af', budget: 800 },
  { id: 'misc',         label: 'Miscellaneous', color: '#64748b', budget: 120 },
];

const MONTHS = [
  { id: '2026-10', label: 'October 2026' },
  { id: '2026-11', label: 'November 2026' },
];

const SEED = {
  household: 'The Hartono Household',
  month: '2026-11',
  currency: 'USD',
  transactions: [
    // November 2026 income
    { id: 't01', date: '2026-11-01', description: 'Salary — Maya Hartono', category: 'income', amount: 4800.00 },
    { id: 't02', date: '2026-11-14', description: 'Freelance design work', category: 'income', amount: 650.00 },
    // November 2026 spending
    { id: 't03', date: '2026-11-01', description: 'Monthly rent', category: 'housing', amount: -1450.00 },
    { id: 't04', date: '2026-11-01', description: 'Transfer to emergency fund', category: 'savings', amount: -800.00 },
    { id: 't05', date: '2026-11-02', description: 'GreenMart weekly shop', category: 'groceries', amount: -86.40 },
    { id: 't06', date: '2026-11-03', description: 'Noodle House dinner', category: 'dining', amount: -38.50 },
    { id: 't07', date: '2026-11-04', description: 'Fuel — Shell station', category: 'transport', amount: -42.00 },
    { id: 't08', date: '2026-11-05', description: 'City Power electricity', category: 'utilities', amount: -118.00 },
    { id: 't09', date: '2026-11-06', description: 'GreenMart weekly shop', category: 'groceries', amount: -54.20 },
    { id: 't10', date: '2026-11-06', description: 'Winter coats — kids', category: 'shopping', amount: -89.00 },
    { id: 't11', date: '2026-11-07', description: 'Streaming subscription', category: 'entertainment', amount: -15.99 },
    { id: 't12', date: '2026-11-08', description: 'Pharmacy — vitamins', category: 'health', amount: -45.00 },
    { id: 't13', date: '2026-11-09', description: 'GreenMart weekly shop', category: 'groceries', amount: -112.75 },
    { id: 't14', date: '2026-11-09', description: 'School term fees', category: 'kids', amount: -120.00 },
    { id: 't15', date: '2026-11-10', description: 'Lunch with friends', category: 'dining', amount: -24.00 },
    { id: 't16', date: '2026-11-11', description: 'Fuel — Shell station', category: 'transport', amount: -35.00 },
    { id: 't17', date: '2026-11-12', description: 'Broadband internet', category: 'utilities', amount: -65.00 },
    { id: 't18', date: '2026-11-13', description: 'GreenMart weekly shop', category: 'groceries', amount: -47.90 },
    { id: 't19', date: '2026-11-13', description: 'Birthday gift for neighbour', category: 'misc', amount: -22.00 },
    { id: 't20', date: '2026-11-14', description: 'Cinema — family night', category: 'entertainment', amount: -28.00 },
    { id: 't21', date: '2026-11-15', description: 'Sushi night', category: 'dining', amount: -52.75 },
    { id: 't22', date: '2026-11-16', description: 'Water bill', category: 'utilities', amount: -42.00 },
    { id: 't23', date: '2026-11-17', description: 'GreenMart weekly shop', category: 'groceries', amount: -98.30 },
    { id: 't24', date: '2026-11-17', description: 'Art supplies — school', category: 'kids', amount: -36.00 },
    { id: 't25', date: '2026-11-18', description: 'Monthly transit pass', category: 'transport', amount: -28.50 },
    { id: 't26', date: '2026-11-19', description: 'Dentist check-up', category: 'health', amount: -60.00 },
    { id: 't27', date: '2026-11-20', description: 'Bookshop — two novels', category: 'entertainment', amount: -19.50 },
    { id: 't28', date: '2026-11-21', description: 'GreenMart weekly shop', category: 'groceries', amount: -63.55 },
    { id: 't29', date: '2026-11-21', description: 'Home goods — new curtains', category: 'shopping', amount: -42.50 },
    { id: 't30', date: '2026-11-22', description: 'Sunday brunch', category: 'dining', amount: -31.40 },
    { id: 't31', date: '2026-11-23', description: 'Stationery and printing', category: 'misc', amount: -18.75 },
    { id: 't32', date: '2026-11-24', description: 'Parking — city centre', category: 'transport', amount: -19.80 },
    { id: 't33', date: '2026-11-25', description: 'GreenMart weekly shop', category: 'groceries', amount: -71.10 },
    // October 2026 — kept so the month filter has real history to show.
    // These sum exactly to lastMonth.spendingByCategory below.
    { id: 'o01', date: '2026-10-01', description: 'Salary — Maya Hartono', category: 'income', amount: 4800.00 },
    { id: 'o02', date: '2026-10-01', description: 'Monthly rent', category: 'housing', amount: -1450.00 },
    { id: 'o03', date: '2026-10-01', description: 'Transfer to emergency fund', category: 'savings', amount: -800.00 },
    { id: 'o04', date: '2026-10-03', description: 'GreenMart weekly shop', category: 'groceries', amount: -210.50 },
    { id: 'o05', date: '2026-10-05', description: 'Fuel — Shell station', category: 'transport', amount: -48.00 },
    { id: 'o06', date: '2026-10-06', description: 'Takeaway — Thai', category: 'dining', amount: -64.25 },
    { id: 'o07', date: '2026-10-07', description: 'City Power electricity', category: 'utilities', amount: -121.50 },
    { id: 'o08', date: '2026-10-08', description: 'Autumn clothes — kids', category: 'shopping', amount: -132.40 },
    { id: 'o09', date: '2026-10-09', description: 'Streaming subscription', category: 'entertainment', amount: -15.99 },
    { id: 'o10', date: '2026-10-10', description: 'GreenMart weekly shop', category: 'groceries', amount: -186.20 },
    { id: 'o11', date: '2026-10-11', description: 'Pharmacy — cold medicine', category: 'health', amount: -74.00 },
    { id: 'o12', date: '2026-10-12', description: 'Fuel — Shell station', category: 'transport', amount: -52.10 },
    { id: 'o13', date: '2026-10-13', description: 'Broadband internet', category: 'utilities', amount: -68.00 },
    { id: 'o14', date: '2026-10-14', description: 'School trip — museum', category: 'kids', amount: -141.00 },
    { id: 'o15', date: '2026-10-15', description: 'Freelance design work', category: 'income', amount: 500.00 },
    { id: 'o16', date: '2026-10-16', description: 'Cinema — family night', category: 'entertainment', amount: -42.00 },
    { id: 'o17', date: '2026-10-17', description: 'GreenMart weekly shop', category: 'groceries', amount: -124.30 },
    { id: 'o18', date: '2026-10-18', description: 'Hardware store bits', category: 'misc', amount: -33.40 },
    { id: 'o19', date: '2026-10-19', description: 'Birthday dinner out', category: 'dining', amount: -78.10 },
    { id: 'o20', date: '2026-10-20', description: 'Water bill', category: 'utilities', amount: -42.00 },
    { id: 'o21', date: '2026-10-21', description: 'Monthly transit pass', category: 'transport', amount: -42.00 },
    { id: 'o22', date: '2026-10-22', description: 'New school shoes', category: 'shopping', amount: -73.20 },
    { id: 'o23', date: '2026-10-24', description: 'GreenMart weekly shop', category: 'groceries', amount: -91.40 },
    { id: 'o24', date: '2026-10-25', description: 'Concert tickets', category: 'entertainment', amount: -30.21 },
    { id: 'o25', date: '2026-10-27', description: 'Pizza night', category: 'dining', amount: -55.95 },
    { id: 'o26', date: '2026-10-28', description: 'Gift wrap and cards', category: 'misc', amount: -25.00 },
  ],
  // October 2026, kept as last month's summary for the Reports comparison.
  lastMonth: {
    id: '2026-10',
    income: 5300.00,
    spendingByCategory: {
      housing: 1450.00, groceries: 612.40, dining: 198.30, transport: 142.10,
      utilities: 231.50, entertainment: 88.20, health: 74.00, shopping: 205.60,
      kids: 141.00, savings: 800.00, misc: 58.40,
    },
  },
  budgets: {
    housing: 1450, groceries: 700, dining: 220, transport: 180, utilities: 240,
    entertainment: 150, health: 200, shopping: 250, kids: 300, savings: 800, misc: 120,
  },
  bills: [
    { id: 'b1', name: 'Rent', provider: 'City Lettings', amount: 1450.00, due: '2026-11-01', paid: true },
    { id: 'b2', name: 'Electricity', provider: 'City Power', amount: 118.00, due: '2026-11-12', paid: true },
    { id: 'b3', name: 'Internet', provider: 'FastNet Broadband', amount: 65.00, due: '2026-11-15', paid: true },
    { id: 'b4', name: 'Water', provider: 'City Water', amount: 42.00, due: '2026-11-18', paid: true },
    { id: 'b5', name: 'Mobile phones', provider: 'Telko Mobile', amount: 85.00, due: '2026-11-20', paid: false },
    { id: 'b6', name: 'Gym membership', provider: 'FitLife Gym', amount: 45.00, due: '2026-11-25', paid: false },
    { id: 'b7', name: 'Home insurance', provider: 'SafeHome Insurance', amount: 210.00, due: '2026-11-28', paid: false },
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 6000, saved: 4350, note: 'Six months of essentials, for the unexpected.' },
    { id: 'g2', name: 'Family holiday to Bali', target: 2500, saved: 1120, note: 'Flights and a week by the beach next summer.' },
    { id: 'g3', name: 'New laptop', target: 1200, saved: 480, note: 'Replace the seven-year-old laptop before it gives up.' },
  ],
};

function categoryOf(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#64748b', budget: 0 };
}

function money(n) {
  const sign = n < 0 ? '-' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function monthLabel(id) {
  const m = MONTHS.find((x) => x.id === id);
  return m ? m.label : id;
}
