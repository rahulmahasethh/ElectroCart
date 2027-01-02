import { AppError } from "../utils/AppError.js";

export function authorize(...allowedRoles) {
  return (req, res, next) => {
    if (!req.userRole || !allowedRoles.includes(req.userRole)) {
      throw new AppError(
        "Access denied: you do not have permission to perform this action",
        403
      );
    }
    next();
  };
}
