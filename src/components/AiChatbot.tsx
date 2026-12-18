import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, MessageCircle, Sparkles } from "lucide-react";
import { getOpenStatus, RESTAURANT_INFO } from "@/data/restaurant";
import { buildSafeWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  actionLabel?: string;
  actionHref?: string;
}

const QUICK_PROMPTS = [
  "Train food delivery (PNR)",
  "Is Jain food cooked separately?",
  "Directions from Metro",
  "Book rooftop table",
  "Talk to a person",
];

function generateReply(input: string): Omit<ChatMessage, "id" | "sender"> {
  const q = input.toLowerCase();

  if (
    q.includes("agent") ||
    q.includes("person") ||
    q.includes("owner") ||
    q.includes("complaint") ||
    q.includes("call")
  ) {
    return {
      text: `You can reach our team directly on WhatsApp or call ${RESTAURANT_INFO.phoneDisplay} (7:00 AM – 12:00 AM).`,
      actionLabel: "Chat on WhatsApp",
      actionHref: buildSafeWhatsAppUrl("Namaste! I would like to speak with the team."),
    };
  }
  if (
    q.includes("train") ||
    q.includes("pnr") ||
    q.includes("cantt") ||
    q.includes("berth") ||
    q.includes("seat") ||
    q.includes("coach")
  ) {
    return {
      text: "We deliver hot, spill-proof Pure Veg & Jain meals to your train seat at Agra Cantt (AGC) and Agra Fort (AF). Please order at least 45–60 mins before arrival.",
      actionLabel: "Go to Train Order",
      actionHref: "#train-food",
    };
  }
  if (
    q.includes("jain") ||
    q.includes("onion") ||
    q.includes("garlic") ||
    q.includes("pyaaz") ||
    q.includes("lahsun")
  ) {
    return {
      text: "We offer separate Jain preparation using dedicated utensils with zero onion, zero garlic, and zero root vegetables (inside our pure veg premises). Try our Shuddha Jain Satvik Thali (₹340).",
      actionLabel: "View Jain Menu",
      actionHref: "#menu",
    };
  }
  if (
    q.includes("metro") ||
    q.includes("where") ||
    q.includes("address") ||
    q.includes("fort") ||
    q.includes("rasta") ||
    q.includes("kahan")
  ) {
    return {
      text: `We are at ${RESTAURANT_INFO.canonicalAddress} — ${RESTAURANT_INFO.metroWalkTime} from ${RESTAURANT_INFO.metroStation}, opposite Agra Fort.`,
      actionLabel: "See Metro & Map",
      actionHref: "#location",
    };
  }
  if (
    q.includes("book") ||
    q.includes("table") ||
    q.includes("rooftop") ||
    q.includes("group") ||
    q.includes("buffet")
  ) {
    return {
      text: "Rooftop & AC Family Hall are open 7:00 AM – 12:00 AM. Groups of 10+ can pre-book a buffet with an optional ₹100/guest UPI deposit (adjusted in the final bill).",
      actionLabel: "Book Table Now",
      actionHref: "#book",
    };
  }
  if (
    q.includes("menu") ||
    q.includes("thali") ||
    q.includes("price") ||
    q.includes("breakfast") ||
    q.includes("lassi") ||
    q.includes("kitna")
  ) {
    return {
      text: "Maharaja Thali is ₹380, Agra Bedai & Jalebi (7:00–11:30 AM) is ₹130, and Kulhad Kesar Pista Lassi is ₹110.",
      actionLabel: "Browse Full Menu",
      actionHref: "#menu",
    };
  }
  if (q.includes("open") || q.includes("close") || q.includes("timing") || q.includes("kab")) {
    const status = getOpenStatus();
    return {
      text: `Current status: ${status.label}. Daily hours are ${RESTAURANT_INFO.hours}.`,
      actionLabel: "Book a Table",
      actionHref: "#book",
    };
  }

  trackEvent("concierge_fallback", { intent: "unmatched" });
  return {
    text: "I didn't quite catch that—are you asking about Jain food, Menu prices, Table Booking, or Directions? For confirmed bookings, please chat with our team on WhatsApp.",
    actionLabel: "Chat on WhatsApp",
    actionHref: buildSafeWhatsAppUrl("Namaste! I have a question about Shripati Dwarkadhish."),
  };
}

