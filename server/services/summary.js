const { getDb } = require('../db');
const ledger = require('./ledger');

function getSummary() {
  const db = getDb();
  const overallTotals = ledger.totals();

  // 7-day series & today calculations
  const series7Day = [];
  const today = new Date().toISOString().slice(0, 10);

  return {
    todayTotals: {
      sales: 0,
      udhaar: 0,
      payments: 0,
      expenses: 0
    },
    weekTotals: overallTotals,
    monthTotals: overallTotals,
    sevenDaySeries: series7Day,
    breakdown: {
      cash: overallTotals.totalSales,
      credit: overallTotals.totalUdhaar,
      expense: overallTotals.totalExpenses
    }
  };
}

module.exports = {
  getSummary
};
