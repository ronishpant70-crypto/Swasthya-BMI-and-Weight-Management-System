import pool from "../config/db.js";

export async function createBmiCategoriesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bmi_categories (
      id SERIAL PRIMARY KEY,
      category_name VARCHAR(50) UNIQUE NOT NULL,
      min_bmi DECIMAL(4, 1) NOT NULL,
      max_bmi DECIMAL(4, 1)
    )
  `);
}

const DEFAULT_CATEGORIES = [
  { name: "Underweight", min: 0.0, max: 18.4 },
  { name: "Normal Weight", min: 18.5, max: 24.9 },
  { name: "Overweight", min: 25.0, max: 29.9 },
  { name: "Obese", min: 30.0, max: null },
];

export async function seedBmiCategories() {
  for (const cat of DEFAULT_CATEGORIES) {
    await pool.query(
      `INSERT INTO bmi_categories (category_name, min_bmi, max_bmi)
       VALUES ($1, $2, $3)
       ON CONFLICT (category_name) DO NOTHING`,
      [cat.name, cat.min, cat.max],
    );
  }
}

export async function getAllBmiCategories() {
  const result = await pool.query(
    "SELECT id, category_name, min_bmi, max_bmi FROM bmi_categories ORDER BY min_bmi ASC",
  );
  return result.rows;
}

export async function findCategoryForBmi(bmiValue) {
  const result = await pool.query(
    `SELECT id, category_name, min_bmi, max_bmi
     FROM bmi_categories
     WHERE $1 >= min_bmi
     ORDER BY min_bmi DESC
     LIMIT 1`,
    [bmiValue],
  );
  return result.rows[0];
}
