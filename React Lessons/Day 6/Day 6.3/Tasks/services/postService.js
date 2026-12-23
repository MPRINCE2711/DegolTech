import { request } from "./apiClient.js";

const POSTS_BASE_URL =
  import.meta.env.VITE_POSTS_API_URL || "https://jsonplaceholder.typicode.com";

export function getPosts(limit = 10, signal) {
  return request(`/posts?_limit=${limit}`, { signal }, POSTS_BASE_URL);
}

export function getCommentsByPost(postId, signal) {
  return request(
    `/posts/${encodeURIComponent(postId)}/comments`,
    { signal },
    POSTS_BASE_URL
  );
}
