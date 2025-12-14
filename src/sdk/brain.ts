// ==========================================================
// ♾️ brain.ts | PinealMind™ Brain Endpoints (Frontend SDK)
// ==========================================================
// 🧠 Purpose:
// Typed wrapper functions for PinealMind Brain endpoints.
// - sendThought()
// - getBrainStatus()
//
// 🔁 Includes:
// - auto-login if token missing
// - auto-refresh on 401 then retry once
// ==========================================================

import type {
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { pinealMindClient } from "./client";
import { ensureAuth, relogin } from "./auth";

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// ---- 401 refresh queue
let isRefreshing = false;
let queue: Array<() => void> = [];

pinealMindClient.interceptors.response.use(
  (r) => r,
  async (error: AxiosError) => {
    const original = error.config as RetryConfig | undefined;
    const status = error.response?.status;

    if (status === 401 && original && !original._retry) {
      original._retry = true;

      if (!isRefreshing) {
        isRefreshing = true;
        try {
          await relogin();
          queue.forEach((resolve) => resolve());
          queue = [];
        } finally {
          isRefreshing = false;
        }
      }

      await new Promise<void>((resolve) => queue.push(resolve));
      return pinealMindClient(original);
    }

    return Promise.reject(error);
  }
);

type ThinkResponse = {
  insight?: string;
  response?: string;
  data?: {
    insight?: string;
    response?: string;
  };
};

function extractAxiosErrorMessage(err: unknown): { status?: number; msg: string } {
  if (err && typeof err === "object") {
    const maybeAxios = err as AxiosError<{ error?: string }>;
    const status = maybeAxios.response?.status;
    const msg =
      maybeAxios.response?.data?.error ??
      maybeAxios.message ??
      "Unknown error";
    return { status, msg };
  }

  return { msg: "Unknown error" };
}

export async function sendThought(context: string): Promise<string> {
  await ensureAuth();

  try {
    // baseURL is /api so endpoint is /brain/think
    const res = await pinealMindClient.post<ThinkResponse>("/brain/think", { context });
    const d = res.data;

    return (
      d?.data?.insight ??
      d?.data?.response ??
      d?.insight ??
      d?.response ??
      "🤖 No insight returned."
    );
  } catch (err: unknown) {
    const { status, msg } = extractAxiosErrorMessage(err);
    console.error("🧠 PinealMind sendThought failed:", { status, msg });
    return "⚠️ PinealMind link failed.";
  }
}

export async function getBrainStatus(): Promise<string> {
  try {
    const res = await pinealMindClient.get<{ message?: string }>("/brain/status");
    return res.data?.message || "No status message returned.";
  } catch (err: unknown) {
    const { msg } = extractAxiosErrorMessage(err);
    console.error("🧠 Brain status failed:", msg);
    return "Brain status unavailable.";
  }
}
