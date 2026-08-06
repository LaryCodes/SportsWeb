"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Send, Bot, ChevronRight } from "lucide-react";
import { CHATBOT_QA, BRANCHES, WHATSAPP_MESSAGE } from "@/lib/config";
import { formatWhatsAppUrl } from "@/lib/utils";

type Message = {
  id: string;
  type: "bot" | "user";
  text: string;
  timestamp: Date;
};

const WELCOME_MESSAGE =
  "👋 Hi! I'm the C Ronaldo Sports assistant. How can I help you today? Choose a question below or ask anything!";

const WA_CTA_MESSAGE =
  "💬 For personalized help, pricing, and orders — chat with us on WhatsApp right now!";

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showBadge, setShowBadge] = useState(true);
  const [askedIds, setAskedIds] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const waUrl = formatWhatsAppUrl(BRANCHES[0].whatsapp, WHATSAPP_MESSAGE);

  const addMessage = useCallback((msg: Omit<Message, "id" | "timestamp">) => {
    setMessages((prev) => [
      ...prev,
      {
        ...msg,
        id: Math.random().toString(36).slice(2),
        timestamp: new Date(),
      },
    ]);
  }, []);

  const simulateTyping = useCallback(
    async (text: string, delay = 800) => {
      setIsTyping(true);
      await new Promise((r) => setTimeout(r, delay));
      setIsTyping(false);
      addMessage({ type: "bot", text });
    },
    [addMessage]
  );

  // Initialize welcome message when opened
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      simulateTyping(WELCOME_MESSAGE, 600);
    }
  }, [isOpen, messages.length, simulateTyping]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Show badge after 3s
  useEffect(() => {
    const timer = setTimeout(() => setShowBadge(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleQuestion = async (qa: (typeof CHATBOT_QA)[0]) => {
    setShowBadge(false);
    // Add user message
    addMessage({ type: "user", text: qa.question });
    setAskedIds((prev) => new Set([...prev, qa.id]));
    // Bot types and responds
    await simulateTyping(qa.answer, 1000 + Math.random() * 500);
    // Show WhatsApp CTA after response
    await new Promise((r) => setTimeout(r, 400));
    await simulateTyping(WA_CTA_MESSAGE, 800);
  };

  const unansweredQA = CHATBOT_QA.filter((qa) => !askedIds.has(qa.id));

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="fixed bottom-24 right-4 md:right-6 z-50 w-[340px] max-w-[calc(100vw-32px)] rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            style={{ background: "#111" }}
            role="dialog"
            aria-label="Sales Assistant"
          >
            {/* Header */}
            <div className="bg-[#D62828] px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 bg-white/20 rounded-full flex items-center justify-center">
                    <Bot size={18} className="text-white" />
                  </div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2 border-[#D62828]" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm">Sales Assistant</div>
                  <div className="text-white/70 text-xs">C Ronaldo Sports · Online</div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/80 hover:text-white transition-colors p-1"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto px-4 py-4 flex flex-col gap-3 scroll-smooth">
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                  >
                    {msg.type === "bot" && (
                      <div className="w-6 h-6 bg-[#D62828]/20 rounded-full flex items-center justify-center mr-2 mt-1 flex-shrink-0">
                        <Bot size={12} className="text-[#D62828]" />
                      </div>
                    )}
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                        msg.type === "user"
                          ? "bg-[#D62828] text-white rounded-tr-sm"
                          : "bg-[#1a1a1a] text-white rounded-tl-sm border border-white/5"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-[#D62828]/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot size={12} className="text-[#D62828]" />
                  </div>
                  <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center">
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                    <div className="typing-dot" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Questions */}
            {unansweredQA.length > 0 && (
              <div className="px-4 pb-3 border-t border-white/5 pt-3">
                <div className="text-[10px] text-[#AAAAAA] uppercase tracking-wider mb-2">
                  Quick Questions
                </div>
                <div className="flex flex-col gap-1.5">
                  {unansweredQA.map((qa) => (
                    <button
                      key={qa.id}
                      onClick={() => handleQuestion(qa)}
                      disabled={isTyping}
                      className="text-left text-xs text-white bg-[#1a1a1a] hover:bg-[#D62828]/20 border border-white/5 hover:border-[#D62828]/30 rounded-xl px-3 py-2.5 transition-all duration-200 flex items-center justify-between gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span>{qa.question}</span>
                      <ChevronRight size={12} className="text-[#AAAAAA] flex-shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* WhatsApp CTA */}
            <div className="px-4 pb-4 pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="chatbot-whatsapp-btn"
                className="btn-whatsapp w-full justify-center text-xs"
              >
                <MessageCircle size={14} />
                Continue on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <div className="fixed bottom-5 right-4 md:right-6 z-50">
        <AnimatePresence>
          {showBadge && !isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="absolute -top-10 right-0 bg-white text-[#111] text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap"
            >
              Need help? Ask us! 💬
              <div className="absolute -bottom-1.5 right-4 w-3 h-3 bg-white rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => {
            setIsOpen(!isOpen);
            setShowBadge(false);
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-[#D62828] rounded-full flex items-center justify-center shadow-2xl shadow-[#D62828]/40 relative"
          aria-label="Open sales assistant"
          id="chatbot-toggle-btn"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X size={22} className="text-white" />
              </motion.div>
            ) : (
              <motion.div
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <MessageCircle size={22} className="text-white" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pulse ring */}
          {!isOpen && (
            <div className="absolute inset-0 rounded-full border-2 border-[#D62828] animate-pulse-ring" />
          )}

          {/* Unread badge */}
          {!isOpen && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
              <span className="text-[9px] font-bold text-white">1</span>
            </div>
          )}
        </motion.button>
      </div>
    </>
  );
}
