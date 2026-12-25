import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  validateRegister,
  validateLogin,
  validateProfileUpdate,
} from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  findById,
  updateUserProfile,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function register(req, res) {
  if (!req.file) {
    throw new AppError("A profile picture is required", 400);
  }
  const error = validateRegister(req.body);
  if (error) {
    await removeUpload(`avatars/${req.file.filename}`);
    throw new AppError(error, 400);
  }

  const fullName = (req.body.full_name ?? req.body.name).trim();
  const email = req.body.email.trim().toLowerCase();
  const gender = req.body.gender
    ? req.body.gender.trim().toLowerCase()
    : null;
  const dateOfBirth = req.body.date_of_birth || null;
  const heightCm =
    req.body.height_cm !== undefined &&
    req.body.height_cm !== null &&
    req.body.height_cm !== ""
      ? Number(req.body.height_cm)
      : null;

  const existing = await findByEmail(email);
  if (existing) {
    await removeUpload(`avatars/${req.file.filename}`);
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  let user;
  try {
    user = await createUser({
      fullName,
      email,
      passwordHash,
      gender,
      dateOfBirth,
      heightCm,
      avatarPath: `avatars/${req.file.filename}`,
    });
  } catch (error) {
    await removeUpload(`avatars/${req.file.filename}`);
    throw error;
  }

  res.status(201).json({ message: "Registered successfully", user });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      gender: user.gender,
      date_of_birth: user.date_of_birth,
      height_cm: user.height_cm,
      avatar_path: user.avatar_path,
      role: user.role,
      created_at: user.created_at,
    },
  });
}

export async function me(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  res.json({ user });
}

export async function updateProfile(req, res) {
  const error = validateProfileUpdate(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const fullNameRaw = req.body.full_name ?? req.body.name;
  const user = await updateUserProfile(req.userId, {
    fullName: fullNameRaw ? fullNameRaw.trim() : null,
    gender: req.body.gender ? req.body.gender.trim().toLowerCase() : null,
    dateOfBirth: req.body.date_of_birth || null,
    heightCm:
      req.body.height_cm !== undefined &&
      req.body.height_cm !== null &&
      req.body.height_cm !== ""
        ? Number(req.body.height_cm)
        : null,
  });

  if (!user) {
    throw new AppError("User not found", 404);
  }

  res.json({ message: "Profile updated", user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}
