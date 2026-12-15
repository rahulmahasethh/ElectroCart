import { api } from "./client";

export function getFeaturedProducts() {
  return api("/products/featured");
}
