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
    <div className="bg-[#FAF9F6] text-[#171717]">
      <PageHeader
        title="Equipment Wishlist"
        description="Your shortlisted machinery and stainless steel equipment for comparison or bulk quotation."
        crumbs={[{ label: "Wishlist" }]}
        action={
          <Link
            href="/request-a-quote"
            className="inline-flex h-[42px] items-center justify-center rounded-[2px] bg-[#003522] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#002618]"
          >
            Quote Saved Items
          </Link>
        }
      />

      <div className="mx-auto w-full max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {saved.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2px] border border-[#D2D0C9] bg-white p-12 text-center">
            <Heart className="mx-auto h-10 w-10 text-[#806A45] mb-3" />
            <h2
              className="text-[22px] font-semibold text-[#171717]"
              style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
            >
              Your wishlist is empty
            </h2>
            <p className="mt-1.5 text-sm text-[#626262]">Save SKUs while browsing to compare specs later.</p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-[44px] items-center justify-center rounded-[2px] bg-[#003522] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#002618]"
            >
              Explore Equipment
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

