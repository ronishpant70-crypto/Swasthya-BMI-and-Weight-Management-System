import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

export function protect(req, res, next) {
  const token = req.cookies?.[COOKIE_NAME];

  if (!token) {
    throw new AppError("Not logged in", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  req.userId = decoded.id;
  next();
}

export function authorize(...allowedRoles) {
  return async function authorizeRole(req, res, next) {
    if (!req.userId) {
      throw new AppError("Not logged in", 401);
    }

    const user = await findById(req.userId);
    if (!user) {
      throw new AppError("User no longer exists", 401);
    }
    if (!allowedRoles.includes(user.role)) {
      throw new AppError("You do not have permission to perform this action", 403);
    }

    req.user = user;
    next();
  };
}
