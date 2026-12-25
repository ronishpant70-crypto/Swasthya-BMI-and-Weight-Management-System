import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import {
  createBmiCategoriesTable,
  seedBmiCategories,
} from "../models/bmiCategoryModel.js";
import { createWeightRecordsTable } from "../models/weightRecordModel.js";
import { createGoalsTable } from "../models/goalModel.js";
import {
  createHealthTipsTable,
  seedHealthTips,
} from "../models/healthTipModel.js";
import { createUserRecordsTable } from "../models/userRecordModel.js";
import { seedAdmin } from "./seedAdmin.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await seedAdmin();
  await createBmiCategoriesTable();
  await seedBmiCategories();
  await createWeightRecordsTable();
  await createGoalsTable();
  await createHealthTipsTable();
  await seedHealthTips();
  await createUserRecordsTable();
}
