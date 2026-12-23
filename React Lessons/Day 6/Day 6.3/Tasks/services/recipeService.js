import { request } from "./apiClient.js";

export function getRecipes(limit = 12, signal) {
  return request(`/recipes?limit=${limit}`, { signal });
}

export function searchRecipes(query, signal) {
  return request(`/recipes/search?q=${encodeURIComponent(query)}&limit=16`, {
    signal,
  });
}

export function getRecipeById(id, signal) {
  return request(`/recipes/${encodeURIComponent(id)}`, { signal });
}
