"use client";

import Link from "next/link";
import { useState } from "react";
import { Bot, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.14L2 22l5-1.5A9.96 9.96 0 1 0 12.04 2Zm5.8 14.07c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.82-4.2-4.96-4.4-.15-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.71.81 2 .95.29.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2Z" />
    </svg>
  );
}

export function KitchenBotWidget() {
  const { cartCount, openWhatsAppCartModal } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] sm:w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-[#13233A]">
                <Bot className="h-3.5 w-3.5" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#13233A]">
                KITCHENBOT AI
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close KitchenBot"
              suppressHydrationWarning
              className="rounded p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-3 text-xs text-slate-600 leading-relaxed">
            Welcome to Hind Kitchen World! What equipment are you looking for today?
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              { label: "EXPLORE SHOP", href: "/shop" },
              { label: "BAKERY EQUIPMENT", href: "/categories/bakery-equipment" },
              { label: "COOKING RANGES", href: "/categories/cooking-equipment" },
              { label: "REQUEST QUOTE", href: "/request-a-quote" },
              { label: "TALK TO SALES", href: "/contact" },
            ].map((chip) => (
              <Link
                key={chip.label}
                href={chip.href}
                onClick={() => setOpen(false)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] font-bold tracking-wide text-[#13233A] hover:border-[#8F471F] hover:text-[#8F471F]"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Bottom-right Vertical Dock: WhatsApp, Instagram, Facebook & KitchenBot */}
      <div className="flex flex-col items-end gap-2">
        {cartCount > 0 ? (
          <button
            type="button"
            onClick={openWhatsAppCartModal}
            aria-label="Send cart items on WhatsApp"
            title={`Send ${cartCount} cart item(s) on WhatsApp`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#25D366] bg-[#25D366] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5b]"
          >
            <WhatsAppIcon />
            <span className="absolute -left-1.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#13233A] px-1 text-[9px] font-bold text-white shadow-sm">
              {cartCount}
            </span>
          </button>
        ) : (
          <a
            href="https://wa.me/919811077500"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Hind Kitchen World"
            title="WhatsApp Engineering & Sales"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#25D366] shadow-md transition-all hover:-translate-y-0.5 hover:border-[#25D366] hover:bg-emerald-50/40"
          >
            <WhatsAppIcon />
          </a>
        )}

        <a
          href="https://www.instagram.com/hindkitchenworld/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram Hind Kitchen World"
          title="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#E1306C] shadow-md transition-all hover:-translate-y-0.5 hover:border-[#E1306C] hover:bg-pink-50/40"
        >
          <InstagramIcon />
        </a>

        <a
          href="https://www.facebook.com/hindkitchenworld/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook Hind Kitchen World"
          title="Facebook"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#1877F2] shadow-md transition-all hover:-translate-y-0.5 hover:border-[#1877F2] hover:bg-blue-50/40"
        >
          <FacebookIcon />
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle KitchenBot"
          suppressHydrationWarning
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 min-[480px]:px-4 text-[11px] font-bold uppercase tracking-wider text-[#13233A] shadow-md transition-all hover:-translate-y-0.5 hover:border-[#13233A] hover:bg-slate-50"
        >
          <Bot className="h-4 w-4 text-[#8F471F]" />
          <span className="hidden min-[480px]:inline">KITCHENBOT</span>
        </button>
      </div>
    </div>
  );
}
