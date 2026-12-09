import { Router } from "express";
import { getFeaturedProducts } from "../controllers/productController.js";

const router = Router();

router.get("/featured", getFeaturedProducts);

export default router;
