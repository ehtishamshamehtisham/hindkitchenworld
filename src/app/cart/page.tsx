"use client";

import Link from "next/link";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/PageHeader";
import { buildCartWhatsAppUrl } from "@/components/WhatsAppCartModal";

export default function CartPage() {
  const { getCartItemsDetailed, cartCount, updateCartQty, removeFromCart } = useStore();
  const items = getCartItemsDetailed();

  return (
    <div className="bg-[#FAF9F6] text-[#171717]">
      <PageHeader
        title="Equipment Cart"
        description="Review your selected commercial kitchen machinery and quantities, then send your order directly on WhatsApp."
        crumbs={[{ label: "Cart" }]}
      />

      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {items.length === 0 ? (
          <div className="rounded-[2px] border border-[#D2D0C9] bg-white p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#806A45] mb-3" />
            <h2
              className="text-[22px] font-semibold text-[#171717]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Your equipment cart is empty
            </h2>
            <p className="mt-1.5 text-sm text-[#626262]">
              Explore commercial ovens, dough mixers, and SS-304 fabrication units.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-[44px] items-center justify-center rounded-[2px] bg-[#003522] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#002618]"
            >
              Browse Equipment
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[2px] border border-[#D2D0C9] bg-white p-5"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-500">{product.sku} &bull; {product.powerType}</div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-base font-bold text-slate-900 hover:text-zinc-900"
                    >
                      {product.name}
                    </Link>
                    <div className="text-xs text-slate-500">{product.dimensions} &bull; {product.leadTime}</div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="flex items-center rounded-lg border border-slate-300">
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, quantity - 1)}
                        className="p-2 text-slate-600 hover:bg-slate-50"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-sm font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, quantity + 1)}
                        className="p-2 text-slate-600 hover:bg-slate-50"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>
                <div className="space-y-2 text-sm border-b border-slate-100 pb-4">
                  <div className="flex justify-between text-slate-600">
                    <span>Selected Products</span>
                    <span className="font-semibold text-slate-900">{items.length}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Total Units</span>
                    <span className="font-semibold text-slate-900">{cartCount}</span>
                  </div>
                </div>

                <a
                  href={buildCartWhatsAppUrl(items)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-3 text-sm font-bold text-white hover:bg-[#1ebe5b] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

