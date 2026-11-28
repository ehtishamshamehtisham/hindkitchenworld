"use client";

import Link from "next/link";
import { CheckCircle2, FileText } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

export function CategoryDetailView({ slug }: { slug: string }) {
  const { allProducts } = useStore();
  const category = getCategoryBySlug(slug);

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Category Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">Explore our commercial equipment categories below.</p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Browse Shop
        </Link>
      </div>
    );
  }

  const products = allProducts.filter((p) => p.categorySlug === slug);

  return (
    <div>
      <PageHeader
        title={category.name}
        description={category.description}
        badge={category.badge}
        crumbs={[
          { label: "Shop", href: "/shop" },
          { label: category.name },
        ]}
        action={
          <Link
            href="/request-a-quote"
            className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <FileText className="h-4 w-4" />
            <span>Request Category Quote</span>
          </Link>
        }
      />

      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14 space-y-10">
        {/* Category Highlights */}
        <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
          {category.highlights.map((h) => (
            <div key={h} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>

        {/* Products */}
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Equipment in {category.name} ({products.length})
            </h2>
            <Link href="/shop" className="text-xs font-semibold text-orange-700 hover:underline">
              View full catalog &rarr;
            </Link>
          </div>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4 xl:gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm text-slate-600">
                Custom fabricated SKUs available on request for {category.name}.
              </p>
              <Link
                href="/custom-kitchen-solutions"
                className="mt-4 inline-block rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
              >
                Explore Custom Fabrication
              </Link>
            </div>
          )}
        </div>

        {/* Cross-Navigation */}
        <div className="rounded-xl border border-slate-200 bg-slate-100 p-6">
          <h3 className="text-sm font-bold text-slate-900 mb-3">Other Equipment Categories</h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.filter((c) => c.slug !== slug).map((c) => (
              <Link
                key={c.slug}
                href={`/categories/${c.slug}`}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-orange-600 hover:text-orange-700"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

