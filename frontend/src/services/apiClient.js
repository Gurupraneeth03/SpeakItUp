const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(
  /\/+$/,
  ''
);

/**
 * Performs a JSON request against the SpeakItUp backend API.
 *
 * @param {string} path - API path relative to the base URL (e.g. "/health").
 * @param {RequestInit} [options] - Optional fetch configuration.
 * @returns {Promise<unknown>} Parsed JSON response payload.
 */
export async function apiRequest(path, options = {}) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }

  return response.json();
}

/**
 * Checks backend API health status.
 *
 * @returns {Promise<unknown>} Health payload from the backend.
 */
export function checkHealth() {
  return apiRequest('/health');
}
