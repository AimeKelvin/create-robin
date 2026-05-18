const fs = require('fs');
const path = require('path');
const db = require('../config/db');
async function initDb() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  const statements = sql.split(';').map((s) => s.trim()).filter(Boolean);
  for (const statement of statements) await db.query(statement);
}
module.exports = { initDb };
