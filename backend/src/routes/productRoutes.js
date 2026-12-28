import { Router } from "express";
import {
  getFeaturedProducts,
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImageHandler,
  uploadProductManualHandler,
  deleteProductManualHandler,
  downloadProductManualHandler,
  saveProductToWishlist,
  removeProductFromWishlist,
  getMySavedProducts,
  getInterestedUsers,
} from "../controllers/productController.js";
import {
  listProductReviews,
  saveProductReview,
  deleteProductReview,
} from "../controllers/reviewController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { uploadPdf, uploadProductImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { validateProduct } from "../utils/validator.js";

const router = Router();

router.get("/featured", getFeaturedProducts);
router.get("/wishlist/mine", protect, getMySavedProducts);
router.get("/", getProducts);
router.get("/:id/manual", downloadProductManualHandler);
router.get("/:id/reviews", listProductReviews);
router.post("/:id/reviews", protect, saveProductReview);
router.delete("/:id/reviews/:reviewId", protect, deleteProductReview);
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
router.post(
  "/:id/image",
  protect,
  authorize("admin"),
  uploadProductImage,
  checkFileSignature,
  uploadProductImageHandler
);
router.put(
  "/:id/manual",
  protect,
  authorize("admin"),
  uploadPdf,
  checkFileSignature,
  uploadProductManualHandler
);
router.delete(
  "/:id/manual",
  protect,
  authorize("admin"),
  deleteProductManualHandler
);
router.post("/:id/wishlist", protect, saveProductToWishlist);
router.delete("/:id/wishlist", protect, removeProductFromWishlist);
router.get(
  "/:id/interested",
  protect,
  authorize("admin"),
  getInterestedUsers
);
router.delete("/:id", protect, authorize("admin"), deleteProduct);

export default router;
