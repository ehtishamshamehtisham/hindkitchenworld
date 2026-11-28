"use client";

import Link from "next/link";
import { AccountShell } from "@/components/AccountShell";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

export default function AccountWishlistPage() {
  const { allProducts, wishlist } = useStore();
  const savedProducts = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <AccountShell
      title="Saved Equipment Wishlist"
      subtitle="Shortlisted machinery and stainless steel SKUs for your upcoming kitchen setup."
    >
      {savedProducts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <p className="text-sm text-slate-600">No saved equipment in your wishlist yet.</p>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            Browse Catalog
          </Link>
        </div>
      )}
    </AccountShell>
  );
}

