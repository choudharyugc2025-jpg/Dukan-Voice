const test = require('node:test');
const assert = require('node:assert');
const { getDb, resetDemoData } = require('../db');
const ledger = require('../services/ledger');

test.beforeEach(() => {
  resetDemoData();
});

test('ledger: balances calculation matches credit minus payment', () => {
  const list = ledger.balances();
  const ramesh = list.find(c => c.name === 'Ramesh');
  assert.ok(ramesh, 'Ramesh should exist in balances');
  // Seed has 800 credit and 300 payment -> balance should be 500
  assert.strictEqual(ramesh.balance, 500);
});

test('ledger: validatePayment accepts valid repayment within baaki', () => {
  const validCheck = ledger.validatePayment('Ramesh', 200);
  assert.strictEqual(validCheck.valid, true);
  assert.strictEqual(validCheck.currentBalance, 500);
});

test('ledger: validatePayment rejects repayment exceeding baaki', () => {
  const overCheck = ledger.validatePayment('Ramesh', 600);
  assert.strictEqual(overCheck.valid, false);
  assert.ok(overCheck.error.includes('zyada hai'));
});

test('ledger: validatePayment rejects payment for customer with no debt', () => {
  const check = ledger.validatePayment('Unknown Customer', 100);
  assert.strictEqual(check.valid, false);
  assert.ok(check.error.includes('koi udhaar baaki nahi'));
});

test('ledger: canModifyOrDelete prevents negative customer balances', () => {
  const db = getDb();
  // Find Ramesh's credit transaction of 800
  const creditTxn = db.prepare("SELECT * FROM transactions WHERE name = 'Ramesh' AND type = 'credit'").get();
  assert.ok(creditTxn, 'Credit transaction should exist');

  // Deleting the 800 credit would leave 300 payment -> balance would be -300
  const deleteSafety = ledger.canModifyOrDelete(creditTxn.id, null);
  assert.strictEqual(deleteSafety.ok, false);
  assert.strictEqual(deleteSafety.offendingCustomer, 'Ramesh');
  assert.ok(deleteSafety.error.includes('minus'));
});

test('ledger: totals correctly aggregates sales, expenses, and owed', () => {
  const t = ledger.totals(0);
  assert.ok(t.totalSales > 0);
  assert.ok(t.totalOwed > 0);
  assert.ok(t.expenses > 0);
});
