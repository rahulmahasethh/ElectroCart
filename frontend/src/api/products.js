import { api } from "./client";

export function getFeaturedProducts() {
  return api("/products/featured");
}

export function getProducts({ search = "", category = "All" } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set("search", search.trim());
  if (category && category !== "All") params.set("category", category);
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
