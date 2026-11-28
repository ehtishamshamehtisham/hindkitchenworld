import Link from "next/link";
import { AccountShell } from "@/components/AccountShell";
import { formatINR } from "@/data/catalog";
import { MOCK_ORDERS } from "@/data/mockDb";

export default function AccountOrdersPage() {
  return (
    <AccountShell
      title="Orders & Invoices"
      subtitle="Track freight status, fabrication milestones, and download order summaries."
    >
      <div className="space-y-4">
        {MOCK_ORDERS.map((order) => (
          <div
            key={order.id}
            className="rounded-xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-slate-900">{order.id}</span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                  {order.status}
                </span>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  {order.paymentStatus}
                </span>
              </div>
              <div className="text-xs text-slate-500">
                Placed on {order.date} &bull; Freight ID: {order.trackingNumber}
              </div>
              <div className="text-xs text-slate-600">
                {order.items.map((i) => `${i.qty}× ${i.name}`).join(" • ")}
              </div>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <div className="text-xs text-slate-500">Order Total</div>
                <div className="text-base font-bold text-slate-900">{formatINR(order.total)}</div>
              </div>
              <Link
                href={`/account/orders/${order.id}`}
                className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                View Order
              </Link>
            </div>
          </div>
        ))}
      </div>
    </AccountShell>
  );
}

