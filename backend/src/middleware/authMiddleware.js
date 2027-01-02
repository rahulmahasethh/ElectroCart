import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

export async function protect(req, res, next) {
  let token = req.cookies?.[COOKIE_NAME];

  if (!token && req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    throw new AppError("Please log in to access this resource", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired session token", 401);
  }

  const user = await findById(decoded.id);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }

  req.user = user;
  req.userId = user.id;
  req.userRole = user.role;
  next();
}
