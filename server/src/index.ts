import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app.js";
import { isAiConfigured } from "./services/geminiClient.js";

const PORT = Number(process.env.PORT) || 5174;

const app = createApp();

app.listen(PORT, () => {
  console.log(`Portfolio API listening on port ${PORT}`);
  console.log(
    isAiConfigured()
      ? "Gemini AI chat: enabled"
      : "Gemini AI chat: DISABLED (no GEMINI_API_KEY) — chatbot will use keyword fallback mode"
  );
});
