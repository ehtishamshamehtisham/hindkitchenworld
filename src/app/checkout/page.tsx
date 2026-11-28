"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";
import { PageHeader } from "@/components/PageHeader";

export default function CheckoutPage() {
  const { getCartItemsDetailed, cartSubtotal, user, clearCart } = useStore();
  const items = getCartItemsDetailed();
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [company, setCompany] = useState(user?.company || "");
  const [gstin, setGstin] = useState(user?.gstin || "");
  const [contactName, setContactName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [address, setAddress] = useState("");
  const [paymentMode, setPaymentMode] = useState<"neft" | "card" | "advance">("neft");

  const gst = Math.round(cartSubtotal * 0.18);
  const total = cartSubtotal + gst;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `HKW-2026-${Math.floor(1100 + Math.random() * 8800)}`;
    setPlacedOrderId(id);
    clearCart();
  };

  if (placedOrderId) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-sm space-y-4">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h1 className="text-2xl font-bold text-slate-900">Order Confirmed: {placedOrderId}</h1>
          <p className="text-sm text-slate-600">
            Thank you, {contactName || "Partner"}. Our dispatch team has received your commercial order and will share
            the GST proforma &amp; freight docket shortly.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <Link
              href={`/account/orders/${placedOrderId}`}
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
            >
              View Order Details
            </Link>
            <Link
              href="/shop"
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Commercial Checkout"
        description="Complete GST billing, site delivery instructions, and payment terms."
        crumbs={[
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14">
        <form onSubmit={handlePlaceOrder} className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">1. Business &amp; Delivery Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Contact Person Name"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  required
                  placeholder="Phone / WhatsApp"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Company / Restaurant Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="GSTIN (Optional for Tax Credit)"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm uppercase"
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="Complete kitchen/warehouse delivery address including loading dock / floor access notes..."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900">2. Payment Method</h2>
              {[
                { id: "neft" as const, label: "RTGS / NEFT / Corporate Bank Transfer (Zero Convenience Fee)" },
                { id: "advance" as const, label: "50% Fabrication Advance + 50% Before Dispatch (B2B)" },
                { id: "card" as const, label: "UPI / Corporate Credit or Debit Card" },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-center gap-3 rounded-lg border p-3.5 cursor-pointer text-sm ${
                    paymentMode === opt.id
                      ? "border-orange-600 bg-orange-50/50 font-semibold text-slate-900"
                      : "border-slate-200 text-slate-700"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMode"
                    checked={paymentMode === opt.id}
                    onChange={() => setPaymentMode(opt.id)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="text-base font-bold text-slate-900">Order Summary ({items.length} SKUs)</h2>
              <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="py-2.5 flex justify-between gap-2 text-xs">
                    <div>
                      <div className="font-semibold text-slate-900">{product.name}</div>
                      <div className="text-slate-500">Qty: {quantity} &bull; {product.sku}</div>
                    </div>
                    <div className="font-bold text-slate-900 shrink-0">
                      {formatINR(product.price * quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-3 space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>GST (18%)</span>
                  <span>{formatINR(gst)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-900 pt-1">
                  <span>Payable Total</span>
                  <span>{formatINR(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={items.length === 0}
                className="w-full rounded-lg bg-orange-600 px-4 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
              >
                Place Commercial Order
              </button>

              <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>GST Tax Invoice &amp; Insured Freight Included</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

