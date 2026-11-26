// Seed data and local state for the Hartley household budget site.
//
// The Hartleys are a fictional four-person household (Maya and Jordan, with
// Emma, 9, and Noah, 6) living in a rented three-bedroom in Maple Court.
// Every figure below is this household's own record: real amounts, real
// dates, real merchants. The app reads and writes them through the small
// state helpers at the bottom of this file, so everything on screen is
// editable and nothing is a placeholder.

export const HOUSEHOLD = {
  name: 'Hartley Household',
  members: 'Maya & Jordan, Emma (9), Noah (6)',
  home: 'Maple Court, rented 3-bed',
  currency: 'USD',
  month: '2026-11',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6f4f', budget: 1850 },
  { id: 'groceries', label: 'Groceries', color: '#e8a33d', budget: 800 },
  { id: 'utilities', label: 'Utilities', color: '#5b8dbf', budget: 260 },
  { id: 'transport', label: 'Transport', color: '#8a6fc0', budget: 420 },
  { id: 'dining', label: 'Dining out', color: '#d96a4f', budget: 300 },
  { id: 'entertainment', label: 'Entertainment', color: '#c98bb9', budget: 150 },
  { id: 'health', label: 'Health', color: '#4fae8d', budget: 200 },
  { id: 'kids', label: 'Kids', color: '#7fb069', budget: 350 },
  { id: 'shopping', label: 'Shopping', color: '#b08968', budget: 300 },
  { id: 'subscriptions', label: 'Subscriptions', color: '#6c757d', budget: 60 },
];

export const MONTH_ORDER = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];

// Monthly totals for the months before the full transaction lists begin.
// The trend chart uses these; November is computed live from transactions.
export const MONTH_TOTALS = {
  '2026-06': { income: 6400, expenses: 4120 },
  '2026-07': { income: 6550, expenses: 4380 },
  '2026-08': { income: 6600, expenses: 4050 },
  '2026-09': { income: 6700, expenses: 3980 },
  '2026-10': { income: 6850, expenses: 4210 },
};

