const test = require('node:test');
const assert = require('node:assert');
const ledger = require('../services/ledger');

test('ledger validatePayment checks for positive amount', () => {
  const check = ledger.validatePayment(999, -50);
  assert.strictEqual(check.valid, false);
});
