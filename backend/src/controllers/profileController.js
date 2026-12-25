import { AppError } from "../utils/AppError.js";
import { setAvatar } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function updateAvatar(req, res) {
  if (!req.file) throw new AppError("Choose an image to upload", 400);
  const nextPath = `avatars/${req.file.filename}`;
  const previousPath = req.user.avatar_path;
  try {
    const user = await setAvatar(req.user.id, nextPath);
    await removeUpload(previousPath);
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(nextPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  if (req.user.role !== "admin") {
    throw new AppError("Users must keep a profile picture", 400);
  }
  const user = await setAvatar(req.user.id, null);
  await removeUpload(req.user.avatar_path);
  res.json({ message: "Profile picture removed", user });
}
