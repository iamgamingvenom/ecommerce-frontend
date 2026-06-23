import { notFound } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import ProductDetail from "@/components/ProductDetail";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  try {
    const product = await api.getProduct(params.slug);
    return <ProductDetail product={product} />;
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }
}
