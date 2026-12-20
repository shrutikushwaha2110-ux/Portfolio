import { getFallbackReply } from "../../../server/src/services/fallbackResponder";
const API_BASE = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "") ||
  (import.meta.env.DEV ? "http://localhost:5174" : "");
export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface ChatResponse {
  reply: string;
  mode: "ai" | "fallback";
  degraded?: boolean;
}

export class ChatApiError extends Error {}

export async function sendChatMessage(
  message: string,
  history: ChatTurn[]
): Promise<ChatResponse> {
  const local = (): ChatResponse => ({ reply: getFallbackReply(message), mode: "fallback" });
  if (!API_BASE) return local();
  try {
    const res = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history: history.slice(-8) }),
      signal: AbortSignal.timeout(9000),
    });
    if (!res.ok) return local();
    const data = await res.json();
    return typeof data?.reply === "string" && data.reply.trim() ? data : local();
  } catch {
    return local();
  }
}
