import { AppError } from "../utils/AppError.js";
import * as Product from "../models/productModel.js";
import * as Review from "../models/reviewModel.js";

function parseId(value, label = "id") {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError(`Invalid ${label}`, 400);
  }
  return id;
}

export async function listProductReviews(req, res) {
  const productId = parseId(req.params.id, "product id");
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const reviews = await Review.findByProductId(productId);
  res.json({ reviews });
}

export async function saveProductReview(req, res) {
  const productId = parseId(req.params.id, "product id");
  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const rating = Number(req.body?.rating);
  const comment =
    typeof req.body?.comment === "string" ? req.body.comment.trim() : "";

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new AppError("Rating must be a whole number between 1 and 5", 400);
  }
  if (comment.length < 5 || comment.length > 1000) {
    throw new AppError("Review comment must be between 5 and 1000 characters", 400);
  }

  const review = await Review.upsertReview(
    productId,
    req.user.id,
    rating,
    comment
  );
  res.status(201).json({
    message: "Review saved successfully",
    review,
  });
}

export async function deleteProductReview(req, res) {
  const productId = parseId(req.params.id, "product id");
  const reviewId = parseId(req.params.reviewId, "review id");

  const existing = await Review.findReviewById(reviewId);
  if (!existing || existing.product_id !== productId) {
    throw new AppError("Review not found", 404);
  }

  if (existing.user_id !== req.user.id && req.user.role !== "admin") {
    throw new AppError("You can only delete your own reviews", 403);
  }

  await Review.removeReview(reviewId, productId);
  res.json({ message: "Review deleted successfully" });
}
