import Link from "next/link";
import { Search, ChevronRight, ChevronDown } from "lucide-react";
import { api } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import type { Category, ProductListItem } from "@/types";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams?: { category?: string; search?: string };
}) {
  let products: ProductListItem[] = [];
  let categories: Category[] = [];
  let error = "";
  const selectedCategoryId = searchParams?.category ? Number(searchParams.category) : undefined;
  const searchString = searchParams?.search;

  try {
    [products, categories] = await Promise.all([
      api.getProducts(Number.isNaN(selectedCategoryId) ? undefined : selectedCategoryId, false, searchString),
      api.getCategories(),
    ]);
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load products";
    console.error("Failed to load products page products:", err);
  }

  return (
    <div className="py-10 pb-20">
      <div className="text-sm text-muted mb-8 tracking-wide2 uppercase flex gap-2 items-center">
        <Link href="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={14} />
        <span className="text-ink font-medium">Products</span>
      </div>

      <h1 className="font-display text-4xl mb-10">PRODUCTS</h1>

      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-10">
        {/* Left Sidebar (Filters) */}
        <aside className="hidden md:block">
          <form action="/products" className="flex items-center gap-2 mb-6 border border-line p-2">
            <Search size={16} className="text-muted" />
            <input name="search" type="text" defaultValue={searchParams?.search || ""} placeholder="Search" className="bg-transparent text-sm w-full focus:outline-none" />
            {searchParams?.category && <input type="hidden" name="category" value={searchParams.category} />}
            <button type="submit" className="hidden">Search</button>
          </form>

          <h2 className="font-bold text-sm mb-4">Filters</h2>
          <div className="space-y-4">
            {['Size', 'Availability', 'Category', 'Colors', 'Price Range', 'Collections', 'Tags', 'Ratings'].map((filter) => (
              <div key={filter} className="border-b border-line pb-4">
                <button className="flex items-center justify-between w-full text-sm font-medium hover:text-muted transition-colors">
                  {filter}
                  <ChevronDown size={16} className="text-muted" />
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="w-full">
          {error ? (
            <div>
              <p className="text-sm text-red-700 mb-2">Failed to load products.</p>
              <p className="text-xs text-muted break-all">{error}</p>
            </div>
          ) : products.length === 0 ? (
            <p className="text-sm text-muted">No products available yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
