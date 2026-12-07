"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  Send,
  Bot,
  User,
  Sparkles,
  Trash2,
  Minus,
  ArrowUpRight,
  Loader2,
  Copy,
  Check,
} from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { PORTFOLIO_EVENTS, OpenChatDetail } from "@/lib/portfolioEvents";

interface Message {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
  isError?: boolean;
}

const RECRUITER_PROMPTS = [
  {
    label: "🎯 30-sec Recruiter Pitch",
    prompt: "Give me a concise 30-second recruiter pitch on Anil's strengths and projects.",
  },
  {
    label: "🕹️ OmniPlay 15-Game Architecture",
    prompt: "Explain OmniPlay's cartridge plugin architecture, multiplayer anti-cheat, and 15-game lineup.",
  },
  {
    label: "🛡️ Multiplayer Anti-Cheat & WS",
    prompt: "How does OmniPlay prevent cheating and handle disconnects or AFK players in WebSocket multiplayer?",
  },
  {
    label: "📄 Resume & Availability",
    prompt: "Share Anil's resume link and internship or junior developer availability.",
  },
];

let counter = 0;
function createMessageId(prefix: string): string {
  counter += 1;
  return `${prefix}-${counter}-${Date.now()}`;
}

function getFormattedTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function sanitizeChatErrorMessage(rawMessage?: string): string {
  const trimmed = (rawMessage || "").trim();
  const lower = trimmed.toLowerCase();

  if (
    !trimmed ||
    trimmed.startsWith("{") ||
    lower.includes('"error"') ||
    lower.includes("503") ||
    lower.includes("unavailable") ||
    lower.includes("high demand") ||
    lower.includes("overloaded") ||
    lower.includes("429") ||
    lower.includes("resource_exhausted") ||
    lower.includes("quota")
  ) {
    return "Demand is high right now — please try again in a moment.";
  }

  if (
    lower.includes("timed out") ||
    lower.includes("timeout") ||
    lower.includes("aborterror")
  ) {
    return "The assistant took too long to respond — please try again in a moment.";
  }

  if (
    lower.includes("failed to fetch") ||
    lower.includes("networkerror") ||
    lower.includes("load failed") ||
    lower.includes("gemini_api_key")
  ) {
    return "Unable to reach the assistant right now — please try again in a moment.";
  }

  return trimmed;
}

