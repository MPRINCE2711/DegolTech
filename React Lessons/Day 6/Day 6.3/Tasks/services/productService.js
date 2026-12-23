import { request } from "./apiClient.js";

export function getProductsByCategory(category, signal) {
  return request(`/products/category/${encodeURIComponent(category)}`, { signal });
}
