// ==========================================================
// ♾️ client.ts | PinealMind™ HTTP Client (Frontend SDK)
// ==========================================================
// 🧠 Purpose:
// Creates a single Axios client for all PinealMind calls.
//
// 🔒 MVP Storage:
// Token stored in localStorage. Swap to httpOnly cookies later.
// ==========================================================

import axios, { type AxiosInstance } from "axios";

const DEFAULT_ROOT = "http://localhost:5050/api";
const ROOT = import.meta.env.VITE_PINEALMIND_API_URL ?? DEFAULT_ROOT;

export const TOKEN_KEY = "pinealToken";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
  pinealMindClient.defaults.headers.common.Authorization = `Bearer ${token}`;
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  delete pinealMindClient.defaults.headers.common.Authorization;
}

export const pinealMindClient: AxiosInstance = axios.create({
  baseURL: ROOT,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach existing token on load (if present)
const existing = getToken();
if (existing) {
  pinealMindClient.defaults.headers.common.Authorization = `Bearer ${existing}`;
}
