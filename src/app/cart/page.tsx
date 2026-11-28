"use client";

import Link from "next/link";
import { ArrowRight, FileText, MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";
import { PageHeader } from "@/components/PageHeader";
import { buildCartWhatsAppUrl } from "@/components/WhatsAppCartModal";

export default function CartPage() {
  const { getCartItemsDetailed, cartSubtotal, updateCartQty, removeFromCart } = useStore();
  const items = getCartItemsDetailed();
  const gst = Math.round(cartSubtotal * 0.18);
  const grandTotal = cartSubtotal + gst;

  return (
    <div>
      <PageHeader
        title="Equipment Cart"
        description="Review your selected commercial kitchen machinery, quantities, and GST estimate before checkout or quote request."
        crumbs={[{ label: "Cart" }]}
      />

      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-slate-400 mb-3" />
            <h2 className="text-lg font-bold text-slate-900">Your equipment cart is empty</h2>
            <p className="mt-1 text-sm text-slate-600">
              Explore commercial ovens, dough mixers, and SS-304 fabrication units.
            </p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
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
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-500">{product.sku} &bull; {product.powerType}</div>
                    <Link
                      href={`/products/${product.slug}`}
                      className="text-base font-bold text-slate-900 hover:text-orange-700"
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

                    <div className="text-right min-w-24">
                      <div className="text-sm font-bold text-slate-900">
                        {formatINR(product.price * quantity)}
                      </div>
                      <div className="text-[11px] text-slate-500">{formatINR(product.price)} each</div>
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
                    <span>Equipment Subtotal</span>
                    <span className="font-semibold text-slate-900">{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Estimated GST (18%)</span>
                    <span className="font-semibold text-slate-900">{formatINR(gst)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Crating &amp; Freight</span>
                    <span className="font-medium text-emerald-700">Calculated at Checkout</span>
                  </div>
                </div>

                <div className="flex justify-between text-base font-bold text-slate-900">
                  <span>Estimated Total</span>
                  <span>{formatINR(grandTotal)}</span>
                </div>

                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildCartWhatsAppUrl(items, cartSubtotal)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1ebe5b] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Order on WhatsApp</span>
                </a>

                <Link
                  href="/request-a-quote"
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-orange-600 px-4 py-2.5 text-sm font-semibold text-orange-700 hover:bg-orange-50"
                >
                  <FileText className="h-4 w-4" />
                  <span>Convert Cart to Formal B2B Quote</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

