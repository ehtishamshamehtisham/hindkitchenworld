import { AdminShell } from "@/components/AdminShell";
import { formatINR } from "@/data/catalog";
import { MOCK_CUSTOMERS } from "@/data/mockDb";

export default function AdminCustomersPage() {
  return (
    <AdminShell
      title="Commercial Customers"
      subtitle="Hospitality groups, cloud kitchens, bakeries, and QSR chains registered with Hind Kitchen World."
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Company &amp; Buyer</th>
              <th className="px-4 py-3">Segment</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3 text-right">Lifetime Spend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {MOCK_CUSTOMERS.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="font-bold text-slate-900">{c.company}</div>
                  <div className="text-slate-500">
                    {c.name} &bull; {c.email}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-orange-100 px-2.5 py-0.5 font-semibold text-orange-800">
                    {c.segment}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{c.city}</td>
                <td className="px-4 py-3 font-semibold text-slate-800">{c.ordersCount}</td>
                <td className="px-4 py-3 text-right font-bold text-slate-900">{formatINR(c.totalSpent)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}

