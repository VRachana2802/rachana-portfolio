/**
 * Vercel Serverless Function: POST /api/chat
 * Body: { messages: [{ role: 'user' | 'assistant', content: string }, ...] }
 * Response: { reply: string }
 *
 * This keeps GEMINI_API_KEY server-side only — it is never sent to the
 * browser. Set GEMINI_API_KEY in your Vercel project's Environment
 * Variables (Project Settings -> Environment Variables) before deploying.
 */
import { getAssistantReply } from "../src/server/chatHandler.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { messages } = req.body || {};
    const { reply } = await getAssistantReply(messages);
    return res.status(200).json({ reply });
  } catch (err) {
    const status = err.status || 500;
    console.error("[/api/chat]", err.message);
    return res.status(status).json({
      error:
        err.code === "NO_API_KEY"
          ? "The assistant isn't configured yet — GEMINI_API_KEY is missing on the server."
          : "The assistant couldn't respond right now. Please try again in a moment.",
    });
  }
}
