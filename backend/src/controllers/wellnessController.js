import { AppError } from "../utils/AppError.js";
import { getAllBmiCategories } from "../models/bmiCategoryModel.js";
import {
  createHealthTip,
  deleteHealthTip,
  getHealthTips,
  updateHealthTip,
} from "../models/healthTipModel.js";

export async function listBmiCategories(req, res) {
  const categories = await getAllBmiCategories();
  res.json({ categories });
}

export async function listHealthTips(req, res) {
  const rawCategoryId = req.query.categoryId;
  let categoryId = null;

  if (rawCategoryId !== undefined && rawCategoryId !== "") {
    categoryId = Number(rawCategoryId);
    if (!Number.isInteger(categoryId) || categoryId <= 0) {
      throw new AppError("Invalid categoryId query parameter", 400);
    }
  }

  const tips = await getHealthTips(categoryId);
  res.json({ tips });
}

function validateTip(body) {
  if (typeof body?.tip_title !== "string" || !body.tip_title.trim()) {
    return "Tip title is required";
  }
  if (body.tip_title.trim().length > 100) return "Tip title must be at most 100 characters";
  if (typeof body?.tip_text !== "string" || !body.tip_text.trim()) {
    return "Tip text is required";
  }
  if (body.tip_text.trim().length > 2000) return "Tip text must be at most 2000 characters";
  if (body.category_id && (!Number.isInteger(Number(body.category_id)) || Number(body.category_id) < 1)) {
    return "Category ID must be a positive integer";
  }
  return null;
}

function parseTipId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid tip ID", 400);
  return id;
}

async function ensureCategoryExists(rawCategoryId) {
  if (!rawCategoryId) return null;
  const categoryId = Number(rawCategoryId);
  const categories = await getAllBmiCategories();
  if (!categories.some((category) => category.id === categoryId)) {
    throw new AppError("BMI category not found", 400);
  }
  return categoryId;
}

export async function addHealthTip(req, res) {
  const error = validateTip(req.body);
  if (error) throw new AppError(error, 400);
  const tip = await createHealthTip({
    categoryId: await ensureCategoryExists(req.body.category_id),
    title: req.body.tip_title.trim(),
    text: req.body.tip_text.trim(),
  });
  res.status(201).json({ message: "Health tip created", tip });
}

export async function editHealthTip(req, res) {
  const id = parseTipId(req.params.id);
  const error = validateTip(req.body);
  if (error) throw new AppError(error, 400);
  const tip = await updateHealthTip(id, {
    categoryId: await ensureCategoryExists(req.body.category_id),
    title: req.body.tip_title.trim(),
    text: req.body.tip_text.trim(),
  });
  if (!tip) throw new AppError("Health tip not found", 404);
  res.json({ message: "Health tip updated", tip });
}

export async function removeHealthTip(req, res) {
  const deleted = await deleteHealthTip(parseTipId(req.params.id));
  if (!deleted) throw new AppError("Health tip not found", 404);
  res.json({ message: "Health tip deleted" });
}