export function AiChatbot({ hidden = false }: { hidden?: boolean }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Namaste! Automated assistant here. Ask about our separate Jain prep, rooftop tables, menu prices, or Dr. B.R. Ambedkar Metro directions. For confirmed bookings, use WhatsApp.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (hidden) return null;

  const toggleOpen = () => {
    const next = !open;
    if (next) trackEvent("concierge_open");
    setOpen(next);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    const reply = generateReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <div className="fixed bottom-20 right-4 z-40 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Shripati Automated Concierge"
          className="mb-3 flex h-[470px] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-[20px] border border-[#E5AA42]/35 bg-[#1D150F] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-[#E5AA42]/25 bg-[#140E09] px-4 py-3 text-[#FAF3E3]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E5AA42]/20 text-[#F0C465]">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight text-[#F0C465]">
                  Shripati Assistant
                </p>
                <p className="text-[10px] text-[#B5A38C]">
                  Automated · Confirm bookings on WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#DFD2BE] hover:bg-white/10 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-3.5 space-y-3"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    m.sender === "user"
                      ? "bg-[#F0C465] text-[#1A1108] font-medium rounded-br-sm"
                      : "bg-[#140E09] border border-[#E5AA42]/20 text-[#FAF3E3] rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
                {m.actionLabel && m.actionHref && (
                  <a
                    href={m.actionHref}
                    target={m.actionHref.startsWith("http") ? "_blank" : undefined}
                    rel={m.actionHref.startsWith("http") ? "noopener noreferrer" : undefined}
                    onClick={() => {
                      if (m.actionHref?.startsWith("#")) setOpen(false);
                    }}
                    className="btn-gold-gradient mt-1.5 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#1A1108]"
                  >
                    {m.actionLabel} →
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-1.5 overflow-x-auto border-t border-[#E5AA42]/15 bg-[#140E09] px-3 py-2">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                className="shrink-0 rounded-full border border-[#E5AA42]/30 bg-[#1D150F] px-2.5 py-1.5 text-[11px] font-medium text-[#DFD2BE] hover:border-[#F0C465] cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#E5AA42]/20 bg-[#140E09] p-2.5"
          >
            <label htmlFor="concierge-input" className="sr-only">
              Ask a question
            </label>
            <input
              ref={inputRef}
              id="concierge-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about PNR, Jain food, Metro..."
              className="flex-1 bg-transparent px-2 text-base sm:text-xs text-[#FAF3E3] placeholder:text-[#9A8873] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="btn-gold-gradient flex h-10 w-10 items-center justify-center rounded-full text-[#1A1108] cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center justify-end gap-2">
        {!open && (
          <a
            href={buildSafeWhatsAppUrl(
              "Namaste! I'd like to order or book a table at Shripati Dwarkadhish."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex h-12 items-center gap-2 rounded-full bg-[#1F8E49] px-4 text-xs font-bold text-white shadow-lg hover:bg-[#19773C] transition-all"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
        )}
        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Close AI Assistant" : "Ask AI Assistant"}
          onClick={toggleOpen}
          className="flex h-12 items-center gap-2 rounded-full border border-[#E5AA42]/45 bg-[#1D150F] px-4 text-xs font-bold text-[#F0C465] shadow-xl hover:border-[#F0C465] transition-all cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
          <span className="hidden min-[380px]:inline">
            {open ? "Close" : "Ask Assistant"}
          </span>
        </button>
      </div>
    </div>
  );
}
