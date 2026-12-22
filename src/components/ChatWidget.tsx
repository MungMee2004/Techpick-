"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";
import { formatPriceTHB, getProductsByIds } from "@/lib/products";
import type { ChatMessage } from "@/types/product";

const QUICK_QUESTIONS = [
  "แนะนำโน้ตบุ๊กเรียนออนไลน์ งบไม่เกิน 30,000 บาท",
  "อยากได้หูฟังตัดเสียงรบกวน ราคาคุ้มๆ",
  "มีแท็บเล็ตพร้อมปากกาจดโน้ตไหม",
  "สมาร์ทวอทช์สำหรับใส่วิ่ง แบตอึดๆ",
];

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "สวัสดีครับ! ผมคือผู้ช่วย TechPick ยินดีช่วยแนะนำอุปกรณ์ไอทีจากรายการสินค้าของเรา บอกงบหรือการใช้งานที่ต้องการได้เลยครับ",
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setIsTyping(true);

    try {
      const historyPayload = nextMessages
        .filter((m) => m.id !== "welcome" && !m.isError)
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload.slice(0, -1),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "assistant",
            content:
              data?.error || "เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง",
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: "assistant",
          content: data.message,
          productIds: Array.isArray(data.productIds) ? data.productIds : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: "ไม่สามารถเชื่อมต่ออินเทอร์เน็ตหรือเซิร์ฟเวอร์ได้ในขณะนี้",
          isError: true,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="soft-shadow-indigo mb-3 flex h-[520px] w-[calc(100vw-2.5rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl border border-indigo-100 bg-white">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#4F46E5] px-5 py-4 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold">TechPick Assistant</div>
                <div className="text-[11px] text-indigo-100">
                  ผู้ช่วยแนะนำอุปกรณ์ไอที AI
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-xl p-1.5 text-indigo-100 transition-colors hover:bg-white/15 hover:text-white"
              aria-label="ปิดหน้าต่างแชท"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/60 p-4">
            {messages.map((msg) => {
              const recommendedProducts = msg.productIds?.length
                ? getProductsByIds(msg.productIds)
                : [];

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-sm bg-[#4F46E5] text-white"
                        : msg.isError
                          ? "rounded-bl-sm border border-rose-200 bg-rose-50 text-rose-700"
                          : "rounded-bl-sm border border-slate-100 bg-white text-slate-800 shadow-sm"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Product Cards inside Chat */}
                  {recommendedProducts.length > 0 && (
                    <div className="mt-2.5 w-full max-w-[90%] space-y-2">
                      {recommendedProducts.map((product) => (
                        <Link
                          key={product.id}
                          href={`/products/${product.id}`}
                          onClick={() => setIsOpen(false)}
                          className="block rounded-2xl border border-indigo-100 bg-white p-3 shadow-sm transition-all hover:border-[#4F46E5]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-medium text-[#4F46E5]">
                              {product.category} • {product.brand}
                            </span>
                            <span className="text-xs font-bold text-[#4F46E5]">
                              {formatPriceTHB(product.price)}
                            </span>
                          </div>
                          <div className="mt-1 text-sm font-semibold text-slate-900">
                            {product.name}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            คลิกเพื่อดูสเปก จุดเด่น จุดด้อย →
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-100 bg-white px-4 py-3 text-xs text-slate-500 shadow-sm">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#4F46E5] [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#4F46E5] [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#4F46E5]" />
                  <span className="ml-1">กำลังพิมพ์...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions */}
          <div className="border-t border-slate-100 bg-white px-3 py-2">
            <div className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-slate-400">
              <Sparkles className="h-3 w-3 text-[#4F46E5]" />
              คำถามด่วน
            </div>
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isTyping}
                  onClick={() => sendMessage(q)}
                  className="shrink-0 rounded-full border border-indigo-100 bg-[#EEF2FF]/60 px-3 py-1 text-xs text-[#4F46E5] transition-colors hover:bg-[#4F46E5] hover:text-white disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-100 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="พิมพ์คำถาม เช่น มีงบ 15,000 ซื้อรุ่นไหนดี?"
              disabled={isTyping}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#4F46E5] focus:bg-white focus:outline-none disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5] text-white transition-colors hover:bg-[#4338CA] disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="ส่งข้อความ"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="soft-shadow-indigo ml-auto flex h-14 items-center gap-2.5 rounded-full bg-[#4F46E5] px-5 text-sm font-semibold text-white transition-transform hover:scale-105 hover:bg-[#4338CA]"
        aria-label="เปิดแชทบอท TechPick"
      >
        {isOpen ? (
          <X className="h-5 w-5" />
        ) : (
          <>
            <MessageCircle className="h-5 w-5" />
            <span className="hidden sm:inline">ถาม AI แนะนำสินค้า</span>
          </>
        )}
      </button>
    </div>
  );
}