export const SEED_TRANSACTIONS = [
  // ---- November 2026 (the current month, full detail) ----
  { id: 't-nov-01', date: '2026-11-01', description: 'Rent — Maple Court Apartments', category: 'housing', amount: -1850.00, note: 'Monthly rent, autopay' },
  { id: 't-nov-02', date: '2026-11-01', description: 'Maya — salary, first half', category: 'income', amount: 1950.00, note: 'Northside Clinic, payroll' },
  { id: 't-nov-03', date: '2026-11-02', description: 'Whole Foods Market', category: 'groceries', amount: -128.40, note: 'Weekly shop' },
  { id: 't-nov-04', date: '2026-11-03', description: 'Shell — fuel', category: 'transport', amount: -52.30, note: 'Jordan’s car' },
  { id: 't-nov-05', date: '2026-11-04', description: 'City Electric', category: 'utilities', amount: -118.20, note: 'October usage' },
  { id: 't-nov-06', date: '2026-11-05', description: 'Noah — school lunches', category: 'kids', amount: -45.00, note: 'November lunch card' },
  { id: 't-nov-07', date: '2026-11-06', description: "Trader Joe's", category: 'groceries', amount: -96.75, note: 'Weekly shop' },
  { id: 't-nov-08', date: '2026-11-07', description: 'Olive Garden — family dinner', category: 'dining', amount: -68.40, note: 'Saturday dinner out' },
  { id: 't-nov-09', date: '2026-11-08', description: 'AMC — movie night', category: 'entertainment', amount: -42.00, note: 'Two adult, two child tickets' },
  { id: 't-nov-10', date: '2026-11-09', description: 'CVS Pharmacy', category: 'health', amount: -38.60, note: 'Allergy medicine' },
  { id: 't-nov-11', date: '2026-11-10', description: 'Jordan — salary, first half', category: 'income', amount: 1325.00, note: 'Harbor Logistics, payroll' },
  { id: 't-nov-12', date: '2026-11-11', description: 'Target — household', category: 'shopping', amount: -84.20, note: 'Cleaning supplies, towels' },
  { id: 't-nov-13', date: '2026-11-12', description: 'Metro transit pass', category: 'transport', amount: -96.00, note: 'Maya’s monthly pass' },
  { id: 't-nov-14', date: '2026-11-13', description: 'Costco — groceries', category: 'groceries', amount: -214.60, note: 'Bulk shop' },
  { id: 't-nov-15', date: '2026-11-14', description: 'City Water', category: 'utilities', amount: -42.10, note: 'October usage' },
  { id: 't-nov-16', date: '2026-11-15', description: 'Maya — salary, second half', category: 'income', amount: 1950.00, note: 'Northside Clinic, payroll' },
  { id: 't-nov-17', date: '2026-11-15', description: 'BrightNet Internet', category: 'utilities', amount: -54.00, note: 'Monthly broadband' },
  { id: 't-nov-18', date: '2026-11-16', description: 'Emma — soccer club fee', category: 'kids', amount: -120.00, note: 'Winter season' },
  { id: 't-nov-19', date: '2026-11-17', description: 'Chipotle — lunch', category: 'dining', amount: -24.80, note: 'Work lunch' },
  { id: 't-nov-20', date: '2026-11-18', description: 'Shell — fuel', category: 'transport', amount: -48.90, note: 'Maya’s car' },
  { id: 't-nov-21', date: '2026-11-19', description: 'Amazon — household', category: 'shopping', amount: -112.45, note: 'Batteries, light bulbs, mop' },
  { id: 't-nov-22', date: '2026-11-20', description: 'Dentist — copay', category: 'health', amount: -85.00, note: 'Noah’s check-up' },
  { id: 't-nov-23', date: '2026-11-21', description: 'Whole Foods Market', category: 'groceries', amount: -142.30, note: 'Weekly shop' },
  { id: 't-nov-24', date: '2026-11-22', description: 'Netflix + Spotify', category: 'subscriptions', amount: -28.98, note: 'Monthly plans' },
  { id: 't-nov-25', date: '2026-11-23', description: 'Jordan — freelance delivery', category: 'income', amount: 300.00, note: 'Weekend shifts' },
  { id: 't-nov-26', date: '2026-11-24', description: 'Pizza night', category: 'dining', amount: -46.50, note: 'Takeaway for four' },
  { id: 't-nov-27', date: '2026-11-25', description: 'FitLife Gym', category: 'health', amount: -45.00, note: 'Monthly membership' },
  { id: 't-nov-28', date: '2026-11-26', description: 'Car insurance', category: 'transport', amount: -132.00, note: 'Monthly premium' },
  { id: 't-nov-29', date: '2026-11-26', description: 'Mobile phones — two lines', category: 'utilities', amount: -86.00, note: 'Monthly plan' },
  { id: 't-nov-30', date: '2026-11-27', description: 'Thanksgiving groceries', category: 'groceries', amount: -161.20, note: 'Holiday shop' },
  { id: 't-nov-31', date: '2026-11-27', description: 'Jordan — salary, second half', category: 'income', amount: 1325.00, note: 'Harbor Logistics, payroll' },
];

