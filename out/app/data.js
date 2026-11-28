// HomeBudget seed data for November 2026. Category totals below are the exact
// sums of the transactions listed, so the dashboard, budgets and lists agree.
// Income $4,888.00, spending $2,521.00, left $2,367.00.

export const categories = [
  { id: 'housing', name: 'Housing', budget: 1200, color: '#2563eb' },
  { id: 'food', name: 'Food & Groceries', budget: 600, color: '#16a34a' },
  { id: 'transport', name: 'Transport', budget: 220, color: '#0891b2' },
  { id: 'utilities', name: 'Utilities', budget: 180, color: '#ca8a04' },
  { id: 'entertainment', name: 'Entertainment', budget: 200, color: '#9333ea' },
  { id: 'shopping', name: 'Shopping', budget: 350, color: '#db2777' },
  { id: 'health', name: 'Health', budget: 150, color: '#dc2626' },
];

export const seedTransactions = [
  { id: 't01', date: '2026-11-01', type: 'income', category: 'income', note: 'Salary — November', amount: 4200 },
  { id: 't02', date: '2026-11-01', type: 'expense', category: 'housing', note: 'Rent', amount: 1200 },
  { id: 't03', date: '2026-11-02', type: 'expense', category: 'transport', note: 'Metro card top-up', amount: 50 },
  { id: 't04', date: '2026-11-03', type: 'expense', category: 'food', note: 'Weekly groceries', amount: 86 },
  { id: 't05', date: '2026-11-04', type: 'expense', category: 'food', note: 'Lunch with colleagues', amount: 18 },
  { id: 't06', date: '2026-11-05', type: 'expense', category: 'utilities', note: 'Electricity bill', amount: 68 },
  { id: 't07', date: '2026-11-06', type: 'expense', category: 'transport', note: 'Taxi home', amount: 24 },
  { id: 't08', date: '2026-11-07', type: 'expense', category: 'food', note: 'Dinner out', amount: 42 },
  { id: 't09', date: '2026-11-07', type: 'expense', category: 'health', note: 'Pharmacy', amount: 34 },
  { id: 't10', date: '2026-11-08', type: 'expense', category: 'utilities', note: 'Internet', amount: 49 },
  { id: 't11', date: '2026-11-09', type: 'expense', category: 'food', note: 'Coffee and snacks', amount: 12 },
  { id: 't12', date: '2026-11-09', type: 'expense', category: 'shopping', note: 'Winter jacket', amount: 89 },
  { id: 't13', date: '2026-11-10', type: 'expense', category: 'food', note: 'Weekly groceries', amount: 74 },
  { id: 't14', date: '2026-11-11', type: 'expense', category: 'entertainment', note: 'Cinema tickets', amount: 28 },
  { id: 't15', date: '2026-11-12', type: 'income', category: 'income', note: 'Freelance design work', amount: 650 },
  { id: 't16', date: '2026-11-12', type: 'expense', category: 'shopping', note: 'Household supplies', amount: 54 },
  { id: 't17', date: '2026-11-13', type: 'expense', category: 'entertainment', note: 'Streaming subscription', amount: 15 },
  { id: 't18', date: '2026-11-14', type: 'expense', category: 'food', note: 'Takeaway dinner', amount: 36 },
  { id: 't19', date: '2026-11-15', type: 'expense', category: 'transport', note: 'Metro card top-up', amount: 38 },
  { id: 't20', date: '2026-11-15', type: 'expense', category: 'health', note: 'Gym membership', amount: 52 },
  { id: 't21', date: '2026-11-16', type: 'expense', category: 'entertainment', note: 'Concert ticket', amount: 64 },
  { id: 't22', date: '2026-11-17', type: 'expense', category: 'food', note: 'Weekly groceries', amount: 92 },
  { id: 't23', date: '2026-11-18', type: 'expense', category: 'food', note: 'Lunch', amount: 22 },
  { id: 't24', date: '2026-11-18', type: 'expense', category: 'shopping', note: 'Shoes', amount: 96 },
  { id: 't25', date: '2026-11-19', type: 'expense', category: 'utilities', note: 'Water bill', amount: 35 },
  { id: 't26', date: '2026-11-20', type: 'income', category: 'income', note: 'Refund — returned headphones', amount: 38 },
  { id: 't27', date: '2026-11-20', type: 'expense', category: 'transport', note: 'Fuel', amount: 52 },
  { id: 't28', date: '2026-11-21', type: 'expense', category: 'food', note: 'Dinner out', amount: 37 },
  { id: 't29', date: '2026-11-23', type: 'expense', category: 'entertainment', note: 'Video game', amount: 36 },
  { id: 't30', date: '2026-11-24', type: 'expense', category: 'food', note: 'Weekly groceries', amount: 68 },
  { id: 't31', date: '2026-11-25', type: 'expense', category: 'shopping', note: 'Books', amount: 50 },
];

export const seedGoals = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 6400, note: 'Six months of essential spending' },
  { id: 'g2', name: 'Summer vacation', target: 3000, saved: 1250, note: 'Flights and a week by the sea' },
  { id: 'g3', name: 'New laptop', target: 1800, saved: 950, note: 'For video editing and AI work' },
];

export const monthlyTrend = [
  { month: 'Jun', income: 4650, spent: 2680 },
  { month: 'Jul', income: 4720, spent: 2590 },
  { month: 'Aug', income: 4810, spent: 2745 },
  { month: 'Sep', income: 4790, spent: 2480 },
  { month: 'Oct', income: 4860, spent: 2610 },
  { month: 'Nov', income: 4888, spent: 2521 },
];
