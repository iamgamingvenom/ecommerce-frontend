"use client";

import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import { isLoggedIn } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function WishlistButton({ productId, variant = "button" }: { productId: number, variant?: "button" | "icon" }) {
  const [inWishlist, setInWishlist] = useState(false);
  const [wishlistItemId, setWishlistItemId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (isLoggedIn()) {
      checkWishlist();
    } else {
      setLoading(false);
    }
  }, [productId]);

  async function checkWishlist() {
    try {
      const items = await api.getWishlist();
      const match = items.find((item: any) => item.product_id === productId);
      if (match) {
        setInWishlist(true);
        setWishlistItemId(match.id);
      }
    } catch (e) {
      // Backend not deployed yet, ignore gracefully
    } finally {
      setLoading(false);
    }
  }

  async function toggleWishlist(e?: React.MouseEvent) {
    if (e) e.preventDefault();
    if (!isLoggedIn()) {
      router.push("/login");
      return;
    }

    setLoading(true);
    try {
      if (inWishlist && wishlistItemId) {
        await api.removeFromWishlist(wishlistItemId);
        setInWishlist(false);
        setWishlistItemId(null);
      } else {
        const res = await api.addToWishlist(productId);
        setInWishlist(true);
        setWishlistItemId(res.id);
      }
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
         setInWishlist(true);
      } else {
         alert("Failed to update wishlist. Note: Feature may require backend deployment.");
      }
    } finally {
      setLoading(false);
    }
  }

  if (variant === "icon") {
    return (
      <button
        onClick={toggleWishlist}
        disabled={loading}
        className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors bg-white/80 shadow-sm backdrop-blur-sm ${
          inWishlist ? "text-red-500" : "text-stone-500 hover:text-ink"
        }`}
        title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart size={16} fill={inWishlist ? "currentColor" : "none"} />
      </button>
    );
  }

  return (
    <button
      onClick={toggleWishlist}
      disabled={loading}
      className={`p-3 border rounded-sm transition-colors flex items-center justify-center ${
        inWishlist 
          ? "border-red-200 bg-red-50 text-red-500 hover:bg-red-100" 
          : "border-line bg-paper text-muted hover:border-ink hover:text-ink"
      }`}
      title={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
    >
      <Heart size={20} fill={inWishlist ? "currentColor" : "none"} />
    </button>
  );
}