const INITIAL_MESSAGE: Message = {
  id: "welcome-msg",
  role: "model",
  text: "Hi there! You can ask questions about Anil's skills and projects.",
  timestamp: "Just now",
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [showNotificationBadge, setShowNotificationBadge] = useState(true);
  const [hasUnreadPrompt, setHasUnreadPrompt] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const streamTargetRef = useRef("");
  const isStreamingRef = useRef(false);
  const currentDisplayedRef = useRef("");
  const isAtBottomRef = useRef(true);
  const scrollPrevClientHeightRef = useRef(0);
  const scrollPrevScrollTopRef = useRef(0);
  const focusPinRafRef = useRef<number | null>(null);
  const focusPinTimeoutRef = useRef<number | null>(null);
  const handleSendRef = useRef<(textToSend?: string) => void>(() => {});

  const pinMessagesToBottomInstant = useCallback(() => {
    const el = messagesContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    scrollPrevClientHeightRef.current = el.clientHeight;
    scrollPrevScrollTopRef.current = el.scrollTop;
  }, []);

  const cancelFocusPinTimers = useCallback(() => {
    if (focusPinRafRef.current !== null) {
      cancelAnimationFrame(focusPinRafRef.current);
      focusPinRafRef.current = null;
    }
    if (focusPinTimeoutRef.current !== null) {
      window.clearTimeout(focusPinTimeoutRef.current);
      focusPinTimeoutRef.current = null;
    }
  }, []);

  const openChat = useCallback(() => {
    isAtBottomRef.current = true;
    setIsOpen(true);
    setShowNotificationBadge(false);
    setHasUnreadPrompt(false);
  }, []);

  const closeChat = useCallback(() => {
    cancelFocusPinTimers();
    setIsOpen(false);
  }, [cancelFocusPinTimers]);

  const toggleChat = () => {
    if (!isOpen) {
      openChat();
    } else {
      closeChat();
    }
  };

  useEffect(() => {
    if (!isOpen) {
      cancelFocusPinTimers();
      return;
    }

    isAtBottomRef.current = true;

    const rafId = requestAnimationFrame(() => {
      if (window.innerWidth < 640) {
        pinMessagesToBottomInstant();
        return;
      }

      messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
      inputRef.current?.focus();
    });

    return () => cancelAnimationFrame(rafId);
  }, [isOpen, cancelFocusPinTimers, pinMessagesToBottomInstant]);

  useEffect(() => {
    if (!isOpen) return;

    const mobileQuery = window.matchMedia("(max-width: 639px)");
    const vv = window.visualViewport;
    let wasMobileLocked = false;
    let previousBodyOverflow = "";
    let viewportSyncRafId: number | null = null;
    let viewportPinRafId: number | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let prevMessagesClientHeight = messagesContainerRef.current?.clientHeight ?? 0;

    const cancelViewportSyncRaf = () => {
      if (viewportSyncRafId !== null) {
        cancelAnimationFrame(viewportSyncRafId);
        viewportSyncRafId = null;
      }
    };

    const cancelViewportPinRaf = () => {
      if (viewportPinRafId !== null) {
        cancelAnimationFrame(viewportPinRafId);
        viewportPinRafId = null;
      }
    };

    const schedulePinToBottom = () => {
      cancelViewportPinRaf();
      viewportPinRafId = requestAnimationFrame(() => {
        viewportPinRafId = null;
        if (!mobileQuery.matches || !isAtBottomRef.current) return;
        pinMessagesToBottomInstant();
      });
    };

    const clearInlineModalOverrides = () => {
      const modal = modalRef.current;
      if (!modal) return;
      modal.style.height = "";
      modal.style.top = "";
    };

    const unlockBodyIfNeeded = () => {
      if (!wasMobileLocked) return;
      document.body.style.overflow = previousBodyOverflow;
      wasMobileLocked = false;
    };

    const lockBodyIfMobile = () => {
      if (mobileQuery.matches && !wasMobileLocked) {
        previousBodyOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        wasMobileLocked = true;
      } else if (!mobileQuery.matches) {
        unlockBodyIfNeeded();
      }
    };

    const syncMobileModalGeometry = () => {
      cancelViewportSyncRaf();
      viewportSyncRafId = requestAnimationFrame(() => {
        viewportSyncRafId = null;
        const modal = modalRef.current;
        if (!modal) return;
        if (!mobileQuery.matches || !vv) {
          clearInlineModalOverrides();
          return;
        }

        const needsManualViewport =
          Math.abs(window.innerHeight - vv.height) > 2 || vv.offsetTop > 0;

        if (needsManualViewport) {
          modal.style.height = `${vv.height}px`;
          modal.style.top = `${vv.offsetTop}px`;
        } else {
          clearInlineModalOverrides();
        }
      });
    };

    const handleVisualViewportResize = () => {
      if (!mobileQuery.matches) return;
      syncMobileModalGeometry();
      if (isAtBottomRef.current) {
        schedulePinToBottom();
      }
    };

    const handleVisualViewportScroll = () => {
      if (!mobileQuery.matches) return;
      syncMobileModalGeometry();
    };

    const attachMobileObservers = () => {
      vv?.addEventListener("resize", handleVisualViewportResize);
      vv?.addEventListener("scroll", handleVisualViewportScroll);

      const messagesEl = messagesContainerRef.current;
      if (messagesEl && typeof ResizeObserver !== "undefined" && !resizeObserver) {
        prevMessagesClientHeight = messagesEl.clientHeight;
        resizeObserver = new ResizeObserver(() => {
          if (!mobileQuery.matches) return;
          const nextHeight = messagesEl.clientHeight;
          if (nextHeight < prevMessagesClientHeight && isAtBottomRef.current) {
            schedulePinToBottom();
          }
          prevMessagesClientHeight = nextHeight;
        });
        resizeObserver.observe(messagesEl);
      }
    };

    const detachMobileObservers = () => {
      cancelViewportSyncRaf();
      cancelViewportPinRaf();
      cancelFocusPinTimers();
      vv?.removeEventListener("resize", handleVisualViewportResize);
      vv?.removeEventListener("scroll", handleVisualViewportScroll);
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
    };

    const applyMode = () => {
      lockBodyIfMobile();
      if (mobileQuery.matches) {
        syncMobileModalGeometry();
        attachMobileObservers();
      } else {
        detachMobileObservers();
        clearInlineModalOverrides();
      }
    };

    const handleMediaChange = () => {
      applyMode();
    };

    applyMode();
    mobileQuery.addEventListener("change", handleMediaChange);

    return () => {
      mobileQuery.removeEventListener("change", handleMediaChange);
      detachMobileObservers();
      clearInlineModalOverrides();
      unlockBodyIfNeeded();
    };
  }, [isOpen, cancelFocusPinTimers, pinMessagesToBottomInstant]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeChat();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [isOpen, closeChat]);

  useEffect(() => {
    if (!isOpen || !isAtBottomRef.current) return;

    if (window.innerWidth < 640) {
      pinMessagesToBottomInstant();
      return;
    }

    messagesEndRef.current?.scrollIntoView({
      behavior: streamingMessageId ? "auto" : "smooth",
    });
  }, [messages, isLoading, isOpen, streamingMessageId, pinMessagesToBottomInstant]);

  const handleMessagesScroll = () => {
    const el = messagesContainerRef.current;
    if (!el) return;

    const isMobile = window.innerWidth < 640;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;

    if (
      isMobile &&
      el.clientHeight < scrollPrevClientHeightRef.current &&
      el.scrollTop >= scrollPrevScrollTopRef.current - 2
    ) {
      scrollPrevClientHeightRef.current = el.clientHeight;
      scrollPrevScrollTopRef.current = el.scrollTop;
      return;
    }

    scrollPrevClientHeightRef.current = el.clientHeight;
    scrollPrevScrollTopRef.current = el.scrollTop;
    isAtBottomRef.current = distanceFromBottom <= 80;
  };

  const handleInputFocus = () => {
    if (window.innerWidth >= 640 || !isAtBottomRef.current) return;

    const snapIfAtBottom = () => {
      if (window.innerWidth >= 640 || !isAtBottomRef.current) return;
      pinMessagesToBottomInstant();
    };

    cancelFocusPinTimers();
    focusPinRafRef.current = requestAnimationFrame(() => {
      focusPinRafRef.current = null;
      snapIfAtBottom();
    });
    focusPinTimeoutRef.current = window.setTimeout(() => {
      focusPinTimeoutRef.current = null;
      snapIfAtBottom();
    }, 220);
  };

  // Listen for global custom event to open chat (and optionally send a pre-seeded prompt)
  useEffect(() => {
    const handleOpenChat = (e: Event) => {
      const customEvent = e as CustomEvent<OpenChatDetail | undefined>;
      const seededPrompt = customEvent.detail?.prompt?.trim();
      openChat();
      if (seededPrompt) {
        setTimeout(() => {
          handleSendRef.current(seededPrompt);
        }, 50);
      }
    };

    window.addEventListener(PORTFOLIO_EVENTS.openChat, handleOpenChat);
    return () => window.removeEventListener(PORTFOLIO_EVENTS.openChat, handleOpenChat);
  }, [openChat]);

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1500);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading || streamingMessageId) return;

    const userMessage: Message = {
      id: createMessageId("user"),
      role: "user",
      text,
      timestamp: getFormattedTime(),
    };

    isAtBottomRef.current = true;
    // Add user message to state
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const rawApiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const apiUrl = rawApiUrl.trim().replace(/\/+$/, "");

      // Prepare conversation history for the backend
      const history = messages
        .filter((msg) => !msg.isError && msg.id !== "welcome-msg")
        .map((msg) => ({
          role: msg.role === "model" ? ("model" as const) : ("user" as const),
          text: msg.text,
        }));

      const res = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          history,
          stream: true,
          clientInfo: {
            screen: typeof window !== "undefined" ? `${window.screen.width}x${window.screen.height}` : undefined,
            language: typeof navigator !== "undefined" ? navigator.language : undefined,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          },
        }),
      });

      if (!res.ok) {
        let errMsg = "Failed to generate AI response.";
        try {
          const errData = await res.json();
          errMsg = errData.error || errMsg;
        } catch {
          // Keep default errMsg
        }
        throw new Error(errMsg);
      }

      const contentType = res.headers.get("content-type") || "";

      const runTypewriterLoop = async (botMessageId: string) => {
        while (
          isStreamingRef.current ||
          currentDisplayedRef.current.length < streamTargetRef.current.length
        ) {
          if (currentDisplayedRef.current.length < streamTargetRef.current.length) {
            const remaining = streamTargetRef.current.slice(
              currentDisplayedRef.current.length
            );
            const wordsToGrab =
              remaining.length > 260
                ? 8
                : remaining.length > 100
                ? 4
                : remaining.length > 35
                ? 2
                : 1;
            let chunkToAdd = "";
            let tempSlice = remaining;

            for (let i = 0; i < wordsToGrab; i++) {
              const match = tempSlice.match(/^(\s*\S+|\s+)/);
              if (match) {
                chunkToAdd += match[0];
                tempSlice = tempSlice.slice(match[0].length);
              } else {
                break;
              }
            }

            currentDisplayedRef.current += chunkToAdd;
            const textToDisplay = currentDisplayedRef.current;

            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === botMessageId ? { ...msg, text: textToDisplay } : msg
              )
            );

            const delay = wordsToGrab >= 4 ? 8 : wordsToGrab > 1 ? 10 : 12;
            await new Promise((resolve) => setTimeout(resolve, delay));
          } else {
            await new Promise((resolve) => setTimeout(resolve, 10));
          }
        }
      };

      // Check if response is streaming SSE
      if (contentType.includes("text/event-stream") && res.body) {
        const botMessageId = createMessageId("bot");
        const botMessage: Message = {
          id: botMessageId,
          role: "model",
          text: "",
          timestamp: getFormattedTime(),
        };

        // Add empty bot message and start snappy streaming animation
        setMessages((prev) => [...prev, botMessage]);
        setIsLoading(false);
        setStreamingMessageId(botMessageId);

        streamTargetRef.current = "";
        currentDisplayedRef.current = "";
        isStreamingRef.current = true;

        const typewriterRunner = runTypewriterLoop(botMessageId);

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let sseBuffer = "";
        let streamErrorMsg: string | null = null;

        const processSseLine = (rawLine: string) => {
          const trimmed = rawLine.trim();
          if (!trimmed.startsWith("data: ")) return;
          try {
            const parsed = JSON.parse(trimmed.substring(6));
            if (typeof parsed.text === "string" && parsed.text) {
              streamTargetRef.current += parsed.text;
            }
            if (typeof parsed.error === "string" && parsed.error) {
              streamErrorMsg = parsed.error;
            }
          } catch {
            // Ignore malformed SSE event payload
          }
        };

        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            sseBuffer += decoder.decode(value, { stream: true });
            const lines = sseBuffer.split("\n");
            sseBuffer = lines.pop() ?? "";

            for (const line of lines) {
              processSseLine(line);
            }
          }

          sseBuffer += decoder.decode();
          if (sseBuffer.trim()) {
            processSseLine(sseBuffer);
          }
        } finally {
          isStreamingRef.current = false;
          await typewriterRunner;
          setStreamingMessageId(null);

          if (streamErrorMsg) {
            const errText = sanitizeChatErrorMessage(streamErrorMsg);
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === botMessageId
                  ? {
                      ...msg,
                      text: streamTargetRef.current
                        ? `${streamTargetRef.current}\n\n⚠️ *Response interrupted — ${errText}*`
                        : `⚠️ ${errText}`,
                      isError: true,
                    }
                  : msg
              )
            );
          }
        }
      } else {
        // Fallback for standard JSON response
        const data = await res.json();
        const fullReply = data.reply || "I didn't receive a response. Please try again.";
        const botMessageId = createMessageId("bot");

        const botMessage: Message = {
          id: botMessageId,
          role: "model",
          text: "",
          timestamp: getFormattedTime(),
        };

        setMessages((prev) => [...prev, botMessage]);
        setIsLoading(false);
        setStreamingMessageId(botMessageId);

        streamTargetRef.current = fullReply;
        currentDisplayedRef.current = "";
        isStreamingRef.current = false;

        await runTypewriterLoop(botMessageId);

        setStreamingMessageId(null);
      }
    } catch (error: unknown) {
      const err = error as { message?: string };
      console.error("Chatbot request failed:", error);
      setIsLoading(false);
      setStreamingMessageId(null);

      const errorMessage: Message = {
        id: createMessageId("err"),
        role: "model",
        text: `⚠️ ${sanitizeChatErrorMessage(err?.message)}`,
        timestamp: getFormattedTime(),
        isError: true,
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  useEffect(() => {
    handleSendRef.current = handleSendMessage;
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    isAtBottomRef.current = true;
    setMessages([INITIAL_MESSAGE]);
  };

  const isSafeHref = (href: string): boolean =>
    href.startsWith("#") ||
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("mailto:");

  // Safe markdown text parser for headings, lists, bold, italic, inline code, and links
  const renderFormattedText = (content: string, isCurrentlyStreaming = false) => {
    const lines = content.split("\n");

    return (
      <>
        {lines.map((line, lineIdx) => {
          const trimmedLine = line.trim();
          const headingMatch = trimmedLine.match(/^#{1,3}\s+(.+)$/);
          const numberedMatch = trimmedLine.match(/^(\d+)\.\s+(.+)$/);
          const isBullet = trimmedLine.startsWith("- ") || trimmedLine.startsWith("* ");

          const cleanLine = headingMatch
            ? headingMatch[1]
            : numberedMatch
            ? numberedMatch[2]
            : isBullet
            ? trimmedLine.substring(2)
            : line;

          // Parse links [text](url), bold **text**, italic *text*, and inline code `code`
          const parts: React.ReactNode[] = [];
          let remaining = cleanLine;
          let partIdx = 0;

          while (remaining.length > 0) {
            const linkMatch = remaining.match(/\[([^\]]+)\]\(([^)]+)\)/);
            const boldMatch = remaining.match(/\*\*([^*]+)\*\*/);
            const italicMatch = remaining.match(/(?<!\*)\*([^*]+)\*(?!\*)/);
            const codeMatch = remaining.match(/`([^`]+)`/);

            const matches = [
              linkMatch ? { type: "link", match: linkMatch, index: linkMatch.index! } : null,
              boldMatch ? { type: "bold", match: boldMatch, index: boldMatch.index! } : null,
              italicMatch ? { type: "italic", match: italicMatch, index: italicMatch.index! } : null,
              codeMatch ? { type: "code", match: codeMatch, index: codeMatch.index! } : null,
            ].filter(Boolean) as { type: string; match: RegExpMatchArray; index: number }[];

            if (matches.length === 0) {
              parts.push(<span key={partIdx++}>{remaining}</span>);
              break;
            }

            matches.sort((a, b) => a.index - b.index);
            const earliest = matches[0];

            if (earliest.index > 0) {
              parts.push(<span key={partIdx++}>{remaining.substring(0, earliest.index)}</span>);
            }

            if (earliest.type === "bold") {
              parts.push(
                <strong key={partIdx++} className="font-semibold text-zinc-100">
                  {earliest.match[1]}
                </strong>
              );
            } else if (earliest.type === "italic") {
              parts.push(
                <em key={partIdx++} className="italic text-zinc-300">
                  {earliest.match[1]}
                </em>
              );
            } else if (earliest.type === "code") {
              parts.push(
                <code
                  key={partIdx++}
                  className="px-1.5 py-0.5 rounded bg-zinc-800 text-emerald-300 text-xs font-mono border border-zinc-700/50"
                >
                  {earliest.match[1]}
                </code>
              );
            } else if (earliest.type === "link") {
              const href = earliest.match[2].trim();
              if (!isSafeHref(href)) {
                parts.push(<span key={partIdx++}>{earliest.match[1]}</span>);
              } else {
                const isInternalSection = href.startsWith("#");

                parts.push(
                  <a
                    key={partIdx++}
                    href={href}
                    target={isInternalSection ? "_self" : "_blank"}
                    rel={isInternalSection ? undefined : "noopener noreferrer"}
                    onClick={() => {
                      if (isInternalSection && window.innerWidth < 640) {
                        closeChat();
                      }
                    }}
                    className="inline-flex items-center gap-0.5 text-emerald-400 hover:text-emerald-300 underline underline-offset-2 font-medium"
                  >
                    {earliest.match[1]}
                    {!isInternalSection && <ArrowUpRight className="w-3 h-3 inline" />}
                  </a>
                );
              }
            }

            remaining = remaining.substring(earliest.index + earliest.match[0].length);
          }

          if (headingMatch) {
            return (
              <p key={lineIdx} className="font-semibold text-zinc-100 mt-2 mb-1">
                {parts}
              </p>
            );
          }

          if (numberedMatch) {
            return (
              <div key={lineIdx} className="flex items-start gap-2 my-1">
                <span className="text-emerald-400 font-mono text-xs mt-0.5">{numberedMatch[1]}.</span>
                <div className="flex-1">{parts}</div>
              </div>
            );
          }

          if (isBullet) {
            return (
              <div key={lineIdx} className="flex items-start gap-2 my-1">
                <span className="text-emerald-400 mt-1.5">•</span>
                <div className="flex-1">{parts}</div>
              </div>
            );
          }

          if (trimmedLine === "") {
            return <div key={lineIdx} className="h-2" />;
          }

          return (
            <p key={lineIdx} className="my-0.5 leading-relaxed">
              {parts}
            </p>
          );
        })}

        {/* Blinking cursor while AI is streaming words */}
        {isCurrentlyStreaming && (
          <span className="inline-block w-1.5 h-3.5 bg-emerald-400 ml-1 rounded-sm animate-pulse align-middle" />
        )}
      </>
    );
  };

  return (
    <>
      {/* Floating Trigger Button (hidden on mobile while full-screen chat is open) */}
      <div
        className={`fixed bottom-6 right-6 z-50 items-end flex-col gap-3 ${
          isOpen ? "hidden sm:flex" : "flex"
        }`}
      >
        {/* Floating Tooltip Pill */}
        {!isOpen && hasUnreadPrompt && (
          <div
            data-winter="card" /* WINTER-TEMP */
            data-winter-static="true" /* WINTER-TEMP */
            className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900/90 border border-emerald-500/30 text-xs text-zinc-200 shadow-xl backdrop-blur-md animate-in fade-in slide-in-from-bottom-2 duration-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Ask Anil&apos;s Digital Clone</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setHasUnreadPrompt(false);
              }}
              className="ml-1 p-0.5 text-zinc-500 hover:text-zinc-300 rounded cursor-pointer"
              aria-label="Dismiss banner"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}

        <button
          onClick={toggleChat}
          aria-label={isOpen ? "Close chat" : "Open chat"}
          className={`group relative flex items-center justify-center p-3.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 cursor-pointer ${
            isOpen
              ? "bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white"
              : "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 hover:scale-105 hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]"
          }`}
        >
          {/* Pulsing glow ring when closed */}
          {!isOpen && (
            <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
          )}

          {isOpen ? (
            <X className="w-6 h-6 transition-transform group-hover:rotate-90 duration-200" />
          ) : (
            <>
              <Bot className="w-6 h-6 transition-transform group-hover:scale-110 duration-200" />
              {showNotificationBadge && (
                <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-zinc-950 rounded-full" />
              )}
            </>
          )}
        </button>
      </div>

      {/* Chat Window Modal (Full-screen on mobile, floating card on sm+) */}
      {isOpen && (
        <div
          ref={modalRef}
          data-winter="modal" /* WINTER-TEMP */
          className="fixed inset-0 w-full sm:inset-auto sm:bottom-24 sm:right-6 z-50 sm:w-[410px] sm:h-[580px] sm:max-h-[80vh] flex flex-col rounded-none sm:rounded-2xl bg-zinc-950 sm:bg-zinc-950/95 border-0 sm:border sm:border-zinc-800/90 sm:shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden transition-none sm:transition-all animate-in fade-in sm:slide-in-from-bottom-4 duration-200"
        >
          {/* Header */}
          <div
            data-winter="panel-bar" /* WINTER-TEMP */
            className="shrink-0 flex items-center justify-between px-4 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-3.5 bg-zinc-900/90 border-b border-zinc-800/80 backdrop-blur-md"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                <Bot className="w-5 h-5" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-zinc-950 rounded-full" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-zinc-100">Anil&apos;s Digital Clone</h3>
                <p className="text-[11px] text-emerald-400/90 font-mono">
                  Recruiter &amp; Architecture Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={clearChat}
                className="p-2 sm:p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 rounded-lg transition-colors cursor-pointer"
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={closeChat}
                className="p-2 sm:p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60 rounded-lg transition-colors cursor-pointer"
                title="Close chat"
                aria-label="Close chat"
              >
                <X className="w-5 h-5 sm:hidden" />
                <Minus className="w-4 h-4 hidden sm:block" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div
            ref={messagesContainerRef}
            onScroll={handleMessagesScroll}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 space-y-4 sm:scroll-smooth text-sm"
          >
            {messages.map((message) => {
              const isUser = message.role === "user";
              const isThisMessageStreaming = message.id === streamingMessageId;
              const canCopy = !isUser && !message.isError && !isThisMessageStreaming && message.id !== "welcome-msg" && message.text.trim().length > 0;

              return (
                <div
                  key={message.id}
                  className={`flex gap-2.5 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      isUser
                        ? "bg-emerald-600/20 text-zinc-100 border border-emerald-500/30 rounded-tr-sm"
                        : message.isError
                        ? "bg-rose-950/40 text-rose-200 border border-rose-800/50 rounded-tl-sm"
                        : "bg-zinc-900/80 text-zinc-200 border border-zinc-800/80 rounded-tl-sm backdrop-blur-sm shadow-sm"
                    }`}
                  >
                    <div>{renderFormattedText(message.text, isThisMessageStreaming)}</div>
                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      {canCopy ? (
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(message.id, message.text)}
                          aria-label="Copy response"
                          className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-500 hover:text-emerald-400 transition-colors cursor-pointer"
                        >
                          {copiedId === message.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <span />
                      )}
                      <span
                        className={`text-[10px] font-mono ${
                          isUser ? "text-emerald-400/60" : "text-zinc-500"
                        }`}
                      >
                        {message.timestamp}
                      </span>
                    </div>
                  </div>

                  {isUser && (
                    <div className="flex-shrink-0 w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 flex items-center justify-center mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Initial Typing Indicator (before first streamed chunk arrives) */}
            {isLoading && (
              <div className="flex items-center gap-2.5 text-zinc-400">
                <div className="w-7 h-7 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Bot className="w-4 h-4 animate-pulse" />
                </div>
                <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-sm bg-zinc-900/80 border border-zinc-800/80 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Recruiter Command Center Quick Chips */}
          {messages.length <= 2 && !isLoading && !streamingMessageId && (
            <div
              data-winter="panel-bar" /* WINTER-TEMP */
              className="shrink-0 px-3 pb-2.5 pt-2 border-t border-zinc-900/60 bg-zinc-950/60 flex flex-nowrap sm:flex-wrap overflow-x-auto gap-1.5"
            >
              {RECRUITER_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleSendMessage(item.prompt)}
                  className="shrink-0 text-[11px] px-2.5 py-1.5 sm:py-1 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-emerald-300 border border-zinc-800/80 hover:border-emerald-500/30 transition-all text-left flex items-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div
            data-winter="chat-input" /* WINTER-TEMP */
            className="shrink-0 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-3 bg-zinc-900/80 border-t border-zinc-800/80"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onFocus={handleInputFocus}
                onKeyDown={handleKeyDown}
                placeholder="Ask about OmniPlay, resume, or skills..."
                disabled={isLoading || !!streamingMessageId}
                className="flex-1 bg-zinc-950 text-zinc-100 placeholder-zinc-500 text-base sm:text-sm px-3.5 py-2.5 rounded-xl border border-zinc-800 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading || !!streamingMessageId}
                aria-label="Send message"
                className="shrink-0 flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 disabled:opacity-40 disabled:hover:bg-emerald-500 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed"
              >
                {isLoading || streamingMessageId ? (
                  <Loader2 className="w-4 h-4 animate-spin text-zinc-950" />
                ) : (
                  <Send className="w-4 h-4 ml-0.5" />
                )}
              </button>
            </form>
            <div className="mt-2 hidden sm:flex items-center justify-between text-[10px] text-zinc-500 px-1">
              <span>Press ⌘K / Ctrl+K for Command Center</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="hover:text-emerald-400 transition-colors"
              >
                Direct: {personalInfo.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
