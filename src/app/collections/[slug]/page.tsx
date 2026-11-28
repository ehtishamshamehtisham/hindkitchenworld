import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getCollectionBySlug, getProductsByCollection } from "@/data/catalog";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const items = getProductsByCollection(slug);

  return (
    <div>
      <PageHeader
        title={collection.name}
        description={collection.description}
        badge={collection.targetAudience}
        crumbs={[
          { label: "Collections", href: "/collections" },
          { label: collection.name },
        ]}
        action={
          <Link
            href="/request-a-quote"
            className="rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
          >
            Quote Full Bundle
          </Link>
        }
      />

      <div className="w-full px-4 py-10 sm:px-8 lg:px-12 xl:px-14 space-y-8">
        <div className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
          {collection.benefits.map((b) => (
            <div key={b} className="flex items-center gap-2 text-sm font-medium text-slate-800">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{b}</span>
            </div>
          ))}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

