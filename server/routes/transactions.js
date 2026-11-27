const express = require('express');
const router = express.Router();
const { getDb } = require('../db');

// CRUD for transactions
router.get('/', (req, res) => {
  const db = getDb();
  if (!db) return res.json({ transactions: [] });
  try {
    const rows = db.prepare('SELECT * FROM transactions ORDER BY created_at DESC LIMIT 100').all();
    res.json({ transactions: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  const { customer_id, type, amount, item, notes, raw_text } = req.body;
  const db = getDb();
  if (!db) return res.status(503).json({ error: 'Database not initialized' });
  try {
    const stmt = db.prepare(`
      INSERT INTO transactions (customer_id, type, amount, item, notes, raw_text)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const info = stmt.run(customer_id || null, type, amount, item || null, notes || null, raw_text || null);
    res.status(201).json({ id: info.lastInsertRowid, success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
