import { request } from "./apiClient.js";

export function getUsers(limit = 10, signal) {
  return request(`/users?limit=${limit}`, { signal });
}
