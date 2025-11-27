import pool from '../config/database.js';

export const getAllTasks = async ()=> {
  const [rows] = await pool.query('SELECT t.*, u.name as creator FROM tasks t LEFT JOIN users u ON t.created_by = u.id ORDER BY created_at DESC');
  return rows;
}

export const getTaskById= async (id) => {
  const [rows] = await pool.query('SELECT t.*, u.name as creator FROM tasks t LEFT JOIN users u ON t.created_by = u.id WHERE t.id = ?', [id]);
  return rows[0];
}

export const createTask= async ({ title, description, status, created_by }) => {
  const [result] = await pool.query('INSERT INTO tasks (title, description, status, created_by) VALUES (?,?,?,?)', [title,description,status || 'pending', created_by]);
  return getTaskById(result.insertId);
}

export const updateTask = async (id, { title, description, status }) => {
  await pool.query('UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?', [title, description, status, id]);
  return getTaskById(id);
}

export const deleteTask = async (id) => {
  const [result] = await pool.query('DELETE FROM tasks WHERE id = ?', [id]);
  return result.affectedRows > 0;
}
