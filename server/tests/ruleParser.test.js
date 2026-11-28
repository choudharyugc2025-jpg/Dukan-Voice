const test = require('node:test');
const assert = require('node:assert');
const ruleParser = require('../services/ruleParser');

test('ruleParser: identifies udhaar (credit) transactions', () => {
  const res = ruleParser.parse('Ramesh ko 500 udhaar diya', ['Ramesh']);
  assert.strictEqual(res.kind, 'txn');
  assert.strictEqual(res.type, 'credit');
  assert.strictEqual(res.amount, 500);
  assert.strictEqual(res.name, 'Ramesh');
});

test('ruleParser: identifies payment (jama / wapas) transactions', () => {
  const res = ruleParser.parse('Ramesh ne 300 wapas jama kar diye', ['Ramesh']);
  assert.strictEqual(res.kind, 'txn');
  assert.strictEqual(res.type, 'payment');
  assert.strictEqual(res.amount, 300);
  assert.strictEqual(res.name, 'Ramesh');
});

test('ruleParser: identifies cash sales', () => {
  const res = ruleParser.parse('Aaj 1800 rupaye ki sale hui');
  assert.strictEqual(res.kind, 'txn');
  assert.strictEqual(res.type, 'sale');
  assert.strictEqual(res.amount, 1800);
});

test('ruleParser: identifies expenses and matched items', () => {
  const res = ruleParser.parse('Chai ka pachaas rupaye kharcha');
  assert.strictEqual(res.kind, 'txn');
  assert.strictEqual(res.type, 'expense');
  assert.strictEqual(res.amount, 50);
  assert.strictEqual(res.item, 'Chai');
});

test('ruleParser: identifies stock purchases', () => {
  const res = ruleParser.parse('Do hazaar paanch sau ka maal kharida');
  assert.strictEqual(res.kind, 'txn');
  assert.strictEqual(res.type, 'stock');
  assert.strictEqual(res.amount, 2500);
});

test('ruleParser: handles Devanagari script and numerals', () => {
  const res = ruleParser.parse('रमेश को ५०० रुपये उधार दिया', ['Ramesh']);
  assert.strictEqual(res.kind, 'txn');
  assert.strictEqual(res.type, 'credit');
  assert.strictEqual(res.amount, 500);
  assert.strictEqual(res.name, 'Ramesh');
});

test('ruleParser: identifies question queries', () => {
  const res = ruleParser.parse('Ramesh ka kitna udhaar baaki hai?', ['Ramesh']);
  assert.strictEqual(res.kind, 'q');
  assert.ok(res.candidates.includes('Ramesh'));
});

test('ruleParser: returns unclear for gibberish or ambiguous inputs', () => {
  const res = ruleParser.parse('Kuch ajeeb si baat jo samajh na aaye');
  assert.strictEqual(res.kind, 'unclear');
});
