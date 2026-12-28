import { Router } from "express";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  updateAvatar,
  deleteAvatar,
  updateProfile,
  changePassword,
} from "../controllers/profileController.js";
import { uploadAvatar } from "../middleware/upload.js";

const router = Router();

router.put("/", updateProfile);
router.put("/password", changePassword);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