SEED_TRANSACTIONS.push(
  // ---- October 2026 ----
  { id: 't-oct-01', date: '2026-10-01', description: 'Rent — Maple Court Apartments', category: 'housing', amount: -1850.00, note: 'Monthly rent, autopay' },
  { id: 't-oct-02', date: '2026-10-01', description: 'Maya — salary, first half', category: 'income', amount: 1950.00, note: 'Northside Clinic, payroll' },
  { id: 't-oct-03', date: '2026-10-03', description: 'Whole Foods Market', category: 'groceries', amount: -154.20, note: 'Weekly shop' },
  { id: 't-oct-04', date: '2026-10-05', description: 'City Electric', category: 'utilities', amount: -124.60, note: 'September usage' },
  { id: 't-oct-05', date: '2026-10-08', description: 'Costco — groceries', category: 'groceries', amount: -238.40, note: 'Bulk shop' },
  { id: 't-oct-06', date: '2026-10-10', description: 'Jordan — salary, first half', category: 'income', amount: 1325.00, note: 'Harbor Logistics, payroll' },
  { id: 't-oct-07', date: '2026-10-11', description: 'Emma — school supplies', category: 'kids', amount: -86.30, note: 'Art and stationery' },
  { id: 't-oct-08', date: '2026-10-13', description: 'Shell — fuel', category: 'transport', amount: -58.10, note: 'Jordan’s car' },
  { id: 't-oct-09', date: '2026-10-15', description: 'Maya — salary, second half', category: 'income', amount: 1950.00, note: 'Northside Clinic, payroll' },
  { id: 't-oct-10', date: '2026-10-16', description: 'BrightNet Internet', category: 'utilities', amount: -54.00, note: 'Monthly broadband' },
  { id: 't-oct-11', date: '2026-10-18', description: 'Family brunch — Sunny Cafe', category: 'dining', amount: -74.20, note: 'Sunday brunch' },
  { id: 't-oct-12', date: '2026-10-20', description: 'IKEA — bookshelf', category: 'shopping', amount: -189.00, note: 'Emma’s room' },
  { id: 't-oct-13', date: '2026-10-22', description: 'Pharmacy + vitamins', category: 'health', amount: -52.40, note: 'CVS' },
  { id: 't-oct-14', date: '2026-10-24', description: 'Halloween costumes', category: 'kids', amount: -96.00, note: 'Two costumes' },
  { id: 't-oct-15', date: '2026-10-26', description: 'Car insurance', category: 'transport', amount: -132.00, note: 'Monthly premium' },
  { id: 't-oct-16', date: '2026-10-27', description: 'Jordan — salary, second half', category: 'income', amount: 1325.00, note: 'Harbor Logistics, payroll' },
  { id: 't-oct-17', date: '2026-10-28', description: 'Whole Foods Market', category: 'groceries', amount: -131.80, note: 'Weekly shop' },
  { id: 't-oct-18', date: '2026-10-30', description: 'Streaming + music', category: 'subscriptions', amount: -28.98, note: 'Monthly plans' },
  // ---- September 2026 ----
  { id: 't-sep-01', date: '2026-09-01', description: 'Rent — Maple Court Apartments', category: 'housing', amount: -1850.00, note: 'Monthly rent, autopay' },
  { id: 't-sep-02', date: '2026-09-01', description: 'Maya — salary, first half', category: 'income', amount: 1950.00, note: 'Northside Clinic, payroll' },
  { id: 't-sep-03', date: '2026-09-04', description: 'Whole Foods Market', category: 'groceries', amount: -146.90, note: 'Weekly shop' },
  { id: 't-sep-04', date: '2026-09-07', description: 'City Electric', category: 'utilities', amount: -131.40, note: 'August usage' },
  { id: 't-sep-05', date: '2026-09-10', description: 'Jordan — salary, first half', category: 'income', amount: 1325.00, note: 'Harbor Logistics, payroll' },
  { id: 't-sep-06', date: '2026-09-12', description: 'School clothes — Emma & Noah', category: 'kids', amount: -178.50, note: 'Back to school' },
  { id: 't-sep-07', date: '2026-09-15', description: 'Maya — salary, second half', category: 'income', amount: 1950.00, note: 'Northside Clinic, payroll' },
  { id: 't-sep-08', date: '2026-09-17', description: 'Costco — groceries', category: 'groceries', amount: -226.10, note: 'Bulk shop' },
  { id: 't-sep-09', date: '2026-09-19', description: 'Car service — oil change', category: 'transport', amount: -89.00, note: 'Maya’s car' },
  { id: 't-sep-10', date: '2026-09-22', description: 'Dinner — Thai Garden', category: 'dining', amount: -58.60, note: 'Friday dinner out' },
  { id: 't-sep-11', date: '2026-09-26', description: 'Car insurance', category: 'transport', amount: -132.00, note: 'Monthly premium' },
  { id: 't-sep-12', date: '2026-09-27', description: 'Jordan — salary, second half', category: 'income', amount: 1325.00, note: 'Harbor Logistics, payroll' },
);

