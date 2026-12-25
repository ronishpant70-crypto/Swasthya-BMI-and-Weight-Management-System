import { AppError } from "../utils/AppError.js";
import { validateUserRecord } from "../utils/validator.js";
import * as UserRecord from "../models/userRecordModel.js";
function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid user record ID", 400);
  }
  return id;
}
export async function getUserRecords(req, res) {
  const { plan, search } = req.query;
  const records = await UserRecord.findAll({ plan, search });
  res.json(records);
}
export async function getUserRecordById(req, res) {
  const record = await UserRecord.findById(parseId(req.params.id));
  if (!record) {
    throw new AppError("User record not found", 404);
  }
  res.json(record);
}
export async function createUserRecord(req, res) {
  const error = validateUserRecord(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const record = await UserRecord.create(
    req.body.name.trim(),
    req.body.plan.trim(),
  );
  res.status(201).json(record);
}
export async function updateUserRecord(req, res) {
  const id = parseId(req.params.id);
  const error = validateUserRecord(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const record = await UserRecord.update(
    id,
    req.body.name.trim(),
    req.body.plan.trim(),
  );
  if (!record) {
    throw new AppError("User record not found", 404);
  }
  res.json(record);
}
export async function deleteUserRecord(req, res) {
  const record = await UserRecord.remove(parseId(req.params.id));
  if (!record) {
    throw new AppError("User record not found", 404);
  }
  res.json({ message: "User record deleted", record });
}
