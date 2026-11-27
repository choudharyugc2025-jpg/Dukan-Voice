const fs = require('fs');
const path = require('path');
const config = require('./config');

// Safe db initialization
const dbDir = path.dirname(path.resolve(config.dbPath));
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

let db = null;
try {
  const Database = require('better-sqlite3');
  db = new Database(config.dbPath);
  db.pragma('journal_mode = WAL');
  initSchema();
} catch (err) {
  console.warn('[DB] SQLite driver not initialized yet (install dependencies first):', err.message);
}

function initSchema() {
  if (!db) return;
  db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER,
      type TEXT NOT NULL CHECK(type IN ('sale', 'udhaar', 'payment', 'expense')),
      amount REAL NOT NULL,
      item TEXT,
      notes TEXT,
      raw_text TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id)
    );
  `);
}

module.exports = {
  getDb: () => db,
  initSchema
};
