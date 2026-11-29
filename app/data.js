// Household figures for the Rivera family, November 2026.
// One source of truth: every page reads these same numbers, so a figure
// shown in two places is always the same figure.
export const MONTH = 'November 2026';
export const HOUSEHOLD = 'The Rivera household';
export const MEMBERS = 'Alex + Sam, with Mia (9) and Leo (6)';

export const INCOME = [
  { source: 'Alex — salary, Northwind Logistics', amount: 3400 },
  { source: 'Sam — salary, City Library', amount: 1800 },
  { source: 'Freelance design (Sam, weekends)', amount: 450 },
  { source: 'Interest and refunds', amount: 200 },
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', planned: 1450, note: 'Rent, due on the 1st' },
  { id: 'groceries', name: 'Groceries', planned: 720, note: 'Weekly shop, about $180 a week' },
  { id: 'transport', name: 'Transport', planned: 380, note: 'Fuel, bus passes and parking' },
  { id: 'utilities', name: 'Utilities', planned: 260, note: 'Power, water, internet, phones' },
  { id: 'dining', name: 'Dining out', planned: 210, note: 'Two takeaways a week, max' },
  { id: 'kids', name: 'Kids and school', planned: 340, note: 'Lunches, books and activities' },
  { id: 'health', name: 'Health', planned: 180, note: 'Pharmacy and dentist' },
  { id: 'entertainment', name: 'Entertainment', planned: 150, note: 'Streaming, films and games' },
  { id: 'clothing', name: 'Clothing', planned: 90, note: 'One item each a month' },
  { id: 'misc', name: 'Everyday misc', planned: 120, note: 'Small household odds and ends' },
];

export const SAVINGS_PLAN = [
  { id: 'emergency', name: 'Emergency fund', monthly: 500, saved: 4350, goal: 6000, note: 'Six months of rent, nearly there' },
  { id: 'holiday', name: 'Summer holiday', monthly: 300, saved: 1240, goal: 1800, note: 'A week by the coast in July' },
  { id: 'home', name: 'New sofa', monthly: 250, saved: 640, goal: 1200, note: 'The old one sags in the middle' },
  { id: 'college', name: 'College fund', monthly: 200, saved: 2850, goal: 10000, note: 'A little each month, since 2023' },
];

export const SEED_TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'November rent', category: 'housing', amount: 1450 },
  { id: 't02', date: '2026-11-02', desc: 'GreenMart weekly shop', category: 'groceries', amount: 184.20 },
  { id: 't03', date: '2026-11-03', desc: 'Electricity bill', category: 'utilities', amount: 96 },
  { id: 't04', date: '2026-11-04', desc: 'Fuel — Shell', category: 'transport', amount: 48 },
  { id: 't05', date: '2026-11-05', desc: 'School lunches, Mia and Leo', category: 'kids', amount: 120 },
  { id: 't06', date: '2026-11-06', desc: 'Pizza night', category: 'dining', amount: 42 },
  { id: 't07', date: '2026-11-07', desc: 'Pharmacy — cough syrup', category: 'health', amount: 36 },
  { id: 't08', date: '2026-11-09', desc: 'GreenMart weekly shop', category: 'groceries', amount: 172.50 },
  { id: 't09', date: '2026-11-10', desc: 'Bus passes, both adults', category: 'transport', amount: 85 },
  { id: 't10', date: '2026-11-11', desc: 'Water bill', category: 'utilities', amount: 38 },
  { id: 't11', date: '2026-11-12', desc: 'Takeaway Thai', category: 'dining', amount: 38.50 },
  { id: 't12', date: '2026-11-13', desc: 'Leo — new school shoes', category: 'kids', amount: 84 },
  { id: 't13', date: '2026-11-14', desc: 'Streaming — November', category: 'entertainment', amount: 15.99 },
  { id: 't14', date: '2026-11-15', desc: 'Fuel — Shell', category: 'transport', amount: 52 },
  { id: 't15', date: '2026-11-16', desc: 'GreenMart weekly shop', category: 'groceries', amount: 149.80 },
  { id: 't16', date: '2026-11-17', desc: 'Internet bill', category: 'utilities', amount: 65 },
  { id: 't17', date: '2026-11-18', desc: 'Dentist check-up, Sam', category: 'health', amount: 95 },
  { id: 't18', date: '2026-11-19', desc: 'Burgers after football', category: 'dining', amount: 27 },
  { id: 't19', date: '2026-11-20', desc: 'Mia — reading books', category: 'kids', amount: 68 },
  { id: 't20', date: '2026-11-21', desc: 'Cinema — Saturday film', category: 'entertainment', amount: 28 },
  { id: 't21', date: '2026-11-22', desc: 'Sam — winter coat', category: 'clothing', amount: 64 },
  { id: 't22', date: '2026-11-23', desc: 'GreenMart weekly shop', category: 'groceries', amount: 88.40 },
  { id: 't23', date: '2026-11-24', desc: 'Phone bills, both', category: 'utilities', amount: 52 },
  { id: 't24', date: '2026-11-25', desc: 'Parking at the hospital', category: 'transport', amount: 22 },
  { id: 't25', date: '2026-11-26', desc: 'Takeaway noodles', category: 'dining', amount: 34 },
  { id: 't26', date: '2026-11-27', desc: 'Board game for family night', category: 'entertainment', amount: 19 },
  { id: 't27', date: '2026-11-28', desc: 'Light bulbs and batteries', category: 'misc', amount: 45 },
  { id: 't28', date: '2026-11-28', desc: 'Gift wrap and cards', category: 'misc', amount: 28 },
];

// Totals, computed from the lists above so they can never drift apart.
export const totalIncome = INCOME.reduce((sum, row) => sum + row.amount, 0);
export const plannedSpending = CATEGORIES.reduce((sum, row) => sum + row.planned, 0);
export const plannedSavings = SAVINGS_PLAN.reduce((sum, row) => sum + row.monthly, 0);
export const leftToAssign = totalIncome - plannedSpending - plannedSavings;
export const totalGoalSaved = SAVINGS_PLAN.reduce((sum, row) => sum + row.saved, 0);
export const totalGoalTarget = SAVINGS_PLAN.reduce((sum, row) => sum + row.goal, 0);
export const seedSpent = SEED_TRANSACTIONS.reduce((sum, row) => sum + row.amount, 0);
