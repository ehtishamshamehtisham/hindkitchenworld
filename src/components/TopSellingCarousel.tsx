"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductItem } from "@/data/catalog";

function getPerPage(width: number): number {
  if (width >= 1024) return 4;
  if (width >= 768) return 3;
  return 2;
}

export function TopSellingCarousel({ products }: { products: ProductItem[] }) {
  const [perPage, setPerPage] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const sync = () => {
      const nextPerPage = getPerPage(window.innerWidth);
      setPerPage(nextPerPage);
      setStartIndex((prev) => Math.min(prev, Math.max(0, products.length - nextPerPage)));
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [products.length]);

  const maxStart = Math.max(0, products.length - perPage);

  const handlePrev = () => {
    setStartIndex((prev) => (prev <= 0 ? maxStart : Math.max(0, prev - perPage)));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev >= maxStart ? 0 : Math.min(maxStart, prev + perPage)));
  };

  const totalPages = Math.max(1, Math.ceil(products.length / perPage));
  const currentPage = Math.min(totalPages - 1, Math.round(startIndex / perPage));

  return (
    <div className="group/carousel relative">
      {/* Viewport */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${(startIndex * 100) / perPage}%)`,
          }}
        >
          {products.map((product) => {
            const thumb = product.images?.[0] ?? "";
            return (
              <div
                key={product.sku}
                className="w-1/2 flex-none px-1.5 sm:px-2 md:w-1/3 lg:w-1/4"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="group/card relative block overflow-hidden border border-slate-200 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#13233A]/40 hover:shadow-lg"
                >
                  <div className="relative aspect-[7/10] w-full overflow-hidden bg-slate-100">
                    <img
                      src={thumb}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.04]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1829]/90 via-[#0D1829]/45 to-transparent px-3 pb-3.5 pt-14">
                      <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#F59E0B]">
                        {product.categoryName}
                      </span>
                      <h3 className="mt-1 line-clamp-2 text-xs font-extrabold leading-snug text-white sm:text-sm">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Left Arrow (shown on hover on desktop, always tappable on mobile) */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous top selling products"
        className="absolute left-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#13233A] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#13233A] hover:text-white md:left-2 md:h-11 md:w-11 md:opacity-0 md:group-hover/carousel:opacity-100"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {/* Right Arrow (shown on hover on desktop, always tappable on mobile) */}
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next top selling products"
        className="absolute right-1 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#13233A] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[#13233A] hover:text-white md:right-2 md:h-11 md:w-11 md:opacity-0 md:group-hover/carousel:opacity-100"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Subtle Page Dots */}
      <div className="mt-5 flex items-center justify-center gap-1.5">
        {Array.from({ length: totalPages }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to page ${idx + 1}`}
            onClick={() => setStartIndex(Math.min(maxStart, idx * perPage))}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentPage ? "w-6 bg-[#13233A]" : "w-1.5 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
