"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  CheckCircle2,
  ExternalLink,
  FileText,
  Headphones,
  Heart,
  Maximize2,
  MessageSquare,
  Minimize2,
  Package,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { CATEGORIES, COLLECTIONS, ProductItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import {
  BotActionChip,
  BotMessage,
  BotWidgetType,
  generateBotReply,
} from "@/lib/kitchenBotEngine";

const CHAT_STORAGE_KEY = "hkw_kitchenbot_messages_v1";
const WHATSAPP_NUMBER = "919811077500";

function makeId(prefix = "msg"): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function nowTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function createInitialMessages(): BotMessage[] {
  return [
    {
      id: "welcome-1",
      sender: "bot",
      timestamp: "",
      text: "Welcome to Hind Kitchen World! I'm KitchenBot AI — your B2B kitchen assistant. Search equipment, view technical specs, request a BOQ quote, or get custom SS-304 fabrication support right here.",
      chips: [
        { label: "BROWSE CATEGORIES", query: "show categories" },
        { label: "TOP SELLING", query: "top selling equipment" },
        { label: "REQUEST QUOTE / BOQ", action: "open_quote" },
        { label: "CUSTOM CAD / SUPPORT", action: "open_support" },
      ],
    },
  ];
}

export function KitchenBotWidget() {
  const {
    allProducts,
    wishlist,
    toggleWishlist,
    isWishlisted,
    user,
    addInquiry,
  } = useStore();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<BotMessage[]>(createInitialMessages);
  const [hydrated, setHydrated] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CHAT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // Ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages, hydrated]);

  useEffect(() => {
    if (!open || !scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, open, expanded]);

  const pushBotWidget = (text: string, widget: BotWidgetType, extra?: Partial<BotMessage>) => {
    setMessages((prev) => [
      ...prev,
      {
        id: makeId("bot"),
        sender: "bot",
        timestamp: nowTime(),
        text,
        widget,
        ...extra,
      },
    ]);
  };

  const handleSendQuery = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: BotMessage = {
      id: makeId("usr"),
      sender: "user",
      text: trimmed,
      timestamp: nowTime(),
    };

    const reply = generateBotReply(trimmed, {
      allProducts,
      wishlistCount: wishlist.length,
      isLoggedIn: Boolean(user),
      userName: user?.name,
    });

    const botMsg: BotMessage = {
      id: makeId("bot"),
      sender: "bot",
      timestamp: nowTime(),
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  const handleChipClick = (chip: BotActionChip) => {
    if (chip.query) {
      handleSendQuery(chip.query);
      return;
    }
    if (chip.action === "open_quote") {
      pushBotWidget(
        "Submit your B2B Commercial Quote (BOQ) request below:",
        "quote_form"
      );
      return;
    }
    if (chip.action === "open_support") {
      pushBotWidget(
        "Submit a Custom SS-304 Fabrication (CAD) or Technical Support request below:",
        "support_form"
      );
      return;
    }
    if (chip.action === "open_whatsapp") {
      pushBotWidget(
        "Connect directly with our New Delhi sales & engineering desk on WhatsApp:",
        "whatsapp"
      );
    }
  };

  const handleShowProductSpecs = (product: ProductItem) => {
    const specLines = Object.entries(product.specs || {})
      .map(([k, v]) => `• ${k}: ${v}`)
      .join("\n");
    setMessages((prev) => [
      ...prev,
      {
        id: makeId("bot"),
        sender: "bot",
        timestamp: nowTime(),
        text: `${product.name} (${product.sku})\nMaterial: ${product.material}\nDimensions: ${product.dimensions}\nPower: ${product.powerType}\nWarranty: ${product.warranty}\nLead Time: ${product.leadTime}${specLines ? `\n\nTechnical Specs:\n${specLines}` : ""}`,
        chips: [
          { label: "REQUEST QUOTE", action: "open_quote" },
          { label: "TALK TO SUPPORT", action: "open_support" },
        ],
      },
    ]);
  };

  const handleCategorySelect = (categorySlug: string, categoryName: string) => {
    const items = allProducts.filter((p) => p.categorySlug === categorySlug).slice(0, 6);
    pushBotWidget(
      items.length > 0
        ? `Showing ${items.length} products in ${categoryName}:`
        : `No products found in ${categoryName}.`,
      "products",
      {
        products: items,
        chips: [{ label: `OPEN ${categoryName.toUpperCase()} PAGE`, href: `/categories/${categorySlug}` }],
      }
    );
  };

  const resetChat = () => {
    const initial = createInitialMessages();
    setMessages(initial);
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-2.5 sm:gap-3">
      {open && (
        <div
          className={`flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl transition-all ${
            expanded
              ? "w-[calc(100vw-1.5rem)] sm:w-[540px] h-[min(84vh,680px)]"
              : "w-[calc(100vw-1.5rem)] sm:w-[400px] h-[min(78vh,560px)]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-200 bg-[#13233A] px-4 py-3 text-white shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8F471F] text-white">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                  <span>KITCHENBOT AI</span>
                  <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" title="Online" />
                </div>
                <p className="text-[10px] text-slate-300">
                  Catalog • Specs • Quote • Support
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                title={expanded ? "Compact size" : "Expand chat"}
                aria-label={expanded ? "Compact size" : "Expand chat"}
                className="hidden sm:inline-flex rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close KitchenBot"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick Capability Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-slate-100 bg-slate-50 px-3 py-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSendQuery("show categories")}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-[#13233A] hover:border-[#8F471F] hover:text-[#8F471F]"
            >
              <Sparkles className="h-3 w-3 text-[#8F471F]" />
              Catalog
            </button>
            <button
              type="button"
              onClick={() => handleChipClick({ label: "Quote", action: "open_quote" })}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-[#13233A] hover:border-[#8F471F] hover:text-[#8F471F]"
            >
              <FileText className="h-3 w-3 text-[#8F471F]" />
              Quote
            </button>
            <button
              type="button"
              onClick={() => handleChipClick({ label: "Support", action: "open_support" })}
              className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-[#13233A] hover:border-[#8F471F] hover:text-[#8F471F]"
            >
              <Headphones className="h-3 w-3 text-[#8F471F]" />
              Support
            </button>
          </div>

          {/* Message Stream */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto bg-slate-50/50 p-3.5 space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-[#13233A] text-white rounded-br-sm"
                      : "border border-slate-200 bg-white text-slate-700 shadow-sm rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>

                {/* Inline Interactive Widgets */}
                {msg.sender === "bot" && msg.widget === "products" && msg.products && (
                  <div className="mt-2 w-full space-y-2">
                    {msg.products.map((product) => {
                      const imgSrc = product.thumbnail || product.images?.[0];
                      const wishlisted = isWishlisted(product.id);
                      return (
                        <div
                          key={product.id}
                          className="flex gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm"
                        >
                          {imgSrc ? (
                            <img
                              src={imgSrc}
                              alt={product.name}
                              className="h-16 w-16 shrink-0 rounded-lg border border-slate-100 object-cover bg-slate-50"
                            />
                          ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-slate-50 text-slate-400">
                              <Package className="h-5 w-5" />
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-1">
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={() => setOpen(false)}
                                className="truncate text-xs font-bold text-[#13233A] hover:text-[#8F471F]"
                              >
                                {product.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => toggleWishlist(product.id)}
                                aria-label="Toggle wishlist"
                                className={`shrink-0 rounded p-1 ${
                                  wishlisted ? "text-rose-600" : "text-slate-400 hover:text-rose-500"
                                }`}
                              >
                                <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
                              </button>
                            </div>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
                              <span className="font-mono">{product.sku}</span>
                              <span>•</span>
                              <span>{product.powerType}</span>
                              <span>•</span>
                              <span className={product.inStock ? "text-emerald-700 font-semibold" : "text-amber-700 font-semibold"}>
                                {product.inStock ? "In Stock" : "Made to Order"}
                              </span>
                            </div>
                            <div className="mt-2 flex items-center justify-end gap-1">
                              <button
                                type="button"
                                onClick={() => handleShowProductSpecs(product)}
                                className="rounded-md border border-slate-200 px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-50"
                              >
                                Specs
                              </button>
                              <Link
                                href={`/products/${product.slug}`}
                                onClick={() => setOpen(false)}
                                className="rounded-md bg-[#8F471F] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-[#763916]"
                              >
                                View
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {msg.sender === "bot" && msg.widget === "categories" && (
                  <div className="mt-2 grid w-full grid-cols-2 gap-1.5">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() => handleCategorySelect(cat.slug, cat.name)}
                        className="rounded-xl border border-slate-200 bg-white p-2.5 text-left shadow-sm transition hover:border-[#8F471F]"
                      >
                        <div className="text-[11px] font-bold text-[#13233A]">{cat.name}</div>
                        <div className="mt-0.5 line-clamp-1 text-[10px] text-slate-500">{cat.tagline}</div>
                      </button>
                    ))}
                  </div>
                )}

                {msg.sender === "bot" && msg.widget === "suites" && (
                  <div className="mt-2 w-full space-y-2">
                    {COLLECTIONS.map((col) => (
                      <div
                        key={col.slug}
                        className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                      >
                        <div className="text-xs font-bold text-[#13233A]">{col.name}</div>
                        <div className="mt-0.5 text-[11px] text-slate-600">{col.subtitle}</div>
                        <div className="mt-2 flex flex-wrap gap-1">
                          {col.benefits.map((b) => (
                            <span
                              key={b}
                              className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-semibold text-slate-700"
                            >
                              {b}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleChipClick({ label: "Quote", action: "open_quote" })}
                            className="rounded-md bg-[#13233A] px-2.5 py-1 text-[10px] font-bold text-white hover:bg-slate-800"
                          >
                            Request Suite Quote
                          </button>
                          <Link
                            href="/industries"
                            onClick={() => setOpen(false)}
                            className="rounded-md border border-slate-200 px-2.5 py-1 text-[10px] font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            Explore Industries
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {msg.sender === "bot" && msg.widget === "wishlist" && (
                  <BotWishlistCard
                    products={allProducts.filter((p) => wishlist.includes(p.id))}
                    onToggleWishlist={toggleWishlist}
                    onCloseWidget={() => setOpen(false)}
                  />
                )}

                {msg.sender === "bot" && msg.widget === "quote_form" && (
                  <BotQuoteFormCard
                    user={user}
                    onSubmitInquiry={addInquiry}
                  />
                )}

                {msg.sender === "bot" && msg.widget === "support_form" && (
                  <BotSupportFormCard user={user} onSubmitInquiry={addInquiry} />
                )}

                {msg.sender === "bot" && msg.widget === "whatsapp" && (
                  <div className="mt-2 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-2">
                    <div className="text-xs font-bold text-emerald-950">
                      Hind Kitchen World Sales Desk
                    </div>
                    <div className="text-[11px] text-emerald-900">
                      WhatsApp: +91 98110 77500 • Okhla Industrial Estate, New Delhi
                    </div>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        "Hello Hind Kitchen World, I need assistance with commercial kitchen equipment."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Open WhatsApp Chat
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}

                {/* Action Chips */}
                {msg.sender === "bot" && msg.chips && msg.chips.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.chips.map((chip) =>
                      chip.href ? (
                        <Link
                          key={chip.label}
                          href={chip.href}
                          onClick={() => setOpen(false)}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#13233A] hover:border-[#8F471F] hover:text-[#8F471F]"
                        >
                          {chip.label}
                        </Link>
                      ) : (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => handleChipClick(chip)}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold tracking-wide text-[#13233A] hover:border-[#8F471F] hover:text-[#8F471F]"
                        >
                          {chip.label}
                        </button>
                      )
                    )}
                  </div>
                )}

                {msg.timestamp && (
                  <span className="mt-1 px-1 text-[9px] text-slate-400">{msg.timestamp}</span>
                )}
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendQuery(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about ovens, specs, quotes, support..."
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-[#13233A] placeholder:text-slate-400 focus:border-[#8F471F] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#13233A] text-white transition hover:bg-[#8F471F]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Bottom-right Dock: KitchenBot */}
      <div className="flex flex-col items-end gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle KitchenBot"
          suppressHydrationWarning
          className="inline-flex h-9 sm:h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 sm:px-4 text-[11px] font-bold uppercase tracking-wider text-[#13233A] shadow-md transition-all hover:-translate-y-0.5 hover:border-[#13233A] hover:bg-slate-50"
        >
          <Bot className="h-4 w-4 text-[#8F471F]" />
          <span className="hidden min-[480px]:inline">KITCHENBOT</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------- Inline Sub-Widgets ---------------- */

function BotWishlistCard({
  products,
  onToggleWishlist,
  onCloseWidget,
}: {
  products: ProductItem[];
  onToggleWishlist: (id: string) => void;
  onCloseWidget: () => void;
}) {
  if (products.length === 0) return null;

  return (
    <div className="mt-2 w-full space-y-1.5">
      {products.map((p) => (
        <div
          key={p.id}
          className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm"
        >
          <div className="min-w-0 flex-1">
            <Link
              href={`/products/${p.slug}`}
              onClick={onCloseWidget}
              className="block truncate text-[11px] font-bold text-[#13233A] hover:text-[#8F471F]"
            >
              {p.name}
            </Link>
            <div className="text-[10px] text-slate-500">{p.sku} &bull; {p.powerType}</div>
          </div>
          <div className="flex items-center gap-1">
            <Link
              href={`/products/${p.slug}`}
              onClick={onCloseWidget}
              className="rounded-md bg-[#8F471F] px-2 py-1 text-[10px] font-bold text-white"
            >
              View
            </Link>
            <button
              type="button"
              onClick={() => onToggleWishlist(p.id)}
              className="rounded-md border border-slate-200 px-2 py-1 text-[10px] text-slate-600"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

function BotQuoteFormCard({
  user,
  onSubmitInquiry,
}: {
  user: { name: string; email: string; phone: string; company: string } | null;
  onSubmitInquiry: (inq: {
    name: string;
    email: string;
    subject: string;
    channel: "Contact Form" | "Support Ticket" | "Custom CAD";
  }) => void;
}) {
  const [name, setName] = useState(user?.name || "");
  const [company, setCompany] = useState(user?.company || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [projectType, setProjectType] = useState("Cloud Kitchen Setup");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (submittedRef) {
    return (
      <div className="mt-2 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Quote Request Logged ({submittedRef})</span>
        </div>
        <p className="text-[11px] text-emerald-900">
          Our B2B engineering desk will email your itemized BOQ quotation within 24 hours.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `QT-2026-${Math.floor(500 + Math.random() * 400)}`;
    onSubmitInquiry({
      name: `${name} (${company || "B2B"})`,
      email,
      subject: `[${refId}] BOQ Quote: ${projectType}${notes ? ` — ${notes}` : ""}`,
      channel: "Contact Form",
    });
    setSubmittedRef(refId);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 shadow-sm space-y-2"
    >
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#13233A]">
        Quick BOQ Quote Request
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name *"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
        />
        <input
          required
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company / Brand *"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email *"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
        />
        <input
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone / WhatsApp *"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
        />
      </div>
      <select
        value={projectType}
        onChange={(e) => setProjectType(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px]"
      >
        <option>Cloud Kitchen Setup</option>
        <option>Artisan Bakery &amp; Cafe</option>
        <option>Hotel &amp; Banquet Kitchen</option>
        <option>QSR / Shawarma Outlet</option>
        <option>Custom SS-304 Fabrication Only</option>
      </select>
      <textarea
        rows={2}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Dimensions, city, or equipment list..."
        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
      />
      <button
        type="submit"
        className="w-full rounded-lg bg-[#8F471F] py-1.5 text-[11px] font-bold text-white hover:bg-[#763916]"
      >
        Submit BOQ Quote Request
      </button>
    </form>
  );
}

function BotSupportFormCard({
  user,
  onSubmitInquiry,
}: {
  user: { name: string; email: string } | null;
  onSubmitInquiry: (inq: {
    name: string;
    email: string;
    subject: string;
    channel: "Contact Form" | "Support Ticket" | "Custom CAD";
  }) => void;
}) {
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [channel, setChannel] = useState<"Custom CAD" | "Support Ticket" | "Contact Form">("Custom CAD");
  const [subject, setSubject] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mt-2 w-full rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Request Submitted</span>
        </div>
        <p className="text-[11px] text-emerald-900">
          Your {channel} ticket has been logged. Our team will respond shortly.
        </p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitInquiry({ name, email, subject, channel });
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-3 shadow-sm space-y-2"
    >
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#13233A]">
        Custom CAD / Technical Support
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your Name *"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email *"
          className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
        />
      </div>
      <select
        value={channel}
        onChange={(e) => setChannel(e.target.value as "Custom CAD" | "Support Ticket" | "Contact Form")}
        className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px]"
      >
        <option value="Custom CAD">Custom SS-304 Fabrication / CAD</option>
        <option value="Support Ticket">Technical Support / Spare Parts</option>
        <option value="Contact Form">Sales Callback</option>
      </select>
      <textarea
        required
        rows={2}
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Describe dimensions, power/gas requirements, or issue..."
        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-[11px]"
      />
      <button
        type="submit"
        className="w-full rounded-lg bg-[#13233A] py-1.5 text-[11px] font-bold text-white hover:bg-slate-800"
      >
        Send Request
      </button>
    </form>
  );
}
