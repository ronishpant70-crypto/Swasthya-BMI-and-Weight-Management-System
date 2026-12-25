import { AppError } from "../utils/AppError.js";
import { validateGoal } from "../utils/validator.js";
import {
  getGoalsByUser,
  createGoal,
  updateGoal,
  deleteGoal,
} from "../models/goalModel.js";

export async function listGoals(req, res) {
  const goals = await getGoalsByUser(req.userId);
  res.json({ goals });
}

export async function editGoal(req, res) {
  const goalId = Number(req.params.id);
  if (!Number.isInteger(goalId) || goalId <= 0) {
    throw new AppError("Invalid goal ID", 400);
  }
  const error = validateGoal(req.body);
  if (error) throw new AppError(error, 400);
  const goal = await updateGoal({
    goalId,
    userId: req.userId,
    targetWeightKg: Number(req.body.target_weight_kg),
    startDate: req.body.start_date || null,
    targetDate: req.body.target_date || null,
  });
  if (!goal) throw new AppError("Goal not found", 404);
  res.json({ message: "Goal updated", goal });
}

export async function addGoal(req, res) {
  const error = validateGoal(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const goal = await createGoal({
    userId: req.userId,
    targetWeightKg: Number(req.body.target_weight_kg),
    startDate: req.body.start_date || null,
    targetDate: req.body.target_date || null,
  });

  res.status(201).json({ message: "Goal saved", goal });
}

export async function removeGoal(req, res) {
  const goalId = Number(req.params.id);
  if (!Number.isInteger(goalId) || goalId <= 0) {
    throw new AppError("Invalid goal ID", 400);
  }

  const deleted = await deleteGoal(goalId, req.userId);
  if (!deleted) {
    throw new AppError("Goal not found", 404);
  }

  res.json({ message: "Goal deleted" });
}
