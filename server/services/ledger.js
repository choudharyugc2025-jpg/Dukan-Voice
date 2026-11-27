const { getDb } = require('../db');

function balances() {
  const db = getDb();
  if (!db) return [];
  try {
    return db.prepare(`
      SELECT 
        c.id, 
        c.name, 
        c.phone,
        COALESCE(SUM(CASE WHEN t.type = 'udhaar' THEN t.amount ELSE 0 END), 0) -
        COALESCE(SUM(CASE WHEN t.type = 'payment' THEN t.amount ELSE 0 END), 0) AS balance
      FROM customers c
      LEFT JOIN transactions t ON c.id = t.customer_id
      GROUP BY c.id, c.name, c.phone
    `).all();
  } catch (err) {
    return [];
  }
}

function validatePayment(customerId, amount) {
  const allBalances = balances();
  const customer = allBalances.find(c => c.id === customerId);
  if (!customer) return { valid: false, message: 'Customer not found' };
  if (amount <= 0) return { valid: false, message: 'Amount must be greater than zero' };
  return { valid: true, currentBalance: customer.balance };
}

function totals() {
  const db = getDb();
  if (!db) return { totalSales: 0, totalUdhaar: 0, totalPayments: 0, totalExpenses: 0 };
  try {
    const row = db.prepare(`
      SELECT
        COALESCE(SUM(CASE WHEN type = 'sale' THEN amount ELSE 0 END), 0) AS totalSales,
        COALESCE(SUM(CASE WHEN type = 'udhaar' THEN amount ELSE 0 END), 0) AS totalUdhaar,
        COALESCE(SUM(CASE WHEN type = 'payment' THEN amount ELSE 0 END), 0) AS totalPayments,
        COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS totalExpenses
      FROM transactions
    `).get();
    return row;
  } catch (err) {
    return { totalSales: 0, totalUdhaar: 0, totalPayments: 0, totalExpenses: 0 };
  }
}

module.exports = {
  balances,
  validatePayment,
  totals
};
