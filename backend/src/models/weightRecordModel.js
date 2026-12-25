import pool from "../config/db.js";

export async function createWeightRecordsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS weight_records (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      category_id INTEGER NOT NULL REFERENCES bmi_categories(id),
      weight_kg DECIMAL(5, 2) NOT NULL,
      bmi_value DECIMAL(4, 1) NOT NULL,
      note VARCHAR(255),
      record_date DATE NOT NULL DEFAULT CURRENT_DATE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function getWeightRecordsByUser(userId) {
  const result = await pool.query(
    `SELECT
       wr.id,
       wr.user_id,
       wr.category_id,
       bc.category_name,
       wr.weight_kg,
       wr.bmi_value,
       wr.note,
       wr.record_date,
       wr.created_at
     FROM weight_records wr
     JOIN bmi_categories bc ON bc.id = wr.category_id
     WHERE wr.user_id = $1
     ORDER BY wr.record_date DESC, wr.id DESC`,
    [userId],
  );
  return result.rows;
}

export async function createWeightRecord({
  userId,
  categoryId,
  weightKg,
  bmiValue,
  note = null,
  recordDate = null,
}) {
  const result = await pool.query(
    `INSERT INTO weight_records (user_id, category_id, weight_kg, bmi_value, note, record_date)
     VALUES ($1, $2, $3, $4, $5, COALESCE($6::date, CURRENT_DATE))
     RETURNING id, user_id, category_id, weight_kg, bmi_value, note, record_date, created_at`,
    [userId, categoryId, weightKg, bmiValue, note, recordDate],
  );
  return result.rows[0];
}

export async function updateWeightRecord({
  recordId,
  userId,
  categoryId,
  weightKg,
  bmiValue,
  note = null,
  recordDate,
}) {
  const result = await pool.query(
    `UPDATE weight_records
     SET category_id = $3, weight_kg = $4, bmi_value = $5,
         note = $6, record_date = COALESCE($7::date, record_date)
     WHERE id = $1 AND user_id = $2
     RETURNING id, user_id, category_id, weight_kg, bmi_value, note, record_date, created_at`,
    [recordId, userId, categoryId, weightKg, bmiValue, note, recordDate || null],
  );
  return result.rows[0];
}

export async function deleteWeightRecord(recordId, userId) {
  const result = await pool.query(
    "DELETE FROM weight_records WHERE id = $1 AND user_id = $2 RETURNING id",
    [recordId, userId],
  );
  return result.rows[0];
}
