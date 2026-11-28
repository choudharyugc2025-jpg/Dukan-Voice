const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const config = require('./config');

const dbPath = path.resolve(config.dbPath);
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

let db = null;
try {
  db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  initSchema();
} catch (err) {
  console.error('[DB] Failed to initialize SQLite database:', err);
  throw err;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function initSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE COLLATE NOCASE,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL CHECK(type IN ('sale', 'credit', 'payment', 'expense', 'stock')),
      name TEXT,
      item TEXT,
      amount REAL NOT NULL CHECK(amount > 0),
      ts INTEGER NOT NULL,
      raw_text TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_transactions_type ON transactions(type);
    CREATE INDEX IF NOT EXISTS idx_transactions_name ON transactions(name);
    CREATE INDEX IF NOT EXISTS idx_transactions_ts ON transactions(ts);
  `);

  // Auto seed if empty
  const count = db.prepare('SELECT count(*) AS count FROM transactions').get().count;
  if (count === 0) {
    seedDemoData();
  }
}

function getSeedTransactions() {
  const n = Date.now();
  const M = 60 * 1000;
  const D = 24 * 60 * 60 * 1000;

  return [
    { id: uid(), type: 'credit', name: 'Ramesh', item: 'Aata, dal, chawal', amount: 800, ts: n - 3 * D },
    { id: uid(), type: 'payment', name: 'Ramesh', item: '', amount: 300, ts: n - 2 * D },
    { id: uid(), type: 'credit', name: 'Sunita Devi', item: 'Cheeni, chai patti', amount: 450, ts: n - 4 * D },
    { id: uid(), type: 'credit', name: 'Sunita Verma', item: 'Mahine ka raashan', amount: 1200, ts: n - 5 * D },
    { id: uid(), type: 'credit', name: 'Mohan Lal', item: 'Tel, namak', amount: 650, ts: n - D },
    { id: uid(), type: 'stock', name: '', item: 'Aata, tel', amount: 3200, ts: n - 2 * D },
    { id: uid(), type: 'expense', name: '', item: 'Bijli bill', amount: 400, ts: n - (D + 3 * 1000 * 1000) },
    { id: uid(), type: 'sale', name: '', item: '', amount: 1800, ts: n - 100 * M },
    { id: uid(), type: 'sale', name: '', item: '', amount: 950, ts: n - 70 * M },
    { id: uid(), type: 'credit', name: 'Geeta Devi', item: 'Biscuit, doodh', amount: 220, ts: n - 45 * M },
    { id: uid(), type: 'expense', name: '', item: 'Chai-nashta', amount: 150, ts: n - 30 * M },
    { id: uid(), type: 'stock', name: '', item: 'Biscuit', amount: 900, ts: n - 20 * M }
  ];
}

function seedDemoData() {
  const txns = getSeedTransactions();
  const insertTxn = db.prepare(`
    INSERT INTO transactions (id, type, name, item, amount, ts, raw_text)
    VALUES (@id, @type, @name, @item, @amount, @ts, @raw_text)
  `);

  const insertCustomer = db.prepare(`
    INSERT OR IGNORE INTO customers (name) VALUES (?)
  `);

  const seedTransaction = db.transaction(() => {
    for (const t of txns) {
      insertTxn.run({
        id: t.id,
        type: t.type,
        name: t.name || null,
        item: t.item || null,
        amount: t.amount,
        ts: t.ts,
        raw_text: t.raw_text || null
      });

      if (t.name) {
        insertCustomer.run(t.name.trim());
      }
    }
  });

  seedTransaction();
  console.log(`[DB] Seeded ${txns.length} demo transactions successfully.`);
}

function resetDemoData() {
  const resetAll = db.transaction(() => {
    db.exec('DELETE FROM transactions;');
    db.exec('DELETE FROM customers;');
    seedDemoData();
  });
  resetAll();
  return { success: true, count: getSeedTransactions().length };
}

module.exports = {
  getDb: () => db,
  initSchema,
  seedDemoData,
  resetDemoData,
  uid
};
