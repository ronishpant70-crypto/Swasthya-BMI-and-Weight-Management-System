import pool from "../config/db.js";

export async function createUserRecordsTable() {
  const tables = await pool.query(
    "SELECT to_regclass('public.students') AS old_table, to_regclass('public.user_records') AS new_table",
  );
  const { old_table: oldTable, new_table: newTable } = tables.rows[0];
  if (oldTable && !newTable) {
    await pool.query("ALTER TABLE students RENAME TO user_records");
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS user_records (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      plan VARCHAR(100) NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  const columns = await pool.query(
    `SELECT column_name FROM information_schema.columns
     WHERE table_schema = 'public' AND table_name = 'user_records'`,
  );
  const columnNames = new Set(columns.rows.map((row) => row.column_name));
  if (columnNames.has("course") && !columnNames.has("plan")) {
    await pool.query("ALTER TABLE user_records RENAME COLUMN course TO plan");
  }

  await pool.query("DROP INDEX IF EXISTS students_name_course_unique");
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS user_records_name_plan_unique
    ON user_records (LOWER(name), LOWER(plan))
  `);
}

export async function findAll({ plan, search } = {}) {
  const conditions = [];
  const values = [];
  if (typeof plan === "string" && plan.trim()) {
    values.push(plan.trim().toLowerCase());
    conditions.push(`LOWER(plan) = $${values.length}`);
  }
  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(`LOWER(name) LIKE $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT * FROM user_records ${where} ORDER BY id`,
    values,
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query("SELECT * FROM user_records WHERE id = $1", [id]);
  return result.rows[0];
}

export async function create(name, plan) {
  const result = await pool.query(
    "INSERT INTO user_records (name, plan) VALUES ($1, $2) RETURNING *",
    [name, plan],
  );
  return result.rows[0];
}

export async function update(id, name, plan) {
  const result = await pool.query(
    "UPDATE user_records SET name = $1, plan = $2 WHERE id = $3 RETURNING *",
    [name, plan, id],
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM user_records WHERE id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
}