export const SEED_GOALS = [
  { id: 'g-emergency', name: 'Emergency fund', target: 10000, saved: 8400, note: 'Six months of essentials — the safety net first.' },
  { id: 'g-trip', name: 'Florida family trip', target: 2000, saved: 1250, note: 'Spring break, four tickets and a beach rental.' },
  { id: 'g-car', name: 'New car down payment', target: 6000, saved: 3100, note: 'Replace Maya’s car next summer.' },
  { id: 'g-kitchen', name: 'Kitchen refresh', target: 3500, saved: 640, note: 'New counters and a dishwasher that works.' },
];

export const SEED_BILLS = [
  { id: 'b-rent', name: 'Rent — Maple Court', amount: 1850.00, dueDay: 1, category: 'housing', autopay: true, paid: true },
  { id: 'b-electric', name: 'City Electric', amount: 118.20, dueDay: 12, category: 'utilities', autopay: true, paid: true },
  { id: 'b-internet', name: 'BrightNet Internet', amount: 54.00, dueDay: 15, category: 'utilities', autopay: true, paid: true },
  { id: 'b-phones', name: 'Mobile phones — two lines', amount: 86.00, dueDay: 18, category: 'utilities', autopay: true, paid: true },
  { id: 'b-insurance', name: 'Car insurance', amount: 132.00, dueDay: 20, category: 'transport', autopay: true, paid: true },
  { id: 'b-water', name: 'City Water', amount: 42.10, dueDay: 22, category: 'utilities', autopay: false, paid: true },
  { id: 'b-gym', name: 'FitLife Gym', amount: 45.00, dueDay: 25, category: 'health', autopay: true, paid: true },
  { id: 'b-streaming', name: 'Netflix + Spotify', amount: 28.98, dueDay: 28, category: 'subscriptions', autopay: true, paid: false },
];

// ---- Local state -----------------------------------------------------------
// The household's edits live in the browser's own storage, so the site works
// with no account and no server. A fresh visit starts from the seed data.

const STORAGE_KEY = 'hartley-household-budget-v1';

function freshState() {
  return {
    month: HOUSEHOLD.month,
    transactions: SEED_TRANSACTIONS.map((t) => ({ ...t })),
    goals: SEED_GOALS.map((g) => ({ ...g })),
    bills: SEED_BILLS.map((b) => ({ ...b })),
  };
}

export function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return freshState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return freshState();
    return {
      month: typeof parsed.month === 'string' ? parsed.month : HOUSEHOLD.month,
      transactions: parsed.transactions,
      goals: Array.isArray(parsed.goals) ? parsed.goals : SEED_GOALS.map((g) => ({ ...g })),
      bills: Array.isArray(parsed.bills) ? parsed.bills : SEED_BILLS.map((b) => ({ ...b })),
    };
  } catch {
    return freshState();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage full or unavailable: the site still works in memory.
  }
}

export function resetState() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
  return freshState();
}

// ---- Small helpers the views share ----------------------------------------

export function money(amount) {
  const sign = amount < 0 ? '−' : '';
  return sign + '$' + Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function monthLabel(month) {
  const [year, m] = month.split('-').map(Number);
  const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return names[m - 1] + ' ' + year;
}

export function monthShort(month) {
  const [year, m] = month.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return names[m - 1] + ' ’' + String(year).slice(2);
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, label: id, color: '#6c757d', budget: 0 };
}

export function transactionsInMonth(state, month) {
  return state.transactions.filter((t) => t.date.startsWith(month));
}

export function monthSummary(state, month) {
  const list = transactionsInMonth(state, month);
  let income = 0;
  let expenses = 0;
  const byCategory = {};
  for (const t of list) {
    if (t.amount >= 0) {
      income += t.amount;
    } else {
      expenses += -t.amount;
      byCategory[t.category] = (byCategory[t.category] || 0) + -t.amount;
    }
  }
  const stored = MONTH_TOTALS[month];
  if (stored && list.length === 0) {
    income = stored.income;
    expenses = stored.expenses;
  }
  return { income, expenses, remaining: income - expenses, byCategory };
}

export function shiftMonth(month, delta) {
  const [year, m] = month.split('-').map(Number);
  const d = new Date(Date.UTC(year, m - 1 + delta, 1));
  const y = d.getUTCFullYear();
  const mo = String(d.getUTCMonth() + 1).padStart(2, '0');
  return y + '-' + mo;
}
