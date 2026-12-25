import pool from "../config/db.js";

export async function createGoalsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS goals (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      target_weight_kg DECIMAL(5, 2) NOT NULL,
      start_date DATE NOT NULL DEFAULT CURRENT_DATE,
      target_date DATE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function getGoalsByUser(userId) {
  const result = await pool.query(
    `SELECT id, user_id, target_weight_kg, start_date, target_date, created_at
     FROM goals
     WHERE user_id = $1
     ORDER BY created_at DESC, id DESC`,
    [userId],
  );
  return result.rows;
}

export async function createGoal({
  userId,
  targetWeightKg,
  startDate = null,
  targetDate = null,
}) {
  const result = await pool.query(
    `INSERT INTO goals (user_id, target_weight_kg, start_date, target_date)
     VALUES ($1, $2, COALESCE($3::date, CURRENT_DATE), $4::date)
     RETURNING id, user_id, target_weight_kg, start_date, target_date, created_at`,
    [userId, targetWeightKg, startDate, targetDate],
  );
  return result.rows[0];
}

export async function updateGoal({ goalId, userId, targetWeightKg, startDate, targetDate }) {
  const result = await pool.query(
    `UPDATE goals
     SET target_weight_kg = $3,
         start_date = COALESCE($4::date, start_date),
         target_date = $5::date
     WHERE id = $1 AND user_id = $2
     RETURNING id, user_id, target_weight_kg, start_date, target_date, created_at`,
    [goalId, userId, targetWeightKg, startDate || null, targetDate || null],
  );
  return result.rows[0];
}

export async function deleteGoal(goalId, userId) {
  const result = await pool.query(
    "DELETE FROM goals WHERE id = $1 AND user_id = $2 RETURNING id",
    [goalId, userId],
  );
  return result.rows[0];
}
