// ==========================================================
// ♾️ chatbot.ts | PinealMind™ Chatbot Endpoints (Frontend SDK)
// ==========================================================
// 🧠 Purpose:
// Thin typed client for the thread-aware chatbot routes.
// - listConversations()
// - getConversation()
// - think()
//
// ✅ Matches backend contract:
// POST /chatbot/think
// GET  /chatbot/conversations
// GET  /chatbot/conversations/:conversationId
// ==========================================================

import type { AxiosError } from "axios";
import { pinealMindClient } from "./client";
import { ensureAuth } from "./auth";

export type ChatMode = "chat" | "one_liner";

export type ConversationListItem = {
  conversationId: string;
  preview?: string;
  lastUpdatedAt?: string;
};

export type ChatTurn = {
  role: "user" | "assistant" | "system";
  content: string;
  createdAt?: string;
  turnIndex?: number;
};

type ListConversationsResponse = {
  conversations?: ConversationListItem[];
  data?: {
    conversations?: ConversationListItem[];
  };
};

type GetConversationResponse = {
  conversationId?: string;
  turns?: ChatTurn[];
  messages?: Array<{ role: string; content: string }>;
  data?: {
    conversationId?: string;
    turns?: ChatTurn[];
    messages?: Array<{ role: string; content: string }>;
  };
};

type ThinkResponse = {
  conversationId?: string;
  reply?: string;
  response?: string;
  insight?: string;
  data?: {
    conversationId?: string;
    reply?: string;
    response?: string;
    insight?: string;
  };
};

function extractAxiosError(err: unknown): { status?: number; msg: string } {
  const e = err as AxiosError<{ error?: string; message?: string }>;
  const status = e?.response?.status;
  const msg =
    e?.response?.data?.error ??
    e?.response?.data?.message ??
    e?.message ??
    "Unknown error";
  return { status, msg };
}

export async function listConversations(): Promise<ConversationListItem[]> {
  await ensureAuth();
  const res = await pinealMindClient.get<ListConversationsResponse>("/chatbot/conversations");
  const d = res.data;
  return d?.data?.conversations ?? d?.conversations ?? [];
}

export async function getConversation(conversationId: string, limit = 50): Promise<ChatTurn[]> {
  await ensureAuth();
  const res = await pinealMindClient.get<GetConversationResponse>(
    `/chatbot/conversations/${encodeURIComponent(conversationId)}?limit=${limit}`
  );
  const d = res.data;
  return d?.data?.turns ?? d?.turns ?? [];
}

export async function think(args: {
  message: string;
  conversationId?: string;
  mode?: ChatMode;
}): Promise<{ conversationId: string; reply: string }> {
  await ensureAuth();

  try {
    const res = await pinealMindClient.post<ThinkResponse>("/chatbot/think", {
      message: args.message,
      conversationId: args.conversationId,
      mode: args.mode ?? "chat",
    });

    const d = res.data;
    const conversationId =
      d?.data?.conversationId ?? d?.conversationId ?? args.conversationId ?? "";

    const reply =
      d?.data?.reply ??
      d?.data?.response ??
      d?.data?.insight ??
      d?.reply ??
      d?.response ??
      d?.insight ??
      "";

    if (!conversationId) throw new Error("No conversationId returned from /chatbot/think");
    if (!reply) throw new Error("No reply returned from /chatbot/think");

    return { conversationId, reply };
  } catch (err) {
    const { status, msg } = extractAxiosError(err);
    console.error("🤖 Chatbot think failed:", { status, msg });
    throw err; // important: bubble up so UI can show the *real* problem
  }
}
