"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  LoaderCircle,
  RotateCcw,
  Send,
  Shield,
  Star,
  X,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";

// Matches Ratelimit.fixedWindow(12, "24 h") in lib/rateLimit.ts.
// Used only as a display fallback if the server omits the limit header.
const DEFAULT_LIMIT = 12;

const suggestions = [
  "What internships has Nouman completed?",
  "What are his hackathon wins?",
  "Can I see his resume?",
  "Is he open to a full-time role?",
];

function getMessageText(message: {
  parts: Array<{ type: string; text?: string }>;
}) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("");
}

export default function Chatbot() {
  // Stable, SSR-safe id. Without this, useChat generates a random id during
  // render, which breaks Next.js prerendering.
  const chatId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [remaining, setRemaining] = useState<number | null>(null);
  const [quotaLimit, setQuotaLimit] = useState<number | null>(null);
  const [quotaError, setQuotaError] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const updateQuotaFromResponse = useCallback((response: Response) => {
    const remainingHeader = response.headers.get("X-RateLimit-Remaining");
    const limitHeader = response.headers.get("X-RateLimit-Limit");

    if (remainingHeader !== null) {
      const nextRemaining = Number(remainingHeader);
      if (Number.isFinite(nextRemaining)) {
        setRemaining(nextRemaining);
        setLimitReached(nextRemaining <= 0);
      }
    }

    if (limitHeader !== null) {
      const nextLimit = Number(limitHeader);
      if (Number.isFinite(nextLimit) && nextLimit > 0) {
        setQuotaLimit(nextLimit);
      }
    }
  }, []);

  const chatFetch = useCallback(
    async (url: RequestInfo | URL, init?: RequestInit) => {
      const response = await fetch(url, init);
      updateQuotaFromResponse(response);
      return response;
    },
    [updateQuotaFromResponse],
  );

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        fetch: chatFetch,
      }),
    [chatFetch],
  );

  const { messages, sendMessage, setMessages, clearError, error, status } =
    useChat({
      id: chatId,
      transport,
    });

  // Load the quota once on mount (client only).
  useEffect(() => {
    const controller = new AbortController();

    async function loadQuota() {
      try {
        const response = await fetch("/api/chat", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error("Unable to read quota.");
        }
        updateQuotaFromResponse(response);
        setQuotaError(false);
      } catch (requestError) {
        if (
          requestError instanceof Error &&
          requestError.name === "AbortError"
        ) {
          return;
        }
        setQuotaError(true);
      }
    }

    void loadQuota();
    return () => controller.abort();
  }, [updateQuotaFromResponse]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, status]);

  useEffect(() => {
    if (!isOpen) return;
    const timeout = window.setTimeout(() => inputRef.current?.focus(), 260);
    return () => window.clearTimeout(timeout);
  }, [isOpen]);

  const isBusy = status === "submitted" || status === "streaming";
  const hasConversation = messages.length > 0;
  const effectiveLimit = quotaLimit ?? DEFAULT_LIMIT;
  const quotaLoaded = remaining !== null;

  // The input is only blocked while a request is running or the quota is
  // exhausted. A slow or failed quota lookup must never lock the chat; the
  // server enforces the real limit and replies with 429.
  const canSubmit = !limitReached && !isBusy;

  const lastMessage = messages[messages.length - 1];
  const lastAssistantHasText =
    lastMessage?.role === "assistant" && getMessageText(lastMessage).length > 0;
  const showThinking =
    status === "submitted" || (status === "streaming" && !lastAssistantHasText);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || !canSubmit) return;
    setInput("");
    void sendMessage({ text });
  }

  function handleSuggestion(text: string) {
    if (!canSubmit) return;
    void sendMessage({ text });
  }

  function handleReset() {
    setMessages([]);
    clearError();
    setInput("");
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="BATCOM virtual assistant"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: "spring", stiffness: 310, damping: 28 }}
            className="fixed right-5 bottom-[92px] z-[80] flex h-[min(690px,calc(100svh-120px))] w-[min(410px,calc(100vw-40px))] flex-col overflow-hidden rounded-[28px] border border-[#f02a42]/70 bg-[#090909] shadow-[0_18px_60px_rgba(0,0,0,.72),0_0_24px_rgba(201,22,45,.12)] max-[520px]:right-3 max-[520px]:bottom-20 max-[520px]:left-3 max-[520px]:h-[calc(100svh-96px)] max-[520px]:max-h-[720px] max-[520px]:w-auto max-[520px]:rounded-[24px]"
          >
            <header className="relative flex min-h-[116px] items-center overflow-hidden bg-[#ed2a40] px-5 text-black">
              <div className="absolute inset-0 opacity-[0.07] [background-image:repeating-linear-gradient(135deg,transparent_0,transparent_14px,#000_15px,#000_16px)]" />
              <div className="relative flex min-w-0 flex-1 items-center gap-3">
                <div className="relative h-16 w-24 shrink-0">
                  <Image
                    src="/assets/images/black bat.png"
                    alt=""
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-[38px] leading-none tracking-[0.02em]">
                      BATCOM
                    </h2>
                    <Star aria-hidden="true" className="h-4 w-4 fill-black" />
                  </div>
                  <p className="mt-1 truncate text-[11px] font-semibold">
                    NOUMAN&apos;S VIRTUAL ASSISTANT
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em]">
                    <span className="h-1.5 w-1.5 rounded-full bg-black" />
                    Online
                  </div>
                </div>
              </div>
              <div className="relative ml-2 flex gap-1">
                <button
                  type="button"
                  aria-label="Reset conversation"
                  onClick={handleReset}
                  className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-black/10"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Close BATCOM"
                  onClick={() => setIsOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-black/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 [scrollbar-color:#4b4b4b_transparent] [scrollbar-width:thin]"
            >
              <div className="flex gap-3 rounded-2xl border border-white/10 bg-[#161616] p-4 text-[13px] leading-6 text-[#ececec]">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#ed2a40] bg-black">
                  <Image
                    src="/assets/images/red bat.png"
                    alt=""
                    fill
                    sizes="44px"
                    className="object-contain p-1.5"
                  />
                </div>
                <p className="m-0">
                  Hey there! I am BATCOM, Nouman&apos;s Virtual Assistant. Ask me
                  anything about his projects, skills, achievements or
                  experience.
                </p>
              </div>

              {!hasConversation && (
                <div className="mt-4">
                  <div className="rounded-2xl border border-[#ed2a40]/70 bg-[#111] px-4 py-4">
                    <div className="flex items-end justify-between gap-3">
                      <h3 className="font-display text-[23px] leading-none text-[#ed2a40]">
                        QUESTIONS REMAINING
                      </h3>
                      <span className="font-display text-[25px] leading-none text-[#ed2a40]">
                        {quotaLoaded ? remaining : "--"}
                        <span className="text-[#ececec]">
                          /{quotaLoaded ? effectiveLimit : "--"}
                        </span>
                      </span>
                    </div>
                    <div
                      aria-label={
                        quotaLoaded
                          ? `${remaining} of ${effectiveLimit} questions remaining`
                          : "Loading question quota"
                      }
                      className="mt-4 flex h-14 gap-1.5"
                    >
                      {Array.from({ length: effectiveLimit }, (_, index) => (
                        <span
                          key={index}
                          className={`min-w-0 flex-1 skew-x-[-14deg] rounded-[2px] ${
                            remaining !== null && index < remaining
                              ? "bg-[#ed2a40]"
                              : "bg-[#2a2a2a]"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="mt-3 flex items-center gap-2 text-[11px] text-[#aaa]">
                      <Shield className="h-4 w-4" />
                      {quotaError
                        ? "Quota unavailable, but you can still ask a question."
                        : quotaLoaded
                          ? `You can ask ${effectiveLimit} questions every 24 hours.`
                          : "Checking your question quota..."}
                    </div>
                  </div>

                  <h3 className="mt-5 mb-3 text-center text-[12px] font-semibold tracking-[0.12em] text-[#e6e6e6]">
                    SUGGESTED QUESTIONS
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        disabled={!canSubmit}
                        onClick={() => handleSuggestion(suggestion)}
                        className="min-h-[58px] rounded-[14px] border border-white/10 bg-[#141414] px-3 py-2 text-[12px] leading-4 text-[#d7d7d7] transition hover:border-[#ed2a40]/70 hover:bg-[#1b1b1b] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => {
                const text = getMessageText(message);
                if (!text) return null;
                return (
                  <div
                    key={message.id}
                    className={`mt-3 max-w-[90%] rounded-2xl px-4 py-3 text-[13px] leading-6 ${
                      message.role === "user"
                        ? "ml-auto border border-[#ed2a40]/50 bg-[#ed2a40]/10 text-white"
                        : "border border-white/10 bg-[#161616] text-[#ececec]"
                    }`}
                  >
                    {message.role === "assistant" ? (
                      <ReactMarkdown
                        components={{
                          a: ({ ...props }) => (
                            <a
                              {...props}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[#ff5265] underline"
                            />
                          ),
                        }}
                      >
                        {text}
                      </ReactMarkdown>
                    ) : (
                      text
                    )}
                  </div>
                );
              })}

              {showThinking && (
                <div className="mt-3 flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-[#161616] px-4 py-3 text-[12px] text-[#aaa]">
                  <LoaderCircle className="h-4 w-4 animate-spin text-[#ed2a40]" />
                  BATCOM is thinking
                </div>
              )}

              {limitReached && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#ed2a40]/50 bg-[#ed2a40]/10 px-3 py-3 text-[12px] text-[#ff8592]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  You have reached your {effectiveLimit}-question daily limit.
                  It resets in 24 hours.
                </div>
              )}

              {error && !limitReached && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#ed2a40]/50 bg-[#ed2a40]/10 px-3 py-3 text-[12px] text-[#ff8592]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  BATCOM could not complete that request. Please try again.
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex gap-2 border-t border-white/10 bg-[#090909] p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                disabled={!canSubmit}
                aria-label="Ask BATCOM"
                placeholder={
                  limitReached
                    ? "Daily limit reached"
                    : isBusy
                      ? "BATCOM is replying..."
                      : "Ask me anything..."
                }
                className="min-w-0 flex-1 rounded-[15px] border border-white/[0.12] bg-[#141414] px-4 py-3 text-[13px] text-white outline-none transition placeholder:text-[#777] focus:border-[#ed2a40]/70 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || !canSubmit}
                aria-label="Send message"
                className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[15px] border border-[#ed2a40]/60 bg-[#ed2a40] text-black transition hover:bg-[#ff5265] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        aria-label={isOpen ? "Close BATCOM" : "Open BATCOM"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1, y: [0, -4, 0] }}
        transition={{
          opacity: { duration: 0.45, delay: 0.35 },
          scale: { duration: 0.45, delay: 0.35 },
          y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        className="group fixed right-5 bottom-5 z-[90] grid h-[64px] w-[64px] place-items-center overflow-hidden rounded-full border border-[#ed2a40] bg-[#ed2a40] shadow-[0_8px_24px_rgba(0,0,0,.55),0_0_16px_rgba(201,22,45,.12)] transition-colors hover:bg-[#090909] max-[520px]:right-3 max-[520px]:bottom-3"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="close"
              initial={{ opacity: 0, rotate: -45 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 45 }}
              className="grid h-full w-full place-items-center"
            >
              <X className="h-6 w-6 text-black transition-colors duration-300 group-hover:text-[#ed2a40]" />
            </motion.span>
          ) : (
            <motion.span
              key="bat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative h-full w-full"
            >
              <Image
                src="/assets/images/black bat.png"
                alt=""
                fill
                sizes="64px"
                className="object-contain p-3 transition-opacity duration-300 group-hover:opacity-0"
              />
              <Image
                src="/assets/images/red bat.png"
                alt=""
                fill
                sizes="64px"
                className="object-contain p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}