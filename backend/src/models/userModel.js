import pool from "../config/db.js";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      gender VARCHAR(20)
        CHECK (gender IN ('male', 'female', 'other')),
      date_of_birth DATE,
      height_cm DECIMAL(5, 2),
      avatar_path TEXT,
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('admin', 'user')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT");
}

const PUBLIC_COLUMNS =
  "id, full_name, email, gender, date_of_birth, height_cm, avatar_path, role, created_at";

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createUser({
  fullName,
  email,
  passwordHash,
  gender = null,
  dateOfBirth = null,
  heightCm = null,
  avatarPath,
}) {
  const result = await pool.query(
    `INSERT INTO users (full_name, email, password_hash, gender, date_of_birth, height_cm, avatar_path)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${PUBLIC_COLUMNS}`,
    [fullName, email, passwordHash, gender, dateOfBirth, heightCm, avatarPath],
  );
  return result.rows[0];
}

export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE users SET avatar_path = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id, avatarPath],
  );
  return result.rows[0];
}

export async function updateUserProfile(
  id,
  { fullName, gender, dateOfBirth, heightCm },
) {
  const result = await pool.query(
    `UPDATE users
     SET full_name = COALESCE($2, full_name),
         gender = COALESCE($3, gender),
         date_of_birth = COALESCE($4::date, date_of_birth),
         height_cm = COALESCE($5, height_cm)
     WHERE id = $1
     RETURNING ${PUBLIC_COLUMNS}`,
    [id, fullName ?? null, gender ?? null, dateOfBirth ?? null, heightCm ?? null],
  );
  return result.rows[0];
}

export async function upsertAdmin(fullName, email, passwordHash) {
  const result = await pool.query(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE
       SET full_name = EXCLUDED.full_name,
           password_hash = EXCLUDED.password_hash,
           role = 'admin'
     RETURNING ${PUBLIC_COLUMNS}`,
    [fullName, email, passwordHash],
  );
  return result.rows[0];
}
