const test = require('node:test');
const assert = require('node:assert');
const ruleParser = require('../services/ruleParser');

test('ruleParser identifies udhaar transactions', () => {
  const result = ruleParser.parse('Ramesh ko 500 udhaar diya');
  assert.strictEqual(result.type, 'udhaar');
  assert.strictEqual(result.amount, 500);
});

test('ruleParser identifies payment transactions', () => {
  const result = ruleParser.parse('Suresh ne 200 jama kiya');
  assert.strictEqual(result.type, 'payment');
  assert.strictEqual(result.amount, 200);
});

test('ruleParser handles number words', () => {
  const result = ruleParser.parse('Chai ka pachaas rupaye kharcha');
  assert.strictEqual(result.type, 'expense');
  assert.strictEqual(result.amount, 50);
});
