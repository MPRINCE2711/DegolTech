import { request } from "./apiClient.js";

export function getUsers(limit = 30, signal) {
  return request(`/users?limit=${limit}`, { signal });
}

export function getUserById(id, signal) {
  return request(`/users/${encodeURIComponent(id)}`, { signal });
}
