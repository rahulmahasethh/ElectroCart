import { api } from "./client";

export function getFeaturedProducts() {
  return api("/products/featured");
}

export function getProducts({ search = "", category = "All", sort = "" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (category && category !== "All") params.set("category", category);
  if (sort) params.set("sort", sort);
  const query = params.toString();
  return api(`/products${query ? `?${query}` : ""}`);
}

export function getProductById(id) {
  return api(`/products/${id}`);
}

export function createProduct(data) {
  return api("/products", { method: "POST", body: data });
}

export function updateProduct(id, data) {
  return api(`/products/${id}`, { method: "PUT", body: data });
}

export function deleteProduct(id) {
  return api(`/products/${id}`, { method: "DELETE" });
}

export function uploadProductImage(id, formData) {
  return api(`/products/${id}/image`, { method: "POST", body: formData });
}

export function uploadProductManual(id, formData) {
  return api(`/products/${id}/manual`, { method: "PUT", body: formData });
}

export function removeProductManual(id) {
  return api(`/products/${id}/manual`, { method: "DELETE" });
}

export function manualUrl(id) {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
  return `${apiUrl}/products/${id}/manual`;
}

export function getInterestedUsers(id) {
  return api(`/products/${id}/interested`);
}

export function saveProductWishlist(id) {
  return api(`/products/${id}/wishlist`, { method: "POST" });
}

export function removeProductWishlist(id) {
  return api(`/products/${id}/wishlist`, { method: "DELETE" });
}

export function getMySavedProducts() {
  return api("/products/wishlist/mine");
}
