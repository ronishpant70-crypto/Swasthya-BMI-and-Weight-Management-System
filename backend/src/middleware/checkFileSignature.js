import fs from "node:fs/promises";
import path from "node:path";
import { AppError } from "../utils/AppError.js";

const matchesImageSignature = (extension, buffer) => {
  if (extension === ".jpg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (extension === ".png") {
    return buffer[0] === 0x89 && buffer.toString("ascii", 1, 4) === "PNG";
  }
  if (extension === ".webp") {
    return (
      buffer.toString("ascii", 0, 4) === "RIFF" &&
      buffer.toString("ascii", 8, 12) === "WEBP"
    );
  }
  return false;
};

export async function checkFileSignature(req, res, next) {
  if (!req.file) return next();
  const buffer = Buffer.alloc(12);
  const handle = await fs.open(req.file.path, "r");
  try {
    await handle.read(buffer, 0, buffer.length, 0);
  } finally {
    await handle.close();
  }
  if (!matchesImageSignature(path.extname(req.file.filename), buffer)) {
    await fs.unlink(req.file.path);
    throw new AppError("Image content does not match its file type", 400);
  }
  next();
}
