import { Router } from "express";
import {
  register,
  login,
  logout,
  getProfile,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { validateLogin, validateRegister } from "../utils/validator.js";

const router = Router();

router.post("/register", validateRequest(validateRegister), register);
router.post("/login", validateRequest(validateLogin), login);
router.post("/logout", logout);
router.get("/profile", protect, getProfile);
router.get("/me", protect, getProfile);

export default router;
