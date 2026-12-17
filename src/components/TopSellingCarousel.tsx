"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import type { ProductItem } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

function getPerPage(width: number): number {
  if (width >= 1024) return 4;
  return 2;
}

function getSpecSummary(product: ProductItem): string {
  const specEntries = Object.values(product.specs || {}).filter(Boolean);
  if (specEntries.length >= 2) {
    return `${specEntries[0]} · ${specEntries[1]}`;
  }
  if (specEntries.length === 1) {
    return `${product.powerType} · ${specEntries[0]}`;
  }
  return `${product.powerType} · ${product.dimensions}`;
}

export function TopSellingCarousel({ products }: { products: ProductItem[] }) {
  const { cart, addToCart } = useStore();
  const [perPage, setPerPage] = useState(4);
  const [pageIndex, setPageIndex] = useState(0);

  const totalPages = Math.max(1, Math.ceil(products.length / perPage));

  useEffect(() => {
    const sync = () => {
      const nextPerPage = getPerPage(window.innerWidth);
      setPerPage(nextPerPage);
      const nextTotalPages = Math.max(1, Math.ceil(products.length / nextPerPage));
      setPageIndex((prev) => Math.min(prev, nextTotalPages - 1));
    };
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [products.length]);

  const handlePrev = () => {
    setPageIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setPageIndex((prev) => Math.min(totalPages - 1, prev + 1));
  };

  const visibleProducts = products.slice(pageIndex * perPage, pageIndex * perPage + perPage);
  const formattedPage = String(pageIndex + 1).padStart(2, "0");
  const formattedTotal = String(totalPages).padStart(2, "0");

  const renderCard = (product: ProductItem) => {
    const thumb = product.images?.[0] || product.thumbnail || "";
    const inCart = cart.some((line) => line.productId === product.id);
    const specText = getSpecSummary(product);

    return (
      <article
        key={product.id}
        className="flex h-full flex-col overflow-hidden rounded-[2px] border border-[#D2D0C9] bg-white"
      >
        {/* Mobile Horizontal Card (< 768px) */}
        <div className="flex min-h-[140px] w-full items-start gap-[12px] p-[12px] md:hidden">
          <Link
            href={`/products/${product.slug}`}
            className="flex h-[90px] w-[76px] shrink-0 items-center justify-center overflow-hidden bg-[#FAF9F6]"
          >
            <img
              src={thumb}
              alt={product.name}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          </Link>

          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <div
                className="text-[9px] font-normal uppercase text-[#806A45]"
                style={{
                  fontFamily: "var(--font-mono), monospace",
                  letterSpacing: "0.4px",
                }}
              >
                {product.sku} &middot; {product.categoryName}
              </div>

              <Link href={`/products/${product.slug}`} className="mt-1 block">
                <h3
                  className="text-[15px] font-semibold leading-[1.3] text-[#171717]"
                  style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
                >
                  {product.name}
                </h3>
              </Link>

              <div
                className="mt-1.5 text-[10px] leading-snug text-[#252525]"
                style={{ fontFamily: "var(--font-mono), monospace" }}
              >
                {specText}
              </div>
            </div>

            <div className="mt-3 border-t border-[#D8D6D0] pt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() => addToCart(product.id, 1)}
                suppressHydrationWarning
                className={`inline-flex h-[34px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] px-3.5 text-[11px] font-medium transition-colors duration-200 ${
                  inCart
                    ? "border border-[#87958C] bg-[#F5F4F0] text-[#173C2D]"
                    : "bg-[#003522] text-white hover:bg-[#002618]"
                }`}
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {inCart && <Check className="h-3 w-3 shrink-0" />}
                <span>{inCart ? "In Quote" : "+ Add to Quote"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tablet & Desktop Vertical Card (>= 768px) */}
        <Link
          href={`/products/${product.slug}`}
          className="hidden md:block aspect-[13/10] w-full overflow-hidden bg-[#F5F4F0]"
        >
          <img
            src={thumb}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </Link>

        <div className="hidden md:flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div
              className="text-[12px] font-normal uppercase text-[#806A45]"
              style={{
                fontFamily: "var(--font-mono), monospace",
                letterSpacing: "0.5px",
              }}
            >
              {product.sku} &middot; {product.categoryName}
            </div>

            <Link href={`/products/${product.slug}`} className="mt-2 block">
              <h3
                className="min-h-[3.5rem] text-[19px] sm:text-[20px] font-semibold leading-[1.4] text-[#171717] hover:text-[#00452F] transition-colors"
                style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
              >
                {product.name}
              </h3>
            </Link>
          </div>

          <div>
            <div className="my-6 h-px w-full bg-[#D8D6D0]" />

            <div className="flex items-center justify-between gap-3">
              <span
                className="min-w-0 text-[12px] sm:text-[13px] leading-snug text-[#252525] line-clamp-2"
                style={{ fontFamily: "var(--font-mono), var(--font-inter), monospace" }}
              >
                {specText}
              </span>

              <button
                type="button"
                onClick={() => addToCart(product.id, 1)}
                suppressHydrationWarning
                className={`inline-flex h-[40px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[2px] px-4 text-[13px] font-medium transition-colors duration-200 ${
                  inCart
                    ? "border border-[#87958C] bg-[#F5F4F0] text-[#173C2D]"
                    : "bg-[#00452F] text-white hover:bg-[#003423]"
                }`}
                style={{ fontFamily: "var(--font-inter), sans-serif" }}
              >
                {inCart && <Check className="h-3.5 w-3.5 shrink-0" />}
                <span>{inCart ? "In Quote" : "+ Add"}</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-8">
      {/* Carousel Navigation (Below description, above product cards) */}
      <div className="flex items-center justify-center gap-3 md:gap-[18px]">
        <button
          type="button"
          onClick={handlePrev}
          disabled={pageIndex === 0}
          aria-label="Previous top selling products"
          className="inline-flex h-[32px] w-[32px] md:h-[50px] md:w-[50px] items-center justify-center rounded-[2px] border border-[#D8D6D0] bg-white text-[#171717] transition-colors hover:border-[#00452F] hover:text-[#00452F] disabled:opacity-40 disabled:pointer-events-none"
        >
          <ArrowLeft className="h-3.5 w-3.5 md:h-4 md:w-4" />
        </button>

        <span
          className="min-w-[52px] md:min-w-[64px] text-center text-[10px] md:text-[14px] text-[#292929]"
          style={{ fontFamily: "var(--font-mono), monospace" }}
        >
          {formattedPage} / {formattedTotal}
        </span>

        <button
          type="button"
          onClick={handleNext}
          disabled={pageIndex >= totalPages - 1}
          aria-label="Next top selling products"
          className="inline-flex h-[32px] w-[32px] md:h-[50px] md:w-[50px] items-center justify-center rounded-[2px] border border-[#D8D6D0] bg-white text-[#171717] transition-colors hover:border-[#00452F] hover:text-[#00452F] disabled:opacity-40 disabled:pointer-events-none"
        >
          <ArrowRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
        </button>
      </div>

      {/* Product Cards Grid: 1 col (2 stacked) mobile, 2 cols tablet, 4 cols desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-[30px]">
        {visibleProducts.map((product) => renderCard(product))}
      </div>
    </div>
  );
}
