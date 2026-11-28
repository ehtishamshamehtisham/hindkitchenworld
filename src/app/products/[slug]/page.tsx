import { getProductBySlug } from "@/data/catalog";
import { ProductSlugClient } from "@/components/ProductSlugClient";

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug) ?? null;

  return <ProductSlugClient slug={slug} initialProduct={product} />;
}

