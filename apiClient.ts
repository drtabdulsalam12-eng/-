export interface TokenProvider {
  getAccessToken: () => string | null;
  onUnauthorized?: () => void;
}

let tokenProvider: TokenProvider = { getAccessToken: () => null };

export function configureApiClient(provider: TokenProvider) {
  tokenProvider = provider;
}

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, "") ?? "";

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  if (!BASE_URL) {
    throw new Error("PENDING_BACKEND_INTEGRATION: Set VITE_API_BASE_URL to connect your local API.");
  }
  const headers = new Headers(init.headers);
  if (!headers.has("Content-Type") && init.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  const token = tokenProvider.getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${BASE_URL}${path}`, { ...init, headers, credentials: "include" });
  if (response.status === 401) tokenProvider.onUnauthorized?.();
  if (!response.ok) throw new Error((await response.text()) || `HTTP_${response.status}`);
  return (await response.json()) as T;
}
