import { useEffect, useRef, useState, useCallback } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Bot, MessageCircle, Send, X, Copy, Check, RotateCcw, Sparkles } from "lucide-react";
import { PERSON } from "../data/portfolioData.js";

const STORAGE_KEY = "portfolio-assistant-history-v1";

const GREETING = {
  id: "greeting",
  role: "assistant",
  content: `Hi! I'm ${PERSON.name}'s AI portfolio assistant. Ask me anything about her projects, skills, experience, certifications, or how to get in touch.`,
};

const SUGGESTED_QUESTIONS = [
  "Tell me about yourself",
  "What projects have you built?",
  "Explain the AI Software Engineer project",
  "Which technologies do you know?",
  "What are your achievements?",
  "How can I contact you?",
];

const TYPING_CHARS_PER_TICK = 4;
const TYPING_TICK_MS = 14;

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [GREETING];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) return parsed;
    return [GREETING];
  } catch {
    return [GREETING];
  }
}

function saveHistory(messages) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    // localStorage may be unavailable (private browsing, etc.) — fail silently.
  }
}

const markdownComponents = {
  h1: ({ children }) => <h4 className="font-display font-bold text-sm mt-2 mb-1">{children}</h4>,
  h2: ({ children }) => <h4 className="font-display font-bold text-sm mt-2 mb-1">{children}</h4>,
  h3: ({ children }) => <h5 className="font-display font-semibold text-sm mt-2 mb-1">{children}</h5>,
  p: ({ children }) => <p className="mb-2 leading-relaxed last:mb-0">{children}</p>,
  ul: ({ children }) => <ul className="list-disc pl-4 mb-2 space-y-1">{children}</ul>,
  ol: ({ children }) => <ol className="list-decimal pl-4 mb-2 space-y-1">{children}</ol>,
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-blue-700 dark:text-blue-400">{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-blue-700">
      {children}
    </a>
  ),
  code: ({ children }) => (
    <code className="px-1 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-xs">{children}</code>
  ),
};

function TypingDots() {
  return (
    <div className="flex items-center gap-1 px-1 py-1" aria-label="Assistant is thinking">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-500 animate-bounce"
          style={{ animationDelay: `${i * 120}ms` }}
        />
      ))}
    </div>
  );
}

function ChatMessage({ message, isTyping, displayedContent }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const content = isTyping ? displayedContent : message.content;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be unavailable — ignore.
    }
  };

  return (
    <div className={`group flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`relative max-w-[88%] px-3.5 py-2.5 rounded-xl text-sm ${
          isUser
            ? "bg-blue-600 text-white rounded-br-sm"
            : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-bl-sm"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap leading-relaxed">{content}</p>
        ) : (
          <div className="prose-chat">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {content || " "}
            </ReactMarkdown>
            {isTyping && <span className="inline-block w-1.5 h-3.5 bg-slate-400 dark:bg-slate-500 align-middle animate-pulse ml-0.5" />}
          </div>
        )}

        {!isUser && !isTyping && message.id !== "greeting" && (
          <button
            onClick={handleCopy}
            aria-label="Copy message"
            className="absolute -top-2 -right-2 p-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(loadHistory);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [typingMessageId, setTypingMessageId] = useState(null);
  const [displayedContent, setDisplayedContent] = useState("");
  const [error, setError] = useState(null);

  const scrollRef = useRef(null);
  const textareaRef = useRef(null);
  const typingIntervalRef = useRef(null);

  useEffect(() => saveHistory(messages), [messages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isThinking, displayedContent, open]);

  useEffect(() => () => clearInterval(typingIntervalRef.current), []);

  const revealTyping = useCallback((message) => {
    clearInterval(typingIntervalRef.current);
    setTypingMessageId(message.id);
    setDisplayedContent("");
    let i = 0;
    typingIntervalRef.current = setInterval(() => {
      i += TYPING_CHARS_PER_TICK;
      setDisplayedContent(message.content.slice(0, i));
      if (i >= message.content.length) {
        clearInterval(typingIntervalRef.current);
        setTypingMessageId(null);
      }
    }, TYPING_TICK_MS);
  }, []);

  const sendMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || isThinking || typingMessageId) return;

      setError(null);
      const userMessage = { id: `u-${Date.now()}`, role: "user", content: trimmed };
      const nextMessages = [...messages, userMessage];
      setMessages(nextMessages);
      setInput("");
      setIsThinking(true);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages
              .filter((m) => m.id !== "greeting")
              .map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(data.error || "The assistant couldn't respond right now.");
        }

        const assistantMessage = { id: `a-${Date.now()}`, role: "assistant", content: data.reply };
        setIsThinking(false);
        setMessages((prev) => [...prev, assistantMessage]);
        revealTyping(assistantMessage);
      } catch (err) {
        setIsThinking(false);
        setError(err.message);
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content:
              "⚠️ " +
              (err.message || "Something went wrong reaching the assistant.") +
              (err.message?.includes("OPENAI_API_KEY")
                ? ""
                : " Please try again in a moment."),
          },
        ]);
      }
    },
    [messages, isThinking, typingMessageId, revealTyping]
  );

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    clearInterval(typingIntervalRef.current);
    setTypingMessageId(null);
    setMessages([GREETING]);
    setError(null);
  };

  const showSuggestions = messages.length === 1 && messages[0].id === "greeting";

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-blue-600 text-white shadow-xl flex items-center justify-center hover:bg-blue-700 hover:scale-105 transition-all"
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div
          className="fixed z-50 bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden animate-fadeUp
                     inset-0 sm:inset-auto sm:bottom-24 sm:right-6 sm:w-96 sm:h-[32rem] sm:rounded-2xl"
        >
          <div className="px-4 py-3 bg-blue-600 text-white flex items-center gap-2 shrink-0">
            <Bot size={18} />
            <div className="flex-1">
              <p className="text-sm font-semibold leading-none">Portfolio Assistant</p>
              <p className="text-xs opacity-80">Ask about {PERSON.name}'s work</p>
            </div>
            <button onClick={resetChat} aria-label="Reset conversation" className="p-1.5 rounded-lg hover:bg-blue-700 transition-colors">
              <RotateCcw size={15} />
            </button>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="p-1.5 rounded-lg hover:bg-blue-700 transition-colors sm:hidden"
            >
              <X size={16} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((m) => (
              <ChatMessage
                key={m.id}
                message={m}
                isTyping={typingMessageId === m.id}
                displayedContent={displayedContent}
              />
            ))}

            {isThinking && (
              <div className="flex justify-start">
                <div className="bg-slate-100 dark:bg-slate-800 rounded-xl rounded-bl-sm px-3 py-2">
                  <TypingDots />
                </div>
              </div>
            )}

            {showSuggestions && (
              <div className="pt-1">
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-2 flex items-center gap-1">
                  <Sparkles size={12} /> Try asking
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => sendMessage(q)}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 transition-colors text-left"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-end gap-2 shrink-0">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question... (Shift+Enter for newline)"
              rows={1}
              className="flex-1 resize-none max-h-24 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={isThinking || !!typingMessageId || !input.trim()}
              className="p-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
