import Link from "next/link";
import { ArrowLeft, Truck } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";
import { formatINR } from "@/data/catalog";
import { MOCK_ORDERS } from "@/data/mockDb";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = MOCK_ORDERS.find((o) => o.id.toLowerCase() === orderId.toLowerCase()) || MOCK_ORDERS[0];

  return (
    <AccountShell
      title={`Order ${order.id}`}
      subtitle={`Placed on ${order.date} • Current Status: ${order.status}`}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/account/orders"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Orders</span>
          </Link>
          <Link
            href="/track-order"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Truck className="h-3.5 w-3.5 text-orange-600" />
            <span>Live Freight Tracker ({order.trackingNumber})</span>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-4 text-sm space-y-1">
            <div className="text-xs font-semibold uppercase text-slate-500">Delivery Site</div>
            <div className="font-bold text-slate-900">{order.companyName}</div>
            <div className="text-slate-600">{order.customerName}</div>
            <div className="text-slate-600">{order.shippingAddress}</div>
          </div>
          <div className="rounded-xl border border-slate-200 p-4 text-sm space-y-1">
            <div className="text-xs font-semibold uppercase text-slate-500">Dispatch &amp; Billing</div>
            <div>
              Payment: <span className="font-semibold text-emerald-700">{order.paymentStatus}</span>
            </div>
            <div>
              Estimated Delivery: <span className="font-semibold text-slate-900">{order.estimatedDelivery}</span>
            </div>
            <div>
              Contact: <span className="text-slate-600">{order.email}</span>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Equipment</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3 text-right">Line Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {order.items.map((item) => (
                <tr key={item.sku}>
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{item.sku}</td>
                  <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
                  <td className="px-4 py-3">{item.qty}</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {formatINR(item.unitPrice * item.qty)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 font-bold text-slate-900">
              <tr>
                <td colSpan={3} className="px-4 py-3 text-right">
                  Total (Excl. GST)
                </td>
                <td className="px-4 py-3 text-right">{formatINR(order.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </AccountShell>
  );
}

