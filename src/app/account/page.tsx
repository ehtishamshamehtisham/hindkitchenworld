"use client";

import Link from "next/link";
import { ArrowRight, Heart, MapPin, Package, ShoppingCart } from "lucide-react";
import { AccountShell } from "@/components/AccountShell";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/data/catalog";
import { MOCK_ORDERS } from "@/data/mockDb";

export default function AccountDashboardPage() {
  const { user, cartCount, wishlist, addresses } = useStore();

  return (
    <AccountShell
      title={`Welcome back${user ? `, ${user.name}` : ""}`}
      subtitle="Overview of your commercial orders, saved addresses, and active equipment shortlist."
    >
      {!user && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <span>You are viewing as a guest. Sign in to sync GST details and order history.</span>
          <Link
            href="/account/login"
            className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white"
          >
            Sign In
          </Link>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        {[
          { label: "Total Orders", value: MOCK_ORDERS.length, icon: Package, href: "/account/orders" },
          { label: "Wishlist SKUs", value: wishlist.length, icon: Heart, href: "/account/wishlist" },
          { label: "Saved Sites", value: addresses.length, icon: MapPin, href: "/account/addresses" },
          { label: "Items in Cart", value: cartCount, icon: ShoppingCart, href: "/cart" },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 hover:border-orange-500 transition-colors"
            >
              <Icon className="h-5 w-5 text-orange-600 mb-2" />
              <div className="text-2xl font-bold text-slate-900">{card.value}</div>
              <div className="text-xs text-slate-600">{card.label}</div>
            </Link>
          );
        })}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">Recent Equipment Orders</h2>
          <Link href="/account/orders" className="text-xs font-semibold text-orange-700 hover:underline">
            View all orders &rarr;
          </Link>
        </div>
        <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
          {MOCK_ORDERS.map((order) => (
            <div key={order.id} className="flex flex-wrap items-center justify-between gap-4 p-4">
              <div>
                <div className="font-semibold text-sm text-slate-900">{order.id}</div>
                <div className="text-xs text-slate-500">
                  {order.date} &bull; {order.items.length} item(s) &bull; {order.status}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-bold text-sm text-slate-900">{formatINR(order.total)}</span>
                <Link
                  href={`/account/orders/${order.id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-orange-700 hover:underline"
                >
                  <span>Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AccountShell>
  );
}

