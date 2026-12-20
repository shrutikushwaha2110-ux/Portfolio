export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export function isAiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}

interface GeminiPart {
  text?: string;
  thought?: boolean;
}

export async function askGemini(systemPrompt: string, history: ChatTurn[]): Promise<string> {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw new Error("Missing Gemini key");
  const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.1-flash-lite";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt + "\nRespond in plain text, without Markdown formatting." }] },
        contents: history.map(({ role, content }) => ({
          role: role === "assistant" ? "model" : "user",
          parts: [{ text: content }],
        })),
        generationConfig: { maxOutputTokens: 700 },
      }),
    }
  );
  if (!response.ok) throw new Error(`Gemini HTTP ${response.status}`);
  const data = await response.json();
  const candidate = data.candidates?.[0];
  const parts: GeminiPart[] = candidate?.content?.parts ?? [];
  const reply = parts.filter(part => !part.thought).map(part => part.text ?? "").join("").trim();
  if (!reply || candidate.finishReason !== "STOP") throw new Error("No complete Gemini reply");
  return reply;
}
