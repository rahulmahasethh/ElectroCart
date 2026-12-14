import { Router } from "express";
import {
  getFeaturedProducts,
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { validateProduct } from "../utils/validator.js";

const router = Router();

router.get("/featured", getFeaturedProducts);
router.get("/", getProducts);
router.get("/:id", getProductById);

router.post(
  "/",
  protect,
  authorize("admin"),
  validateRequest(validateProduct),
  createProduct
);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  validateRequest(validateProduct),
  updateProduct
);
router.delete("/:id", protect, authorize("admin"), deleteProduct);

export default router;
