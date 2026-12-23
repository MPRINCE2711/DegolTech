const DEFAULT_BASE_URL =
  import.meta.env.VITE_API_URL || "https://dummyjson.com";

export async function request(path, options = {}, baseUrl = DEFAULT_BASE_URL) {
  const url = `${baseUrl}${path}`;
  const response = await fetch(url, options);

  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}
