import Link from "next/link";
import { Boxes, FileSpreadsheet, Package, ShoppingBag, Users } from "lucide-react";
import { AdminShell } from "@/components/AdminShell";
import { CATEGORIES, PRODUCTS, formatINR } from "@/data/catalog";
import { MOCK_CUSTOMERS, MOCK_INQUIRIES, MOCK_ORDERS, MOCK_QUOTES } from "@/data/mockDb";

export default function AdminOverviewPage() {
  const totalRevenue = MOCK_ORDERS.reduce((sum, o) => sum + o.total, 0);

  return (
    <AdminShell
      title="Operations Overview"
      subtitle="Live snapshot of Hind Kitchen World catalog, orders, B2B quote pipeline, and warehouse stock."
      action={
        <Link
          href="/admin/products"
          className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
        >
          Manage Catalog
        </Link>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Active SKUs", value: PRODUCTS.length, sub: `${CATEGORIES.length} categories`, icon: Package, href: "/admin/products" },
          { label: "Recent Orders", value: formatINR(totalRevenue), sub: `${MOCK_ORDERS.length} active orders`, icon: ShoppingBag, href: "/admin/orders" },
          { label: "Open Quotes", value: MOCK_QUOTES.length, sub: "B2B project BOQs", icon: FileSpreadsheet, href: "/admin/quotes" },
          { label: "B2B Accounts", value: MOCK_CUSTOMERS.length, sub: `${MOCK_INQUIRIES.length} inquiries`, icon: Users, href: "/admin/customers" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              href={kpi.href}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:border-orange-500 transition-colors"
            >
              <Icon className="h-5 w-5 text-orange-600 mb-2" />
              <div className="text-xl font-bold text-slate-900">{kpi.value}</div>
              <div className="text-xs font-semibold text-slate-700 mt-0.5">{kpi.label}</div>
              <div className="text-[11px] text-slate-500">{kpi.sub}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Recent Commercial Orders</h2>
            <Link href="/admin/orders" className="text-xs font-semibold text-orange-700 hover:underline">
              View All
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {MOCK_ORDERS.map((o) => (
              <div key={o.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{o.id} &bull; {o.companyName}</div>
                  <div className="text-slate-500">{o.status} &bull; {o.paymentStatus}</div>
                </div>
                <div className="font-bold text-slate-900">{formatINR(o.total)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">Low Stock &amp; Made-to-Order SKUs</h2>
            <Link href="/admin/inventory" className="text-xs font-semibold text-orange-700 hover:underline">
              Inventory
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {PRODUCTS.filter((p) => p.stockCount < 10).map((p) => (
              <div key={p.id} className="py-2.5 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{p.name}</div>
                  <div className="font-mono text-slate-500">{p.sku}</div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-semibold text-amber-800">
                  <Boxes className="h-3 w-3" />
                  {p.stockCount} units
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}

