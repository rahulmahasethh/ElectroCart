import { api } from "./client";

export function getProductReviews(productId) {
  return api(`/products/${productId}/reviews`);
}

export function saveProductReview(productId, { rating, comment }) {
  return api(`/products/${productId}/reviews`, {
    method: "POST",
    body: { rating, comment },
  });
}

export function deleteProductReview(productId, reviewId) {
  return api(`/products/${productId}/reviews/${reviewId}`, {
    method: "DELETE",
  });
}
