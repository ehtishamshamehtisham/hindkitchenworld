"use client";

import { useState } from "react";
import { CheckCircle2, PackageCheck, Search, Truck } from "lucide-react";
import { MOCK_ORDERS } from "@/data/mockDb";
import { PageHeader } from "@/components/PageHeader";

export default function TrackOrderPage() {
  const [orderInput, setOrderInput] = useState("HKW-2026-1048");
  const [lookupId, setLookupId] = useState("HKW-2026-1048");

  const order =
    MOCK_ORDERS.find(
      (o) =>
        o.id.toLowerCase() === lookupId.trim().toLowerCase() ||
        o.trackingNumber.toLowerCase() === lookupId.trim().toLowerCase()
    ) || MOCK_ORDERS[0];

  const steps = ["Confirmed", "Fabrication", "In Transit", "Delivered"] as const;
  const activeIdx = steps.indexOf(order.status);

  return (
    <div>
      <PageHeader
        title="Track Your Equipment Order"
        description="Enter your Order ID (e.g., HKW-2026-1048) or Freight Docket Number to view real-time fabrication and transit milestones."
        crumbs={[{ label: "Track Order" }]}
      />

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 space-y-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setLookupId(orderInput);
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={orderInput}
              onChange={(e) => setOrderInput(e.target.value)}
              placeholder="Order ID (HKW-2026-1048) or Freight ID"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Track Shipment
          </button>
        </form>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs font-semibold uppercase text-slate-500">Order &amp; Docket</div>
              <div className="text-xl font-bold text-slate-900">
                {order.id} &bull; <span className="text-orange-700">{order.trackingNumber}</span>
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Destination: {order.shippingAddress}</div>
            </div>
            <div className="rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-800">
              ETA: {order.estimatedDelivery}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            {steps.map((step, idx) => {
              const reached = idx <= activeIdx;
              return (
                <div
                  key={step}
                  className={`rounded-xl border p-4 ${
                    reached ? "border-emerald-300 bg-emerald-50/70" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    {idx === 3 ? (
                      <PackageCheck className={`h-4 w-4 ${reached ? "text-emerald-600" : "text-slate-400"}`} />
                    ) : idx === 2 ? (
                      <Truck className={`h-4 w-4 ${reached ? "text-emerald-600" : "text-slate-400"}`} />
                    ) : (
                      <CheckCircle2 className={`h-4 w-4 ${reached ? "text-emerald-600" : "text-slate-400"}`} />
                    )}
                    <span>{step}</span>
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    {reached ? "Completed / Active" : "Scheduled"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

