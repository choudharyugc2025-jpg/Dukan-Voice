const express = require('express');
const router = express.Router();
const { getDb, uid } = require('../db');
const ledger = require('../services/ledger');

// GET /api/transactions?type=&from=&limit=
router.get('/', (req, res) => {
  const db = getDb();
  if (!db) return res.json({ transactions: [] });

  const { type, from, limit = 100 } = req.query;
  let query = 'SELECT * FROM transactions WHERE 1=1';
  const params = [];

  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }

  if (from) {
    query += ' AND ts >= ?';
    params.push(parseInt(from, 10));
  }

  query += ' ORDER BY ts DESC LIMIT ?';
  params.push(parseInt(limit, 10));

  try {
    const transactions = db.prepare(query).all(...params);
    res.json({ transactions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/transactions
router.post('/', (req, res) => {
  const db = getDb();
  if (!db) return res.status(503).json({ error: 'Database unavailable' });

  const { type, name, item, amount, raw_text, ts } = req.body;

  // Validation
  if (!type || !['sale', 'credit', 'payment', 'expense', 'stock'].includes(type)) {
    return res.status(400).json({ error: 'Valid transaction type is required.' });
  }

  const numAmount = parseFloat(amount);
  if (!numAmount || numAmount <= 0) {
    return res.status(400).json({ error: 'Amount must be greater than zero.' });
  }

  const cleanName = (name && typeof name === 'string') ? name.trim() : null;

  if (type === 'payment') {
    const check = ledger.validatePayment(cleanName, numAmount);
    if (!check.valid) {
      return res.status(400).json({ error: check.error });
    }
  }

  if (type === 'credit' && !cleanName) {
    return res.status(400).json({ error: 'Customer name is required for udhaar.' });
  }

  const id = req.body.id || uid();
  const timestamp = ts ? parseInt(ts, 10) : Date.now();

  try {
    const insertTxn = db.prepare(`
      INSERT INTO transactions (id, type, name, item, amount, ts, raw_text)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    db.transaction(() => {
      insertTxn.run(id, type, cleanName, item || null, numAmount, timestamp, raw_text || null);
      if (cleanName) {
        db.prepare('INSERT OR IGNORE INTO customers (name) VALUES (?)').run(cleanName);
      }
    })();

    const newBalance = cleanName ? ledger.getCustomerBalance(cleanName) : null;

    res.status(201).json({
      success: true,
      transaction: {
        id,
        type,
        name: cleanName,
        item: item || '',
        amount: numAmount,
        ts: timestamp
      },
      newBalance
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/transactions/:id
router.patch('/:id', (req, res) => {
  const db = getDb();
  if (!db) return res.status(503).json({ error: 'Database unavailable' });

  const id = req.params.id;
  const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Transaction not found.' });
  }

  const updates = {};
  if (req.body.type) updates.type = req.body.type;
  if (req.body.name !== undefined) updates.name = req.body.name ? req.body.name.trim() : null;
  if (req.body.item !== undefined) updates.item = req.body.item ? req.body.item.trim() : null;
  if (req.body.amount !== undefined) {
    const num = parseFloat(req.body.amount);
    if (!num || num <= 0) return res.status(400).json({ error: 'Amount must be greater than zero.' });
    updates.amount = num;
  }

  // Safety check: verify this edit does NOT cause any customer balance to become negative
  const safety = ledger.canModifyOrDelete(id, updates);
  if (!safety.ok) {
    return res.status(400).json({ error: safety.error });
  }

  try {
    const updated = { ...existing, ...updates };
    db.prepare(`
      UPDATE transactions
      SET type = @type, name = @name, item = @item, amount = @amount
      WHERE id = @id
    `).run(updated);

    res.json({ success: true, transaction: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/transactions/:id
router.delete('/:id', (req, res) => {
  const db = getDb();
  if (!db) return res.status(503).json({ error: 'Database unavailable' });

  const id = req.params.id;
  const existing = db.prepare('SELECT * FROM transactions WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Transaction not found.' });
  }

  // Safety check: verify deletion does NOT cause any customer balance to become negative
  const safety = ledger.canModifyOrDelete(id, null);
  if (!safety.ok) {
    return res.status(400).json({ error: safety.error });
  }

  try {
    db.prepare('DELETE FROM transactions WHERE id = ?').run(id);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
