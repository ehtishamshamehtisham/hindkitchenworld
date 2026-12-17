"use client";

import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

const PAGE_SIZE = 10;

export default function ProductsPage() {
  const { allProducts } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPower, setSelectedPower] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const syncFromUrl = () => {
      const p = Number(new URLSearchParams(window.location.search).get("page") || "1");
      setPage(Number.isFinite(p) && p >= 1 ? p : 1);
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    const url = new URL(window.location.href);
    if (nextPage <= 1) {
      url.searchParams.delete("page");
    } else {
      url.searchParams.set("page", String(nextPage));
    }
    window.history.pushState({}, "", url.toString());
  };

  const filtered = useMemo(() => {
    let list = [...allProducts];
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.categorySlug === selectedCategory);
    }
    if (selectedPower !== "all") {
      list = list.filter((p) => p.powerType === selectedPower);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }
    if (sortBy === "name-asc") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "featured") {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [allProducts, selectedCategory, selectedPower, inStockOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="bg-[#FAF9F6] text-[#171717]">
      <PageHeader
        title="All Commercial Kitchen Products"
        description="Complete SKU directory engineered for hotels, bakeries, QSR kitchens, and industrial catering."
        crumbs={[{ label: "Products" }]}
      />

      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10 space-y-6">
        {/* Filter Bar */}
        <div className="flex flex-col gap-3 rounded-[2px] border border-[#D2D0C9] bg-white p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-4">
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
            <span className="col-span-2 sm:col-span-1 inline-flex w-fit items-center gap-1.5 bg-[#003522] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white rounded-[2px]">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>FILTERS:</span>
            </span>

            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                goToPage(1);
              }}
              aria-label="Filter by category"
              className="col-span-2 sm:col-span-1 h-[38px] w-full sm:w-auto rounded-[2px] border border-[#D2D0C9] bg-white px-3 text-xs font-medium text-[#171717] focus:border-[#003522] focus:outline-none"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={selectedPower}
              onChange={(e) => {
                setSelectedPower(e.target.value);
                setPage(1);
              }}
              aria-label="Filter by power type"
              className="h-[36px] rounded-[2px] border border-[#D2D0C9] bg-white px-3 text-xs font-medium text-[#171717] focus:border-[#003522] focus:outline-none"
            >
              <option value="all">All Power Types</option>
              <option value="Gas">Gas</option>
              <option value="Electric">Electric</option>
              <option value="Diesel / Gas">Diesel / Gas</option>
              <option value="Non-Electric">Non-Electric</option>
            </select>

            <label className="inline-flex h-[36px] cursor-pointer items-center gap-2 rounded-[2px] border border-[#D2D0C9] bg-white px-3 text-xs font-medium text-[#171717]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => {
                  setInStockOnly(e.target.checked);
                  setPage(1);
                }}
                className="accent-[#003522]"
              />
              <span>In-Stock Only</span>
            </label>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 border-t border-[#ECEAE4] pt-2.5 sm:border-t-0 sm:pt-0">
            <span className="text-xs text-[#626262]">
              Showing {filtered.length} SKUs
            </span>
            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                goToPage(1);
              }}
              aria-label="Sort products"
              className="h-[36px] rounded-[2px] border border-[#D2D0C9] bg-white px-3 text-xs font-medium text-[#171717] focus:border-[#003522] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Sort: A to Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-6">
          {paginated.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Pagination (1-10, 11-20, ...) */}
        {totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => {
                goToPage(Math.max(1, currentPage - 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="h-[38px] rounded-[2px] border border-[#D2D0C9] bg-white px-3.5 text-xs font-semibold text-[#171717] hover:border-[#003522] disabled:opacity-40"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
              <button
                key={pNum}
                type="button"
                onClick={() => {
                  goToPage(pNum);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={`h-[38px] min-w-[38px] rounded-[2px] border px-2.5 text-xs font-semibold transition-colors ${pNum === currentPage
                    ? "border-[#003522] bg-[#003522] text-white"
                    : "border-[#D2D0C9] bg-white text-[#171717] hover:border-[#003522]"
                  }`}
              >
                {pNum}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => {
                goToPage(Math.min(totalPages, currentPage + 1));
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="h-[38px] rounded-[2px] border border-[#D2D0C9] bg-white px-3.5 text-xs font-semibold text-[#171717] hover:border-[#003522] disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
