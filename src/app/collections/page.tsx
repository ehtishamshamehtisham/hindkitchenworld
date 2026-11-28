import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/catalog";
import { PageHeader } from "@/components/PageHeader";

export default function CollectionsPage() {
  return (
    <div>
      <PageHeader
        title="Equipment Collections"
        description="Curated equipment bundles matched for throughput, power compatibility, and kitchen footprint."
        crumbs={[{ label: "Collections" }]}
      />
      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14">
        <div className="grid gap-6 md:grid-cols-2">
          {COLLECTIONS.map((col) => (
            <div
              key={col.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-800">
                  {col.targetAudience}
                </span>
                <h2 className="mt-3 text-xl font-bold text-slate-900">{col.name}</h2>
                <p className="mt-1 text-sm font-medium text-slate-700">{col.subtitle}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{col.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {col.benefits.map((b) => (
                    <span key={b} className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <Link
                  href={`/collections/${col.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-orange-700 hover:underline"
                >
                  <span>Explore {col.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

