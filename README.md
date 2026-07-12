# Rachana Valluri — Portfolio

A single-page portfolio built with React + Vite + Tailwind CSS, featuring a
real AI-powered portfolio assistant (not a keyword-matching FAQ bot).

## AI Portfolio Assistant

The chatbot is powered by Google's **Gemini 2.0 Flash** (free tier, no card
required) and answers naturally, in Markdown, using **only** the facts in
`src/data/portfolioData.js`. It:

- Understands intent/synonyms (e.g. "coding agent", "autonomous coding",
  "GitHub AI" all resolve to the AI Software Engineer project) via a small
  semantic-search layer (`src/utils/semanticSearch.js`) — no hard-coded
  keyword rules.
- Politely declines anything unrelated to Rachana's portfolio.
- Remembers the current conversation, so "explain it in short" after a
  detailed answer works correctly.
- Has thinking/typing animations, suggested questions, copy-to-clipboard,
  Enter-to-send / Shift+Enter-for-newline, persisted chat history, and full
  dark-mode support.

### How it's wired

- `src/data/portfolioData.js` — the single source of truth for everything
  the assistant may talk about (about, education, experience, skills,
  projects, achievements, certifications, contact, resume).
- `src/utils/semanticSearch.js` — lightweight, dependency-free retrieval
  that finds the most relevant portfolio entries for a given question.
- `src/server/chatHandler.js` — builds the system prompt (base summary +
  focused full detail for whatever's relevant) and calls the Gemini API.
  This is the **only** place that talks to Gemini — both the Vercel
  function and the local dev server import it, so there's no duplicated
  logic.
- `api/chat.js` — the Vercel serverless function used in production.
- `vite.config.js` — adds a dev-only middleware that mirrors `api/chat.js`,
  so the assistant works with a plain `npm run dev` too.
- `src/components/PortfolioAssistant.jsx` — the chat UI.

### Getting a free Gemini API key

1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with a Google account
3. Click **Create API key** — no billing/card required for the free tier
4. Copy the key

### Setting your API key

```bash
cp .env.example .env
# then edit .env and paste your real Gemini key
```

For Vercel, set `GEMINI_API_KEY` under **Project Settings → Environment
Variables** instead of committing a `.env` file.

## Local development

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173). The chat
widget (bottom-right) will work locally as long as `.env` has a valid
`GEMINI_API_KEY`.

## Production build

```bash
npm run build
npm run preview   # optional local preview of the production build
```

## Deploy to Vercel

**One-click:**
1. Push this folder to a GitHub/GitLab/Bitbucket repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Add the `GEMINI_API_KEY` environment variable in the import screen (or
   Project Settings afterward).
4. Vercel auto-detects Vite (via `vercel.json`/framework preset) — click
   **Deploy**. The `/api/chat` route is automatically deployed as a
   serverless function.

**Or via CLI:**
```bash
npm i -g vercel
vercel env add GEMINI_API_KEY
vercel --prod
```

All other assets (including the resume PDF) are embedded directly in the
code — no extra configuration needed beyond the one environment variable.

## Tech stack
- React 18 + Vite 6 + Tailwind CSS 3
- lucide-react (icons), react-markdown + remark-gfm (chat formatting)
- Google Gemini 2.0 Flash via a Vercel serverless function
