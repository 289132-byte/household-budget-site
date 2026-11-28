// The Miller family's November 2026 budget data: categories with planned amounts,
// every transaction of the month, savings goals and six months of history.
// All figures in US dollars. Totals everywhere on the site are computed from
// these lists by store.js, so the pages can never disagree with each other.

export const MONTH_LABEL = 'November 2026';

export const GOAL_CONTRIBUTIONS_NOVEMBER = 1500;

export const CATEGORIES = [
  { id: 'housing',   name: 'Housing',         group: 'Essentials', budget: 1700, color: '#1d6a4f' },
  { id: 'utilities', name: 'Utilities',       group: 'Essentials', budget: 260,  color: '#2a9d8f' },
  { id: 'groceries', name: 'Groceries',       group: 'Essentials', budget: 650,  color: '#74c69d' },
  { id: 'transport', name: 'Transport',       group: 'Essentials', budget: 240,  color: '#40916c' },
  { id: 'insurance', name: 'Insurance',       group: 'Essentials', budget: 220,  color: '#52796f' },
  { id: 'dining',    name: 'Dining out',      group: 'Lifestyle',  budget: 350,  color: '#e76f51' },
  { id: 'health',    name: 'Health',          group: 'Lifestyle',  budget: 180,  color: '#f4a261' },
  { id: 'kids',      name: 'Kids & learning', group: 'Family',     budget: 260,  color: '#e9c46a' },
  { id: 'fun',       name: 'Fun & leisure',   group: 'Lifestyle',  budget: 160,  color: '#bc6c25' },
  { id: 'home',      name: 'Home & care',     group: 'Family',     budget: 140,  color: '#9b5de5' },
  { id: 'personal',  name: 'Personal',        group: 'Lifestyle',  budget: 180,  color: '#577590' },
  { id: 'income',    name: 'Income',          group: 'Income',     budget: 0,    color: '#14532d' },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', note: 'Paycheck — Maple Street School District', category: 'income', amount: 5900 },
  { id: 't02', date: '2026-11-01', note: 'Rent — 418 Willow Lane', category: 'housing', amount: -1650 },
  { id: 't03', date: '2026-11-02', note: 'Car & home insurance — monthly', category: 'insurance', amount: -212 },
  { id: 't04', date: '2026-11-03', note: 'Weekly shop — Green Grocer', category: 'groceries', amount: -182 },
  { id: 't05', date: '2026-11-04', note: 'Electric bill — City Power', category: 'utilities', amount: -118 },
  { id: 't06', date: '2026-11-05', note: 'Fuel — Shell on 9th', category: 'transport', amount: -92 },
  { id: 't07', date: '2026-11-06', note: 'Pizza night — Tony\'s', category: 'dining', amount: -64 },
  { id: 't08', date: '2026-11-07', note: 'Piano lesson — Emma', category: 'kids', amount: -120 },
  { id: 't09', date: '2026-11-08', note: 'Pharmacy — vitamins & refills', category: 'health', amount: -38 },
  { id: 't10', date: '2026-11-09', note: 'Freelance design — Riverbend Bakery site', category: 'income', amount: 620 },
  { id: 't11', date: '2026-11-10', note: 'Weekly shop — Green Grocer', category: 'groceries', amount: -156 },
  { id: 't12', date: '2026-11-11', note: 'Internet — Northlink 300 Mbps', category: 'utilities', amount: -65 },
  { id: 't13', date: '2026-11-12', note: 'Monthly transit passes ×2', category: 'transport', amount: -86 },
  { id: 't14', date: '2026-11-13', note: 'Sushi with the grandparents', category: 'dining', amount: -96 },
  { id: 't15', date: '2026-11-14', note: 'Gym membership — family plan', category: 'health', amount: -45 },
  { id: 't16', date: '2026-11-15', note: 'School supplies & book fair', category: 'kids', amount: -64 },
  { id: 't17', date: '2026-11-16', note: 'Water & sewer bill', category: 'utilities', amount: -46 },
  { id: 't18', date: '2026-11-17', note: 'Weekly shop — Farmers market', category: 'groceries', amount: -148 },
  { id: 't19', date: '2026-11-18', note: 'Ramen lunch — Noodle Bar', category: 'dining', amount: -58 },
  { id: 't20', date: '2026-11-19', note: 'Downtown parking — clinic visit', category: 'transport', amount: -24 },
  { id: 't21', date: '2026-11-20', note: 'Freelance design — logo refresh', category: 'income', amount: 320 },
  { id: 't22', date: '2026-11-21', note: 'Cinema — family matinee', category: 'fun', amount: -42 },
  { id: 't23', date: '2026-11-22', note: 'Birthday dinner — Casa Verde', category: 'dining', amount: -74 },
  { id: 't24', date: '2026-11-23', note: 'Streaming — films & music bundle', category: 'fun', amount: -18 },
  { id: 't25', date: '2026-11-24', note: 'Cleaning supplies & laundry', category: 'home', amount: -33 },
  { id: 't26', date: '2026-11-25', note: 'Paperbacks — Second Story Books', category: 'fun', amount: -27 },
  { id: 't27', date: '2026-11-25', note: 'Haircuts — Sam & Emma', category: 'personal', amount: -48 },
  { id: 't28', date: '2026-11-26', note: 'Winter jackets for the kids', category: 'personal', amount: -78 },
  { id: 't29', date: '2026-11-27', note: 'Houseplant & potting soil', category: 'home', amount: -22 },
  { id: 't30', date: '2026-11-28', note: 'Coffee & pastries — Blue Door Café', category: 'dining', amount: -50 },
];

export const SEED_GOALS = [
  { id: 'g1', name: 'Emergency fund', detail: 'Six months of essentials in a high-yield savings account.', target: 10000, saved: 6450, monthly: 600 },
  { id: 'g2', name: 'Oregon coast trip', detail: 'Five days in a rented cottage next spring, whale watching included.', target: 3200, saved: 1840, monthly: 350 },
  { id: 'g3', name: 'New family car', detail: 'Replacing the 2014 hatchback before the next big road trip.', target: 15000, saved: 4275, monthly: 550 },
];

// June to November 2026. November's expense figure equals this month's
// transaction total, so the summary page agrees with the dashboard.
export const HISTORY = [
  { month: 'Jun', income: 6120, expenses: 3980 },
  { month: 'Jul', income: 6280, expenses: 4125 },
  { month: 'Aug', income: 6350, expenses: 3860 },
  { month: 'Sep', income: 6410, expenses: 4205 },
  { month: 'Oct', income: 6520, expenses: 3940 },
  { month: 'Nov', income: 6840, expenses: 3656 },
];
