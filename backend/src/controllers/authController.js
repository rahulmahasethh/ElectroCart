import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import {
  signToken,
  COOKIE_NAME,
  getCookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findAllUsers,
  findByEmail,
  findById,
} from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function register(req, res) {
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const avatarPath = req.file ? `avatars/${req.file.filename}` : null;

  if (!avatarPath) {
    throw new AppError("Profile picture is required to create an account", 400);
  }

  try {
    const existingUser = await findByEmail(email);
    if (existingUser) {
      throw new AppError("An account with this email already exists", 409);
    }

    const passwordHash = await bcrypt.hash(req.body.password, 10);
    const user = await createUser(name, email, passwordHash, true, avatarPath);

    res.status(201).json({
      message: "Account registered successfully",
      user,
    });
  } catch (error) {
    await removeUpload(avatarPath);
    throw error;
  }
}

export async function login(req, res) {
  const email = req.body.email.trim().toLowerCase();
  const rememberMe = Boolean(req.body.rememberMe);
  const user = await findByEmail(email);

  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  const token = signToken(user.id, user.role, rememberMe);
  res.cookie(COOKIE_NAME, token, getCookieOptions(rememberMe));

  res.json({
    message: "Logged in successfully",
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar_path: user.avatar_path,
      accepted_terms: user.accepted_terms,
      created_at: user.created_at,
    },
  });
}

export async function getProfile(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  res.json({ user });
}

export async function getAllUsers(req, res) {
  const users = await findAllUsers();
  res.json({ users });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}
