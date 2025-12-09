// client/src/api.ts
// Small helper to call the backend API with consistent error handling.
// Uses the environment variable VITE_API_URL as the base URL.

export const API = (import.meta.env.VITE_API_URL as string) || "http://localhost:3000";

/**
 * Wrapper around fetch for calling the backend API.
 * 
 * @param path - API path starting with "/", e.g. "/api/pictures"
 * @param options - Fetch options (method, headers, body, etc.)
 * @returns Parsed JSON response, typed as generic T
 * @throws Error if the response is not ok (non-2xx)
 */
export async function api<T = unknown>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const msg = await res.text();
    throw new Error(msg || `HTTP ${res.status}`);
  }

  if (res.status === 204) {
    return null as T; // No content
  }

  return res.json() as Promise<T>;
}
