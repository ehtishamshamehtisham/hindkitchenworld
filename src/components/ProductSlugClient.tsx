"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ProductItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function ProductSlugClient({
  slug,
  initialProduct,
}: {
  slug: string;
  initialProduct: ProductItem | null;
}) {
  const { allProducts } = useStore();
  const product = allProducts.find((p) => p.slug === slug) || initialProduct || null;

  if (!product) {
    return (
      <div className="bg-white">
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-[#13233A]">Product Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">
            This equipment SKU could not be found in the catalog or local admin inventory.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-lg bg-[#13233A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
            >
              Browse Shop
            </Link>
            <Link
              href="/admin/products"
              className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#13233A] hover:border-[#13233A]"
            >
              Admin Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const related = allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-white">
      <div className="w-full px-4 py-5 sm:px-8 sm:py-8 lg:px-12 xl:px-14 space-y-6 sm:space-y-8">
        <nav className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-slate-500">
          <Link href="/home" className="hover:text-[#13233A]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href="/shop" className="hover:text-[#13233A]">
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <Link href={`/categories/${product.categorySlug}`} className="hover:text-[#13233A]">
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="font-semibold text-[#13233A]">{product.sku}</span>
        </nav>

        <ProductDetailClient product={product} />

        {related.length > 0 && (
          <section className="border-t border-slate-200 pt-8 sm:pt-10">
            <div className="mb-5 sm:mb-6 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Related {product.categoryName}
              </h2>
              <Link
                href={`/categories/${product.categorySlug}`}
                className="text-xs font-semibold text-orange-700 hover:underline"
              >
                View Category &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

