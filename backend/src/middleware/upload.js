import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

const IMAGE_TYPES = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
};

const avatarDirectory = path.join(UPLOAD_ROOT, "avatars");
fs.mkdirSync(avatarDirectory, { recursive: true });

export const uploadAvatar = multer({
  storage: multer.diskStorage({
    destination: avatarDirectory,
    filename: (req, file, callback) => {
      callback(null, `${crypto.randomUUID()}${IMAGE_TYPES[file.mimetype] || ""}`);
    },
  }),
  limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, callback) => {
    if (!IMAGE_TYPES[file.mimetype]) {
      callback(new AppError("Choose a JPG, PNG or WebP image", 400));
      return;
    }
    callback(null, true);
  },
}).single("avatar");
