"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";

export default function WishlistPage() {
  const router = useRouter();
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }
    loadWishlist();
  }, [router]);

  async function loadWishlist() {
    try {
      const data = await api.getWishlist();
      setItems(data);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  }

  async function removeItem(id: number) {
    try {
      await api.removeFromWishlist(id);
      setItems(items.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to remove item");
    }
  }

  if (loading) return <div className="max-w-4xl mx-auto py-16 animate-pulse">Loading wishlist...</div>;

  return (
    <div className="max-w-4xl mx-auto py-12 pb-24">
      <h1 className="font-display text-4xl mb-8">MY WISHLIST</h1>

      {error ? (
        <div className="bg-red-50 text-red-700 p-4 border border-red-200">
          <p>This feature requires the latest backend deployment.</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="border border-line bg-paper p-12 text-center text-muted">
          <p className="mb-6">Your wishlist is currently empty.</p>
          <Link href="/products" className="btn-primary inline-block">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.id} className="border border-line bg-paper group relative flex flex-col">
              <Link href={`/products/${item.product_slug}`} className="block">
                <div className="bg-stone aspect-[3/4] relative overflow-hidden">
                  {item.product_image_url ? (
                    <Image
                      src={item.product_image_url}
                      alt={item.product_name || "Product"}
                      fill
                      className="object-cover mix-blend-multiply"
                    />
                  ) : null}
                </div>
              </Link>
              
              <button
                onClick={() => removeItem(item.id)}
                className="absolute top-3 right-3 bg-white/80 p-2 rounded-full text-stone-500 hover:text-red-500 hover:bg-white transition-colors"
                title="Remove from wishlist"
              >
                <Trash2 size={16} />
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-medium mb-1 line-clamp-1">{item.product_name}</h3>
                  <p className="text-sm text-muted mb-4">GHS {item.product_price}</p>
                </div>
                <Link href={`/products/${item.product_slug}`} className="btn-outline w-full text-center text-xs py-2">
                  VIEW PRODUCT
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
