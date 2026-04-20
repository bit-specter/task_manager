const { Pool } = require('pg');
const env = require('./env');
const logger = require('../utils/logger');

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  ssl: env.db.ssl ? { rejectUnauthorized: false } : false
});

async function connectDb() {
  const client = await pool.connect();
  client.release();

  return {
    connected: true
  };
}

async function checkConnection() {
  try {
    await pool.query('SELECT 1');
    return {
      connected: true,
      dbName: env.db.database,
      provider: 'PostgreSQL'
    };
  } catch (error) {
    return {
      connected: false,
      error: error.message
    };
  }
}

async function ensureTasksTable() {
  const checkTableQuery = `
    SELECT EXISTS (
      SELECT 1
      FROM information_schema.tables
      WHERE table_schema = 'public'
        AND table_name = 'tasks'
    ) AS exists
  `;

  const createTableQuery = `
    CREATE TABLE tasks (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      is_completed BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  const result = await pool.query(checkTableQuery);
  const tableExists = result.rows[0]?.exists;

  if (tableExists) {
    logger.info("Table 'tasks' already exists");
    return {
      exists: true,
      status: 'EXISTS'
    };
  }

  await pool.query(createTableQuery);
  logger.info("Table 'tasks' created successfully");

  return {
    exists: false,
    status: 'CREATED'
  };
}

async function initializeDatabase() {
  const connection = await connectDb();
  const table = await ensureTasksTable();

  return {
    connected: connection.connected,
    tableStatus: table.status
  };
}

module.exports = {
  pool,
  connectDb,
  checkConnection,
  ensureTasksTable,
  initializeDatabase
};
