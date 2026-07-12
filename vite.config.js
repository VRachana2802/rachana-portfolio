import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dotenv from "dotenv";

// Load .env for local `npm run dev` so process.env.GEMINI_API_KEY is
// available to the dev middleware below. On Vercel, env vars are injected
// automatically and this is a no-op if no .env file exists.
dotenv.config();

/**
 * Local dev-only middleware that mirrors api/chat.js, so the chatbot works
 * end-to-end with a plain `npm run dev` (no Vercel CLI required). Both this
 * middleware and api/chat.js delegate to the same shared handler, so there
 * is exactly one implementation of the chat logic.
 */
function chatDevApiPlugin() {
  return {
    name: "chat-dev-api",
    configureServer(server) {
      server.middlewares.use("/api/chat", async (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: "Method not allowed" }));
          return;
        }
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf-8")) : {};

          const { getAssistantReply } = await server.ssrLoadModule("/src/server/chatHandler.js");
          const { reply } = await getAssistantReply(body.messages);

          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ reply }));
        } catch (err) {
          const status = err.status || 500;
          console.error("[dev /api/chat]", err.message);
          res.statusCode = status;
          res.setHeader("Content-Type", "application/json");
          res.end(
            JSON.stringify({
              error:
                err.code === "NO_API_KEY"
                  ? "The assistant isn't configured yet — set GEMINI_API_KEY in a .env file at the project root."
                  : "The assistant couldn't respond right now. Please try again in a moment.",
            })
          );
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), chatDevApiPlugin()],
});
