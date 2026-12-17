"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { formatINR, getDiscountPercent, ProductItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: ProductItem }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [added, setAdded] = useState(false);
  const wishlisted = isWishlisted(product.id);
  const thumbSrc = product.thumbnail || product.images?.[0];
  const discountPercent = getDiscountPercent(product.price, product.compareAtPrice);

  const handleAdd = () => {
    addToCart(product.id, 1);
    setAdded(true);
    const msg = `Hello Hind Kitchen World, I would like to order / get a quote for ${product.name} (SKU: ${product.sku}).`;
    window.open(`https://wa.me/919949656440?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    router.push("/cart");
  };

  return (
    <div className="card-luxury group flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#F1EFEA] bg-[#FBF9F6]">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {thumbSrc ? (
            <img
              src={thumbSrc}
              alt={product.name}
              width={600}
              height={600}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-end p-3.5">
              <div className="text-[10px] sm:text-[11px] font-mono leading-tight text-slate-400">
                {product.dimensions}
              </div>
            </div>
          )}
        </Link>

        <span className="absolute left-2.5 top-2.5 z-10 rounded-full bg-white/95 backdrop-blur-xs border border-slate-200 px-2 py-0.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#111827] shadow-xs">
          {product.powerType}
        </span>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Toggle wishlist"
          suppressHydrationWarning
          className={`absolute right-2.5 top-2.5 z-10 rounded-full border p-1.5 shadow-sm transition-colors ${
            wishlisted
              ? "border-red-200 bg-red-50 text-red-600"
              : "border-slate-200 bg-white/95 text-slate-400 hover:text-red-600"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${wishlisted ? "fill-current" : ""}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <Link
            href={`/categories/${product.categorySlug}`}
            className="block truncate text-[10px] font-bold uppercase tracking-wider text-[#012D1D] hover:underline"
          >
            {product.categoryName}
          </Link>
          <Link href={`/products/${product.slug}`} className="mt-1 block">
            <h3 className="text-sm font-bold leading-snug text-[#012D1D] group-hover:text-[#012D1D] transition-colors line-clamp-2 min-h-[2.5rem]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1.5 text-xs text-slate-600 line-clamp-2">{product.shortDescription}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-end">
            <span
              className={`whitespace-nowrap text-[10px] font-bold uppercase tracking-wider ${
                product.inStock ? "text-emerald-700" : "text-[#012D1D]"
              }`}
            >
              {product.inStock ? "In Stock" : "Made to Order"}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleAdd}
              suppressHydrationWarning
              className={`flex flex-1 min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 sm:px-3 py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-colors ${
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-[#012D1D] text-white hover:bg-[#023E29]"
              }`}
            >
              {added ? <Check className="h-3.5 w-3.5 shrink-0" /> : <ShoppingCart className="h-3.5 w-3.5 shrink-0" />}
              <span>{added ? "Added" : "Add to Cart"}</span>
            </button>
            <Link
              href={`/products/${product.slug}`}
              className="shrink-0 min-h-[40px] inline-flex items-center whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 sm:px-3 py-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#111827] hover:border-[#012D1D] hover:text-[#012D1D]"
            >
              Specs
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
