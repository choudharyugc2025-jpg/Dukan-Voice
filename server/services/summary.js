const { getDb } = require('../db');
const ledger = require('./ledger');

function getDayStart() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function getWeekStart() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d.getTime();
}

function getMonthStart() {
  return getDayStart() - 29 * 24 * 60 * 60 * 1000;
}

function getSummary() {
  const db = getDb();
  const dayStart = getDayStart();
  const weekStart = getWeekStart();
  const monthStart = getMonthStart();

  const today = ledger.totals(dayStart);
  const week = ledger.totals(weekStart);
  const month = ledger.totals(monthStart);

  // 7-day series calculation
  const D = 24 * 60 * 60 * 1000;
  const sevenDaySeries = [];
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let i = 6; i >= 0; i--) {
    const s = dayStart - i * D;
    const e = s + D;
    const dObj = new Date(s);

    const stats = db ? db.prepare(`
      SELECT
        COALESCE(SUM(CASE WHEN type IN ('sale', 'credit') THEN amount ELSE 0 END), 0) AS sales,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS expenses,
        COALESCE(SUM(CASE WHEN type = 'stock' THEN amount ELSE 0 END), 0) AS stock
      FROM transactions
      WHERE ts >= ? AND ts < ?
    `).get(s, e) : { sales: 0, expenses: 0, stock: 0 };

    sevenDaySeries.push({
      startTs: s,
      day: i === 0 ? 'Aaj' : days[dObj.getDay()],
      dateLabel: dObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
      sales: stats.sales,
      expenses: stats.expenses,
      stock: stats.stock,
      now: i === 0
    });
  }

  // 30-day cash vs udhaar split
  const totalSales30d = month.totalSales;
  const cashPercent = totalSales30d > 0 ? Math.round((month.cashSales / totalSales30d) * 100) : 0;
  const udhaarPercent = totalSales30d > 0 ? (100 - cashPercent) : 0;

  // Breakdowns for Expenses & Inventory (last 30 days)
  let expenseBreakdown = [];
  let stockBreakdown = [];

  if (db) {
    const expenses = db.prepare(`
      SELECT 
        COALESCE(NULLIF(TRIM(item), ''), 'Anya') AS category,
        SUM(amount) AS total
      FROM transactions
      WHERE type = 'expense' AND ts >= ?
      GROUP BY category
      ORDER BY total DESC
      LIMIT 6
    `).all(monthStart);
    const expTotal = expenses.reduce((a, b) => a + b.total, 0);
    expenseBreakdown = expenses.map(e => ({
      name: e.category,
      amount: e.total,
      percent: expTotal > 0 ? Math.round((e.total / expTotal) * 100) : 0
    }));

    const stock = db.prepare(`
      SELECT 
        COALESCE(NULLIF(TRIM(item), ''), 'Anya') AS item,
        SUM(amount) AS total
      FROM transactions
      WHERE type = 'stock' AND ts >= ?
      GROUP BY item
      ORDER BY total DESC
      LIMIT 6
    `).all(monthStart);
    const stockTotal = stock.reduce((a, b) => a + b.total, 0);
    stockBreakdown = stock.map(s => ({
      name: s.item,
      amount: s.total,
      percent: stockTotal > 0 ? Math.round((s.total / stockTotal) * 100) : 0
    }));
  }

  return {
    today,
    week,
    month,
    sevenDaySeries,
    split30d: {
      cash: month.cashSales,
      udhaar: month.udhaarSales,
      cashPercent,
      udhaarPercent
    },
    expenseBreakdown,
    stockBreakdown
  };
}

module.exports = {
  getSummary,
  getDayStart,
  getWeekStart,
  getMonthStart
};
