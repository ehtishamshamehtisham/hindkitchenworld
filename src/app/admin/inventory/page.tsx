"use client";

import { useState } from "react";
import { AdminShell } from "@/components/AdminShell";
import { PRODUCTS } from "@/data/catalog";

export default function AdminInventoryPage() {
  const [counts, setCounts] = useState<Record<string, number>>(
    Object.fromEntries(PRODUCTS.map((p) => [p.id, p.stockCount]))
  );

  const adjust = (id: string, delta: number) => {
    setCounts((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] ?? 0) + delta) }));
  };

  return (
    <AdminShell
      title="Warehouse Inventory"
      subtitle="Adjust ready-to-dispatch floor stock at the New Delhi Central Warehouse."
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Equipment</th>
              <th className="px-4 py-3">Lead Time</th>
              <th className="px-4 py-3">On-Hand Qty</th>
              <th className="px-4 py-3 text-right">Quick Adjust</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {PRODUCTS.map((p) => {
              const qty = counts[p.id] ?? 0;
              return (
                <tr key={p.id}>
                  <td className="px-4 py-3 font-mono text-slate-600">{p.sku}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{p.name}</td>
                  <td className="px-4 py-3 text-slate-500">{p.leadTime}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-semibold ${
                        qty === 0
                          ? "bg-amber-100 text-amber-800"
                          : qty < 8
                          ? "bg-orange-100 text-orange-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {qty} units
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => adjust(p.id, -1)}
                      className="rounded border border-slate-300 px-2.5 py-1 font-bold hover:bg-slate-100"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => adjust(p.id, 1)}
                      className="rounded border border-slate-300 px-2.5 py-1 font-bold hover:bg-slate-100"
                    >
                      +1
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

