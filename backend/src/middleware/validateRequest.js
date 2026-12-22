import fs from "node:fs/promises";
import { AppError } from "../utils/AppError.js";

export function validateRequest(validatorFn) {
  return async function (req, res, next) {
    const errorMessage = validatorFn(req.body);
    if (errorMessage) {
      if (req.file?.path) {
        await fs.unlink(req.file.path).catch(() => {});
      }
      return next(new AppError(errorMessage, 400));
    }
    next();
  };
}
