"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { FilterDropdown } from "@/components/FilterDropdown";

const CATEGORY_OPTIONS = [
  { value: "all", label: "All Categories" },
  ...CATEGORIES.map((c) => ({ value: c.slug, label: c.name })),
];

const POWER_OPTIONS = [
  { value: "all", label: "All Power Types" },
  { value: "Electric", label: "Electric" },
  { value: "Gas", label: "Gas" },
  { value: "Manual / SS304", label: "Manual / SS304" },
];

const SORT_OPTIONS = [
  { value: "featured", label: "Sort: Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function ShopPage() {
  const { allProducts } = useStore();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPower, setSelectedPower] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    const base = allProducts.filter((p) => {
      if (selectedCategory !== "all" && p.categorySlug !== selectedCategory) return false;
      if (selectedPower !== "all" && p.powerType !== selectedPower) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
    if (sortBy === "price-asc") return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [allProducts, selectedCategory, selectedPower, inStockOnly, sortBy]);

  const activeFilterCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedPower !== "all" ? 1 : 0) +
    (inStockOnly ? 1 : 0);
  const hasActiveFilters = activeFilterCount > 0;

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedPower("all");
    setInStockOnly(false);
    setSortBy("featured");
  };

  return (
    <div className="bg-white">
      <div
        style={{ top: "var(--navbar-height, 58px)" }}
        className="sticky z-30 border-b border-slate-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90"
      >
        <div className="w-full px-4 py-2.5 sm:px-8 sm:py-3 lg:px-12 xl:px-14">
          <div className="rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3 lg:px-4 shadow-xs">
            {/* Mobile Compact Filter Trigger Row (< 640px) */}
            <div className="flex items-center justify-between gap-2 sm:hidden">
              <button
                type="button"
                aria-expanded={mobileFiltersOpen}
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${mobileFiltersOpen || hasActiveFilters
                    ? "border-[#13233A] bg-[#13233A] text-white"
                    : "border-slate-200 bg-white text-[#13233A] hover:border-slate-400"
                  }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8F471F] px-1 text-[10px] font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${mobileFiltersOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              <div className="flex items-center gap-2 min-w-0">
                <span className="hidden min-[360px]:inline whitespace-nowrap text-[11px] font-medium text-slate-500">
                  {filtered.length} SKUs
                </span>
                <FilterDropdown
                  label="Sort products"
                  value={sortBy}
                  onChange={(val) => setSortBy(val as typeof sortBy)}
                  align="right"
                  className="w-[138px] min-[400px]:w-[155px]"
                  options={SORT_OPTIONS}
                />
              </div>
            </div>

            {/* Filter Controls: Toggled on Mobile, Compact Single-Row on iPad & Desktop */}
            <div
              className={`${mobileFiltersOpen ? "mt-3 flex border-t border-slate-100 pt-3" : "hidden"
                } flex-col gap-3 sm:mt-0 sm:flex sm:border-t-0 sm:pt-0 md:flex-row md:items-center md:justify-between md:gap-2.5`}
            >
              <div className="grid grid-cols-1 min-[440px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2 sm:gap-2.5">
                <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-bold uppercase text-slate-600 shrink-0">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters:
                </span>

                <FilterDropdown
                  label="Filter by category"
                  value={selectedCategory}
                  onChange={setSelectedCategory}
                  className="w-full sm:w-auto sm:min-w-[150px] lg:min-w-[180px]"
                  options={CATEGORY_OPTIONS}
                />

                <FilterDropdown
                  label="Filter by power type"
                  value={selectedPower}
                  onChange={setSelectedPower}
                  className="w-full sm:w-auto sm:min-w-[135px] lg:min-w-[155px]"
                  options={POWER_OPTIONS}
                />

                <button
                  type="button"
                  role="checkbox"
                  aria-checked={inStockOnly}
                  onClick={() => setInStockOnly((prev) => !prev)}
                  className={`min-[440px]:col-span-2 sm:col-span-1 inline-flex items-center justify-center sm:justify-start gap-2 rounded-lg border px-2.5 lg:px-3 py-2 sm:py-1.5 text-xs font-semibold transition-colors cursor-pointer select-none whitespace-nowrap ${inStockOnly
                      ? "border-[#13233A] bg-[#13233A] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                >
                  <span
                    className={`flex h-3.5 w-3.5 items-center justify-center rounded border transition-colors ${inStockOnly
                        ? "border-orange-300 bg-[#8F471F] text-white"
                        : "border-slate-300 bg-white"
                      }`}
                  >
                    {inStockOnly && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                  </span>
                  <span>In-Stock Only</span>
                </button>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="min-[440px]:col-span-2 sm:hidden text-center text-xs font-semibold text-[#8F471F] py-1 hover:underline"
                  >
                    Reset Filters ({filtered.length} SKUs)
                  </button>
                )}
              </div>

              <div className="hidden sm:flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-100 pt-2.5 md:border-t-0 md:pt-0 shrink-0">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap text-xs text-slate-500">
                    <span className="hidden lg:inline">Showing </span>
                    {filtered.length} SKUs
                  </span>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-xs font-semibold text-[#8F471F] hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <FilterDropdown
                  label="Sort products"
                  value={sortBy}
                  onChange={(val) => setSortBy(val as typeof sortBy)}
                  align="right"
                  className="w-auto min-w-[145px] lg:min-w-[165px]"
                  options={SORT_OPTIONS}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full px-4 py-5 sm:px-8 sm:py-6 lg:px-12 xl:px-14">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
            <p className="text-sm font-bold text-[#13233A]">
              No equipment matches these filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-3 inline-flex items-center rounded-md bg-[#13233A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

