const { pool } = require('../config/db');

async function findAll() {
  const query = `
    SELECT id, title, description, is_completed, created_at
    FROM tasks
    ORDER BY id ASC
  `;
  const { rows } = await pool.query(query);
  return rows;
}

async function findById(id) {
  const query = `
    SELECT id, title, description, is_completed, created_at
    FROM tasks
    WHERE id = $1
  `;
  const { rows } = await pool.query(query, [id]);
  return rows[0] || null;
}

async function createTask({ title, description }) {
  const query = `
    INSERT INTO tasks (title, description)
    VALUES ($1, $2)
    RETURNING id, title, description, is_completed, created_at
  `;
  const { rows } = await pool.query(query, [title, description || null]);
  return rows[0];
}

async function updateTask(id, payload) {
  const query = `
    UPDATE tasks
    SET title = COALESCE($1, title),
        description = COALESCE($2, description),
        is_completed = COALESCE($3, is_completed)
    WHERE id = $4
    RETURNING id, title, description, is_completed, created_at
  `;

  const values = [
    payload.title !== undefined ? payload.title : null,
    payload.description !== undefined ? payload.description : null,
    payload.is_completed !== undefined ? payload.is_completed : null,
    id
  ];

  const { rows } = await pool.query(query, values);
  return rows[0] || null;
}

async function deleteTask(id) {
  const query = 'DELETE FROM tasks WHERE id = $1 RETURNING id';
  const { rows } = await pool.query(query, [id]);
  return rows[0] || null;
}

module.exports = {
  findAll,
  findById,
  createTask,
  updateTask,
  deleteTask
};
