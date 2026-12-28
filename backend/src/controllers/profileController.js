import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  findPasswordHashById,
  setAvatar,
  updateName,
  updatePassword,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }

  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;

  try {
    const user = await setAvatar(req.user.id, newPath);
    if (oldPath && oldPath !== newPath) {
      await removeUpload(oldPath);
    }
    res.json({ message: "Profile picture updated", user });
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
}

export async function deleteAvatar(req, res) {
  if (req.user.role !== "admin") {
    throw new AppError(
      "Profile picture is mandatory for customer accounts. Upload a new image to replace it.",
      400
    );
  }

  const oldPath = req.user.avatar_path;
  const user = await setAvatar(req.user.id, null);
  await removeUpload(oldPath);

  res.json({ message: "Profile picture removed", user });
}

export async function updateProfile(req, res) {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (name.length < 2 || name.length > 100) {
    throw new AppError("Full name must be between 2 and 100 characters", 400);
  }

  const user = await updateName(req.user.id, name);
  res.json({ message: "Profile name updated", user });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body ?? {};
  if (typeof currentPassword !== "string" || !currentPassword) {
    throw new AppError("Current password is required", 400);
  }
  if (typeof newPassword !== "string" || newPassword.length < 8) {
    throw new AppError("New password must be at least 8 characters", 400);
  }
  if (newPassword.length > 72) {
    throw new AppError("New password must be at most 72 characters", 400);
  }
  if (currentPassword === newPassword) {
    throw new AppError("New password must be different from current password", 400);
  }

  const hash = await findPasswordHashById(req.user.id);
  const matches = hash ? await bcrypt.compare(currentPassword, hash) : false;
  if (!matches) {
    throw new AppError("Current password is incorrect", 401);
  }

  const newHash = await bcrypt.hash(newPassword, 10);
  await updatePassword(req.user.id, newHash);
  res.json({ message: "Password changed successfully" });
}
