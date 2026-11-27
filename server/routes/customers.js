const express = require('express');
const router = express.Router();
const { getDb } = require('../db');
const ledger = require('../services/ledger');

// Customers & Balances
router.get('/', (req, res) => {
  try {
    const balances = ledger.balances();
    res.json({ customers: balances });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id/history', (req, res) => {
  const customerId = req.params.id;
  const db = getDb();
  if (!db) return res.json({ history: [] });
  try {
    const rows = db.prepare('SELECT * FROM transactions WHERE customer_id = ? ORDER BY created_at DESC').all(customerId);
    res.json({ customerId, history: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
