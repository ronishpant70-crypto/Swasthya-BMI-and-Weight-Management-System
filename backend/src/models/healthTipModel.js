import pool from "../config/db.js";

export async function createHealthTipsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS health_tips (
      id SERIAL PRIMARY KEY,
      category_id INTEGER REFERENCES bmi_categories(id) ON DELETE CASCADE,
      tip_title VARCHAR(100) NOT NULL,
      tip_text TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

const DEFAULT_TIPS_BY_CATEGORY = {
  Underweight: [
    {
      title: "Balanced Eating",
      text: "Include nutrient-dense meals with whole grains, healthy fats, nuts, dairy, and lean proteins to support steady weight gain.",
    },
    {
      title: "Hydration",
      text: "Stay hydrated with 2–2.5 liters of water daily, drinking fluids between meals so they do not crowd out appetite.",
    },
    {
      title: "Physical Activity",
      text: "Prioritize progressive strength training 2–3 times weekly to build lean muscle mass rather than excessive cardio.",
    },
    {
      title: "Sleep & Rest",
      text: "Aim for 7–9 hours of consistent sleep each night to support muscle recovery and healthy hormone balance.",
    },
  ],
  "Normal Weight": [
    {
      title: "Balanced Eating",
      text: "Eat whole grains and lean proteins with each meal, and include colorful vegetables and fresh fiber daily.",
    },
    {
      title: "Hydration",
      text: "Drink 2–2.5 liters of water throughout the day and keep a refillable water bottle within sight.",
    },
    {
      title: "Physical Activity",
      text: "Aim for 30 minutes of moderate exercise or brisk walking daily and take short walking breaks during prolonged desk work.",
    },
    {
      title: "Sleep & Rest",
      text: "Aim for 7–8 hours of consistent, quality sleep and avoid digital screens 45 minutes before bedtime.",
    },
  ],
  Overweight: [
    {
      title: "Balanced Eating",
      text: "Focus on high-fiber vegetables, lean proteins, and portion awareness to create a gentle, sustainable calorie deficit.",
    },
    {
      title: "Hydration",
      text: "Drink water before meals and replace sugary beverages with plain water or unsweetened herbal tea.",
    },
    {
      title: "Physical Activity",
      text: "Combine daily brisk walking with light resistance exercises to boost energy expenditure while protecting joints.",
    },
    {
      title: "Sleep & Rest",
      text: "Maintain regular sleep hours (7–8 hours) because poor sleep increases cravings and disrupts appetite regulation.",
    },
  ],
  Obese: [
    {
      title: "Balanced Eating",
      text: "Build balanced plates with half non-starchy vegetables, lean protein, and whole foods, and consult a healthcare provider for personalized guidance.",
    },
    {
      title: "Hydration",
      text: "Stay consistently hydrated with 2–2.5 liters of water daily and avoid liquid calories from sodas or sweetened juices.",
    },
    {
      title: "Physical Activity",
      text: "Start with low-impact daily movement such as short walks or swimming, gradually increasing duration as comfort improves.",
    },
    {
      title: "Sleep & Rest",
      text: "Prioritize restorative 7–8 hour sleep routines and stress-reduction habits to support steady metabolic health.",
    },
  ],
};

export async function seedHealthTips() {
  const countResult = await pool.query(
    "SELECT COUNT(*)::int AS count FROM health_tips",
  );
  if (countResult.rows[0].count > 0) return;

  const catResult = await pool.query(
    "SELECT id, category_name FROM bmi_categories",
  );
  const categoryMap = new Map(
    catResult.rows.map((row) => [row.category_name, row.id]),
  );

  for (const [categoryName, tips] of Object.entries(DEFAULT_TIPS_BY_CATEGORY)) {
    const categoryId = categoryMap.get(categoryName);
    if (!categoryId) continue;
    for (const tip of tips) {
      await pool.query(
        `INSERT INTO health_tips (category_id, tip_title, tip_text)
         VALUES ($1, $2, $3)`,
        [categoryId, tip.title, tip.text],
      );
    }
  }
}

export async function getHealthTips(categoryId = null) {
  if (categoryId) {
    const result = await pool.query(
      `SELECT ht.id, ht.category_id, bc.category_name, ht.tip_title, ht.tip_text
       FROM health_tips ht
       LEFT JOIN bmi_categories bc ON bc.id = ht.category_id
       WHERE ht.category_id = $1
       ORDER BY ht.id ASC`,
      [categoryId],
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT ht.id, ht.category_id, bc.category_name, ht.tip_title, ht.tip_text
     FROM health_tips ht
     LEFT JOIN bmi_categories bc ON bc.id = ht.category_id
     ORDER BY ht.category_id ASC, ht.id ASC`,
  );
  return result.rows;
}

export async function createHealthTip({ categoryId, title, text }) {
  const result = await pool.query(
    `INSERT INTO health_tips (category_id, tip_title, tip_text)
     VALUES ($1, $2, $3)
     RETURNING id, category_id, tip_title, tip_text, created_at`,
    [categoryId || null, title, text],
  );
  return result.rows[0];
}

export async function updateHealthTip(id, { categoryId, title, text }) {
  const result = await pool.query(
    `UPDATE health_tips
     SET category_id = $2, tip_title = $3, tip_text = $4
     WHERE id = $1
     RETURNING id, category_id, tip_title, tip_text, created_at`,
    [id, categoryId || null, title, text],
  );
  return result.rows[0];
}

export async function deleteHealthTip(id) {
  const result = await pool.query(
    "DELETE FROM health_tips WHERE id = $1 RETURNING id",
    [id],
  );
  return result.rows[0];
}
