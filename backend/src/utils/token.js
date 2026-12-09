import jwt from "jsonwebtoken";

export const COOKIE_NAME = "electrocart_token";

const baseOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

export const clearCookieOptions = baseOptions;

export function getCookieOptions(rememberMe = false) {
  const days = rememberMe ? 7 : 1;
  return {
    ...baseOptions,
    maxAge: days * 24 * 60 * 60 * 1000,
  };
}

export function signToken(userId, role = "customer", rememberMe = false) {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: rememberMe ? "7d" : process.env.JWT_EXPIRES_IN || "1d",
  });
}

export function verifyToken(token) {
  return jwt.verify(token, process.env.JWT_SECRET);
}
