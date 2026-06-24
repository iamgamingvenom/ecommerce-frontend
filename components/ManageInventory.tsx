"use client";

import { useState } from "react";
import { Trash2, Edit2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { Category, ProductListItem } from "@/types";
import EditCategoryModal from "./EditCategoryModal";
import EditProductModal from "./EditProductModal";
import InventoryAlerts from "./InventoryAlerts";

export default function ManageInventory({
  categories,
  products,
  refresh,
}: {
  categories: Category[];
  products: ProductListItem[];
  refresh: () => void;
}) {
  const [loading, setLoading] = useState<number | null>(null);
  const [error, setError] = useState("");

  // Modals state
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<ProductListItem | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  async function handleDeleteCategory(id: number) {
    if (!confirm("Are you sure you want to delete this category?")) return;
    setLoading(id);
    try {
      await api.deleteCategory(id);
      refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to delete");
    } finally {
      setLoading(null);
    }
  }

  async function handleDeleteProduct(id: number) {
    if (!confirm("Are you sure you want to delete this product?")) return;
    setLoading(id);
    try {
      await api.deleteProduct(id);
      refresh();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to delete");
    } finally {
      setLoading(null);
    }
  }

  function handleEditCategory(c: Category) {
    setSelectedCategory(c);
    setIsCategoryModalOpen(true);
  }

  function handleEditProduct(p: ProductListItem) {
    setSelectedProduct(p);
    setIsProductModalOpen(true);
  }

  return (
    <div className="space-y-12">
      {error && <p className="text-sm text-red-700 bg-red-50 p-3 rounded">{error}</p>}

      <InventoryAlerts products={products} />

      <section>
        <h2 className="font-display text-2xl mb-4">CATEGORIES</h2>
        <div className="border border-line rounded bg-paper divide-y divide-line">
          {categories.length === 0 && <p className="p-4 text-sm text-muted">No categories.</p>}
          {categories.map((c) => (
            <div key={c.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">{c.name}</p>
                <p className="text-xs text-muted">/{c.slug} &middot; {c.is_active ? "Active" : "Inactive"}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditCategory(c)}
                  disabled={loading === c.id}
                  className="p-2 text-muted hover:text-ink hover:bg-stone rounded transition-colors disabled:opacity-50"
                  title="Edit Category"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDeleteCategory(c.id)}
                  disabled={loading === c.id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                  title="Delete Category"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-2xl mb-4">PRODUCTS</h2>
        <div className="border border-line rounded bg-paper divide-y divide-line">
          {products.length === 0 && <p className="p-4 text-sm text-muted">No products.</p>}
          {products.map((p) => (
            <div key={p.id} className="p-4 flex items-center justify-between">
              <div className="flex gap-4 items-center">
                {p.image_url ? (
                  <img src={p.image_url} alt={p.name} className="w-10 h-10 object-cover rounded border border-line" />
                ) : (
                  <div className="w-10 h-10 bg-stone flex items-center justify-center text-[10px] text-muted rounded">No Image</div>
                )}
                <div>
                  <p className="font-medium text-sm">{p.name}</p>
                  <p className="text-xs text-muted">
                    {p.category_name} &middot; ${p.base_price} &middot; {p.is_active ? "Active" : "Inactive"}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEditProduct(p)}
                  disabled={loading === p.id}
                  className="p-2 text-muted hover:text-ink hover:bg-stone rounded transition-colors disabled:opacity-50"
                  title="Edit Product"
                >
                  <Edit2 size={16} />
                </button>
                <button
                  onClick={() => handleDeleteProduct(p.id)}
                  disabled={loading === p.id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                  title="Delete Product"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <EditCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        category={selectedCategory}
        onSave={refresh}
      />

      <EditProductModal
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        productItem={selectedProduct}
        categories={categories}
        onSave={refresh}
      />
    </div>
  );
}
