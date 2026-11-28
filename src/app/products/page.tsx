"use client";

import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

export default function ProductsPage() {
  const { allProducts } = useStore();

  return (
    <div>
      <PageHeader
        title="All Commercial Kitchen Products"
        description="Complete SKU directory engineered for hotels, bakeries, QSR kitchens, and industrial catering."
        crumbs={[{ label: "Products" }]}
      />
      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-6">
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

