"use client";

import Link from "next/link";
import { useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { formatINR } from "@/data/catalog";
import { MOCK_ORDERS, OrderRecord } from "@/data/mockDb";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderRecord[]>(MOCK_ORDERS);

  const cycleStatus = (id: string) => {
    const flow: OrderRecord["status"][] = ["Confirmed", "Fabrication", "In Transit", "Delivered"];
    setOrders((prev) =>
      prev.map((o) =>
        o.id === id ? { ...o, status: flow[(flow.indexOf(o.status) + 1) % flow.length] } : o
      )
    );
  };

  return (
    <AdminShell
      title="Orders & Dispatch"
      subtitle="Monitor fabrication milestones, payment status, and freight dispatch across active POs."
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer / Brand</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Total</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-bold text-slate-900">
                  <Link href={`/account/orders/${order.id}`} className="hover:text-orange-700">
                    {order.id}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <div className="font-semibold text-slate-900">{order.companyName}</div>
                  <div className="text-slate-500">{order.customerName}</div>
                </td>
                <td className="px-4 py-3 text-slate-600">{order.date}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-semibold text-emerald-800">
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-800">
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-bold text-slate-900">{formatINR(order.total)}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => cycleStatus(order.id)}
                    className="rounded-md border border-slate-300 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Advance Status
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

