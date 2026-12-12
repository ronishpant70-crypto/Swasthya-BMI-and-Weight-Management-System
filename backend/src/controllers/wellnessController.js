import { AppError } from "../utils/AppError.js";
import { getAllBmiCategories } from "../models/bmiCategoryModel.js";
import { getHealthTips } from "../models/healthTipModel.js";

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
