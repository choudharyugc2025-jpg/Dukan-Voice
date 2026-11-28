const { getDb } = require('../db');

function balances() {
  const db = getDb();
  if (!db) return [];

  // Group by customer name across all transactions
  const rows = db.prepare(`
    SELECT
      name,
      COALESCE(SUM(CASE WHEN type = 'credit' THEN amount ELSE 0 END), 0) -
      COALESCE(SUM(CASE WHEN type = 'payment' THEN amount ELSE 0 END), 0) AS balance,
      MAX(ts) AS last_ts,
      COUNT(*) AS txn_count
    FROM transactions
    WHERE name IS NOT NULL AND TRIM(name) != ''
    GROUP BY name
    ORDER BY balance DESC
  `).all();

  return rows.map(r => ({
    name: r.name,
    balance: Math.round(r.balance * 100) / 100,
    lastTs: r.last_ts,
    txnCount: r.txn_count
  }));
}

function getCustomerBalance(name) {
  if (!name) return 0;
  const list = balances();
  const c = list.find(item => item.name.toLowerCase() === name.trim().toLowerCase());
  return c ? c.balance : 0;
}

function validatePayment(name, amount) {
  if (!name || !name.trim()) {
    return { valid: false, error: 'Customer ka naam zaroori hai.' };
  }
  if (!amount || amount <= 0) {
    return { valid: false, error: 'Payment amount 0 se zyada hona chahiye.' };
  }

  const currentBaaki = getCustomerBalance(name);
  if (currentBaaki <= 0) {
    return {
      valid: false,
      currentBalance: 0,
      error: `${name} ka koi udhaar baaki nahi hai.`
    };
  }

  if (amount > currentBaaki) {
    return {
      valid: false,
      currentBalance: currentBaaki,
      error: `${name} ka sirf ₹${currentBaaki} baaki hai, ₹${amount} zyada hai.`
    };
  }

  return { valid: true, currentBalance: currentBaaki };
}

function canModifyOrDelete(id, replacementTxn = null) {
  const db = getDb();
  if (!db) return { ok: true };

  const allTxns = db.prepare('SELECT * FROM transactions').all();
  const simulated = [];

  for (const t of allTxns) {
    if (t.id === id) {
      if (replacementTxn) {
        simulated.push({ ...t, ...replacementTxn });
      }
      // If no replacementTxn, this simulates a DELETE (skip t)
    } else {
      simulated.push(t);
    }
  }

  // Calculate hypothetical customer balances
  const simulatedBalances = {};
  for (const t of simulated) {
    if (!t.name || !t.name.trim()) continue;
    const n = t.name.trim();
    if (!simulatedBalances[n]) simulatedBalances[n] = 0;
    if (t.type === 'credit') simulatedBalances[n] += t.amount;
    if (t.type === 'payment') simulatedBalances[n] -= t.amount;
  }

  for (const [custName, bal] of Object.entries(simulatedBalances)) {
    if (bal < 0) {
      return {
        ok: false,
        offendingCustomer: custName,
        negativeBalance: bal,
        error: `Isse ${custName} ka hisaab minus (-₹${Math.abs(bal)}) ho jayega. Pehle dusri entry theek karein.`
      };
    }
  }

  return { ok: true };
}

function totals(fromTs = 0) {
  const db = getDb();
  if (!db) {
    return {
      totalSales: 0, cashSales: 0, udhaarSales: 0,
      payments: 0, expenses: 0, stock: 0, totalOwed: 0
    };
  }

  const row = db.prepare(`
    SELECT
      COALESCE(SUM(CASE WHEN type IN ('sale', 'credit') THEN amount ELSE 0 END), 0) AS totalSales,
      COALESCE(SUM(CASE WHEN type = 'sale' THEN amount ELSE 0 END), 0) AS cashSales,
      COALESCE(SUM(CASE WHEN type = 'credit' THEN amount ELSE 0 END), 0) AS udhaarSales,
      COALESCE(SUM(CASE WHEN type = 'payment' THEN amount ELSE 0 END), 0) AS payments,
      COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) AS expenses,
      COALESCE(SUM(CASE WHEN type = 'stock' THEN amount ELSE 0 END), 0) AS stock
    FROM transactions
    WHERE ts >= ?
  `).get(fromTs);

  const allBalances = balances();
  const totalOwed = allBalances.filter(c => c.balance > 0).reduce((acc, c) => acc + c.balance, 0);

  return {
    ...row,
    totalOwed
  };
}

module.exports = {
  balances,
  getCustomerBalance,
  validatePayment,
  canModifyOrDelete,
  totals
};
