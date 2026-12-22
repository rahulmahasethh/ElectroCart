import { Router } from "express";
import {
  register,
  login,
  logout,
  getProfile,
  getAllUsers,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { validateLogin, validateRegister } from "../utils/validator.js";

const router = Router();

router.post(
  "/register",
  uploadAvatar,
  checkFileSignature,
  validateRequest(validateRegister),
  register
);
router.post("/login", validateRequest(validateLogin), login);
router.post("/logout", logout);
router.get("/profile", protect, getProfile);
router.get("/me", protect, getProfile);
router.get("/users", protect, authorize("admin"), getAllUsers);

export default router;
