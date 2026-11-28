const express = require('express');
const router = express.Router();
const { getDb } = require('../db');
const ledger = require('../services/ledger');

// GET /api/customers -> balances + customer list
router.get('/', (req, res) => {
  try {
    const customers = ledger.balances();
    res.json({ customers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/customers/:name/history
router.get('/:name/history', (req, res) => {
  const db = getDb();
  if (!db) return res.json({ history: [] });

  const name = req.params.name;
  try {
    const history = db.prepare(`
      SELECT * FROM transactions
      WHERE name = ? AND type IN ('credit', 'payment')
      ORDER BY ts DESC
    `).all(name);

    const balance = ledger.getCustomerBalance(name);
    res.json({ customer: name, balance, history });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
