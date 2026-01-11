const { Pool } = require('pg');
require('dotenv').config();

console.log("Password type:", typeof process.env.DB_PASSWORD);
console.log("Password value:", process.env.DB_PASSWORD);

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  max: 20,                      // max connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

pool.on('error', (err, client) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

// Test connection on startup (optional but helpful)
(async () => {
  try {
    await pool.query('SELECT NOW()');
    console.log('PostgreSQL connected successfully ✅');
  } catch (err) {
    console.error('PostgreSQL connection failed:', err.message);
  }
})();

module.exports = pool;