import pool from "../src/config/db.js";

try {
  const result = await pool.query(
    "SELECT id, full_name, email, gender, date_of_birth, height_cm, role, created_at FROM users ORDER BY id",
  );
  console.table(result.rows);
} finally {
  await pool.end();
}
