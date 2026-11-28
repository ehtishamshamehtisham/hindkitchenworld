"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { allProducts, wishlist } = useStore();
  const saved = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <div>
      <PageHeader
        title="Equipment Wishlist"
        description="Your shortlisted machinery and stainless steel equipment for comparison or bulk quotation."
        crumbs={[{ label: "Wishlist" }]}
        action={
          <Link
            href="/request-a-quote"
            className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Quote Saved Items
          </Link>
        }
      />

      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14">
        {saved.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Heart className="mx-auto h-10 w-10 text-slate-300 mb-3" />
            <h2 className="text-lg font-bold text-slate-900">Your wishlist is empty</h2>
            <p className="mt-1 text-sm text-slate-600">Save SKUs while browsing to compare specs later.</p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Explore Equipment
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

