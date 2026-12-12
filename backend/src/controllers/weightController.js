import { AppError } from "../utils/AppError.js";
import { validateWeightRecord } from "../utils/validator.js";
import { findById } from "../models/userModel.js";
import { findCategoryForBmi } from "../models/bmiCategoryModel.js";
import {
  getWeightRecordsByUser,
  createWeightRecord,
  deleteWeightRecord,
} from "../models/weightRecordModel.js";

export async function listWeights(req, res) {
  const records = await getWeightRecordsByUser(req.userId);
  res.json({ records });
}

export async function addWeight(req, res) {
  const error = validateWeightRecord(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User not found", 404);
  }

  const heightCm =
    req.body.height_cm !== undefined &&
    req.body.height_cm !== null &&
    req.body.height_cm !== ""
      ? Number(req.body.height_cm)
      : Number(user.height_cm);

  if (!Number.isFinite(heightCm) || heightCm <= 0) {
    throw new AppError(
      "Height (cm) is required on your profile or in the request to calculate BMI",
      400,
    );
  }

  const weightKg = Number(req.body.weight_kg);
  const heightMeters = heightCm / 100;
  const bmiValue = Number((weightKg / (heightMeters * heightMeters)).toFixed(1));

  const category = await findCategoryForBmi(bmiValue);
  if (!category) {
    throw new AppError("BMI category configuration not found", 500);
  }

  const record = await createWeightRecord({
    userId: req.userId,
    categoryId: category.id,
    weightKg,
    bmiValue,
    note: req.body.note ? String(req.body.note).trim() : null,
    recordDate: req.body.record_date || null,
  });

  res.status(201).json({
    message: "Weight record saved",
    record: { ...record, category_name: category.category_name },
  });
}

export async function removeWeight(req, res) {
  const recordId = Number(req.params.id);
  if (!Number.isInteger(recordId) || recordId <= 0) {
    throw new AppError("Invalid record ID", 400);
  }

  const deleted = await deleteWeightRecord(recordId, req.userId);
  if (!deleted) {
    throw new AppError("Weight record not found", 404);
  }

  res.json({ message: "Weight record deleted" });
}
