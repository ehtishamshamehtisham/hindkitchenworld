"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { searchProducts } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

function SearchContent() {
  const { allProducts } = useStore();
  const params = useSearchParams();
  const urlQuery = params.get("q") || "";
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const results = useMemo(() => searchProducts(query, allProducts), [query, allProducts]);

  return (
    <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14 space-y-8">
      <div className="relative max-w-xl">
        <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by product name, SKU (e.g., HKW-BK-001), description, or material..."
          suppressHydrationWarning
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-sm shadow-sm focus:border-[#13233A] focus:outline-none"
        />
      </div>

      <div className="text-sm text-slate-600">
        {query.trim()
          ? `Found ${results.length} matching SKU(s) for "${query}"`
          : `Showing all ${results.length} catalog items`}
      </div>

      {results.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          No equipment matched &ldquo;{query}&rdquo;. Try searching by oven, mixer, range, sink, or SKU.
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <div className="bg-white">
      <PageHeader
        title="Search Equipment Catalog"
        description="Find commercial kitchen machinery by product title, description, SKU code, or category."
        crumbs={[{ label: "Search" }]}
      />
      <Suspense fallback={<div className="p-10 text-center text-sm text-slate-500">Loading search...</div>}>
        <SearchContent />
      </Suspense>
    </div>
  );
}
