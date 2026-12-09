import { AppError } from "../utils/AppError.js";

export function validateRequest(validatorFn) {
  return function (req, res, next) {
    const errorMessage = validatorFn(req.body);
    if (errorMessage) {
      return next(new AppError(errorMessage, 400));
    }
    next();
  };
}
