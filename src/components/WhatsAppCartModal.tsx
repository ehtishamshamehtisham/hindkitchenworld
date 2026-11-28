"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ShoppingBag, X } from "lucide-react";
import { formatINR, ProductItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

const WHATSAPP_NUMBER = "919811077500";

export function buildCartWhatsAppUrl(
  items: Array<{ product: ProductItem; quantity: number }>,
  subtotal: number,
  note?: string
): string {
  const lines = [
    "Hello Hind Kitchen World, I would like to inquire / order:",
    "",
    ...items.map(
      ({ product, quantity }, idx) =>
        `${idx + 1}. ${product.name} (SKU: ${product.sku}) x ${quantity} — ${formatINR(
          product.price * quantity
        )}`
    ),
    "",
    `Estimated Subtotal: ${formatINR(subtotal)} (+ 18% GST)`,
  ];

  if (note && note.trim()) {
    lines.push(`Delivery City / Note: ${note.trim()}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export function WhatsAppCartModal() {
  const {
    whatsappModalOpen,
    closeWhatsAppCartModal,
    lastAddedItem,
    getCartItemsDetailed,
    cartCount,
    cartSubtotal,
  } = useStore();
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!whatsappModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeWhatsAppCartModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [whatsappModalOpen, closeWhatsAppCartModal]);

  const items = getCartItemsDetailed();
  if (!whatsappModalOpen || items.length === 0) return null;

  const highlight = lastAddedItem?.product || items[0].product;
  const thumbSrc = highlight.thumbnail || highlight.images?.[0];
  const whatsappHref = buildCartWhatsAppUrl(items, cartSubtotal, note);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Send Cart on WhatsApp"
      onClick={closeWhatsAppCartModal}
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-slate-950/60 p-3 sm:p-6 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-100 bg-emerald-50/70 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#13233A]">
              Added to Cart &bull; Quick WhatsApp Order
            </span>
          </div>
          <button
            type="button"
            onClick={closeWhatsAppCartModal}
            aria-label="Close popup"
            className="rounded-lg p-1 text-slate-500 hover:bg-white hover:text-[#13233A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Highlighted Added Product */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3">
            {thumbSrc ? (
              <img
                src={thumbSrc}
                alt={highlight.name}
                className="h-14 w-16 shrink-0 rounded-lg border border-slate-200 object-cover bg-white"
              />
            ) : (
              <div className="flex h-14 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#13233A]">
                <ShoppingBag className="h-5 w-5 text-[#8F471F]" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-mono font-bold text-slate-500">
                {highlight.sku}
              </div>
              <div className="truncate text-sm font-extrabold text-[#13233A]">
                {highlight.name}
              </div>
              <div className="mt-0.5 text-xs font-bold text-[#8F471F]">
                {formatINR(highlight.price)} &bull; {cartCount} item{cartCount === 1 ? "" : "s"} in cart
              </div>
            </div>
          </div>

          {items.length > 1 && (
            <div className="max-h-28 overflow-y-auto rounded-xl border border-slate-100 bg-white px-3 py-2 text-xs divide-y divide-slate-100">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-2 py-1.5">
                  <span className="truncate text-slate-700">
                    {product.name} <span className="text-slate-400">× {quantity}</span>
                  </span>
                  <span className="shrink-0 font-semibold text-[#13233A]">
                    {formatINR(product.price * quantity)}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-bold text-[#13233A] mb-1">
              Delivery City or Quick Note (Optional)
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g., Need delivery in Mumbai / GST billing required"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#13233A] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3.5 py-2.5 text-xs">
            <span className="text-slate-600 font-medium">Cart Subtotal (+18% GST)</span>
            <span className="text-sm font-extrabold text-[#13233A]">
              {formatINR(cartSubtotal)}
            </span>
          </div>

          <div className="space-y-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeWhatsAppCartModal}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-[#1ebe5b] transition-colors"
            >
              <span>Send WhatsApp Message</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/cart"
                onClick={closeWhatsAppCartModal}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-center text-xs font-bold text-[#13233A] hover:border-[#13233A]"
              >
                View Cart ({cartCount})
              </Link>
              <button
                type="button"
                onClick={closeWhatsAppCartModal}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

