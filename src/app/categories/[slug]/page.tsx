import { CategoryDetailView } from "@/components/CategoryDetailView";

export default async function DynamicCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategoryDetailView slug={slug} />;
}

