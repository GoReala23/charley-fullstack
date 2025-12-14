// ==========================================================
// ♾️ auth.ts | PinealMind™ Auth (Frontend SDK)
// ==========================================================
// 🧠 Purpose:
// Handles login + token bootstrap for Charley FullStack™.
//
// 🔒 MVP Mode:
// Uses a dev account email/password to obtain JWT.
// Replace with real user auth UI later.
// ==========================================================

import axios from "axios";
import { setToken, getToken } from "./client";

type LoginResponse = {
  token?: string;
  accessToken?: string;
};

const DEFAULT_ROOT = "http://localhost:5050/api";
const ROOT = import.meta.env.VITE_PINEALMIND_API_URL ?? DEFAULT_ROOT;

// MVP-only credentials (do not ship in public builds)
const DEV_EMAIL = "charley@pinealmind.ai";
const DEV_PASSWORD = "neuralflow123";

export async function loginDev(): Promise<string> {
  const res = await axios.post<LoginResponse>(`${ROOT}/auth/login`, {
    email: DEV_EMAIL,
    password: DEV_PASSWORD,
  });

  const token = res.data?.token ?? res.data?.accessToken;
  if (!token) throw new Error("Login returned no token.");

  setToken(token);
  return token;
}

export async function ensureAuth(): Promise<void> {
  if (!getToken()) {
    await loginDev();
  }
}

export async function relogin(): Promise<string> {
  return loginDev();
}
