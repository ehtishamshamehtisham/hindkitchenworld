import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { CATEGORIES, getProductsByCategory } from "@/data/catalog";

export default function AdminCategoriesPage() {
  return (
    <AdminShell
      title="Category Management"
      subtitle="All 8 commercial equipment divisions mapped to storefront category routes."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {CATEGORIES.map((cat) => {
          const count = getProductsByCategory(cat.slug).length;
          return (
            <div key={cat.slug} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  /{cat.slug}
                </span>
                <span className="text-xs font-bold text-orange-700">{count} SKUs</span>
              </div>
              <h2 className="text-base font-bold text-slate-900">{cat.name}</h2>
              <p className="text-xs text-slate-600">{cat.tagline}</p>
              <div className="pt-2">
                <Link
                  href={`/categories/${cat.slug}`}
                  className="text-xs font-semibold text-slate-900 hover:text-orange-700"
                >
                  Open Live Category Page &rarr;
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </AdminShell>
  );
}

